import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, GameView, ItemId, RoomId } from "../src/game.ts";

interface LocationExpectation {
  readonly roomId: RoomId;
  readonly roomItems: readonly ItemId[];
  readonly movementCommands: readonly string[];
  readonly roomCommands: readonly string[];
}

const locationExpectations: readonly LocationExpectation[] = [
  {
    roomId: "old-building-hallway",
    roomItems: [],
    movementCommands: ["north", "south", "east", "west", "southwest", "out"],
    roomCommands: [],
  },
  {
    roomId: "mailroom",
    roomItems: ["bins"],
    movementCommands: ["west"],
    roomCommands: ["examine bin"],
  },
  {
    roomId: "computer-room",
    roomItems: ["computer"],
    movementCommands: ["east"],
    roomCommands: ["examine computer", "put cpu in computer", "type"],
  },
  {
    roomId: "meadow",
    roomItems: ["lamp", "license", "silver"],
    movementCommands: ["south", "west"],
    roomCommands: ["take lamp", "examine lamp", "take license", "examine license", "take silver", "examine silver"],
  },
  {
    roomId: "receiving-room",
    roomItems: [],
    movementCommands: ["east"],
    roomCommands: [],
  },
  {
    roomId: "northbound-hallway",
    roomItems: [],
    movementCommands: ["north", "east", "west"],
    roomCommands: [],
  },
  {
    roomId: "sauna",
    roomItems: ["dial"],
    movementCommands: ["west"],
    roomCommands: ["examine dial", "turn dial clockwise", "turn dial counterclockwise"],
  },
  {
    roomId: "hallway-end",
    roomItems: [],
    movementCommands: ["south", "east"],
    roomCommands: [],
  },
  {
    roomId: "weight-room",
    roomItems: ["ladder", "weight", "life-preserver"],
    movementCommands: ["west", "down"],
    roomCommands: ["examine ladder", "take weight", "examine weight", "take life", "examine life"],
  },
];

void test("every old-building location has exactly its expected items and actions", () => {
  for (const expectation of locationExpectations) {
    const view = createGameView(stateAt(expectation.roomId));
    const visibleRoomItems = view.locationSegments
      .flat()
      .filter((segment) => segment.kind === "item")
      .map((segment) => segment.itemId);
    const movementCommands = view.actions
      .filter((action) => action.targetScope === "movement")
      .map((action) => action.command);
    const roomCommands = view.actions.filter((action) => action.targetScope === "room").map((action) => action.command);

    assert.deepEqual(visibleRoomItems, expectation.roomItems, expectation.roomId);
    assert.deepEqual(movementCommands, expectation.movementCommands, expectation.roomId);
    assert.deepEqual(roomCommands, expectation.roomCommands, expectation.roomId);
  }
});

void test("the carried and meadow lamps expose separate action scopes", () => {
  const view = createGameView(stateAt("meadow"));
  const roomLampCommands = view.actions
    .filter((candidate) => candidate.targetScope === "room" && candidate.targetId === "lamp")
    .map((candidate) => candidate.command);
  const carriedLampCommands = view.actions
    .filter((candidate) => candidate.targetScope === "inventory" && candidate.targetId === "lamp")
    .map((candidate) => candidate.command);

  assert.deepEqual(roomLampCommands, ["take lamp", "examine lamp"]);
  assert.deepEqual(carriedLampCommands, ["examine lamp", "drop lamp"]);
});

void test("building entry and the meadow's upgraded-key door report their requirements", () => {
  const building = stateAt("building-front", ["lamp", "key"]);
  const opened = dispatchCommand(building, "in");
  const entered = dispatchCommand(opened.state, "in");

  assert.equal(opened.state.currentRoom, "building-front");
  assert.equal(opened.state.buildingGateOpen, true);
  assert.equal(entered.state.currentRoom, "old-building-hallway");

  const lockedHallway = createGameView(stateAt("old-building-hallway", ["lamp", "key"]));
  assert.equal(action(lockedHallway, "north", "movement").disabledReason, "Requires upgraded brass key");

  const upgraded = stateAt("old-building-hallway", ["lamp", "key"]);
  const accessibleHallway: GameState = { ...upgraded, keyLevel: 1 };
  assert.equal(action(createGameView(accessibleHallway), "north", "movement").disabledReason, null);
  assert.equal(dispatchCommand(accessibleHallway, "north").state.currentRoom, "meadow");
});

void test("building exit aliases stay playable without duplicate location links", () => {
  const building = stateAt("building-front", ["lamp", "key"]);
  const buildingView = createGameView(building);
  assert.deepEqual(
    buildingView.actions.filter((candidate) => candidate.targetScope === "movement").map((action) => action.command),
    ["northeast", "southwest", "in"],
  );
  assert.deepEqual(
    buildingView.locationSegments
      .flat()
      .filter((segment) => segment.kind === "movement")
      .map((segment) => segment.action.command),
    ["northeast", "southwest"],
  );

  const hallway = stateAt("old-building-hallway", ["lamp", "key"]);
  for (const command of ["south", "southwest", "out"]) {
    assert.equal(dispatchCommand(hallway, command).state.currentRoom, "building-front");
  }
  assert.deepEqual(
    createGameView(hallway)
      .locationSegments.flat()
      .filter((segment) => segment.kind === "movement")
      .map((segment) => segment.action.command),
    ["north", "west", "east", "southwest"],
  );
});

void test("the CPU board installation changes computer state and consumes one copy", () => {
  const state = stateAt("computer-room", ["lamp", "cpu"]);
  const install = dispatchCommand(state, "put cpu in computer");
  const view = createGameView(install);

  assert.equal(install.state.computerRepaired, true);
  assert.deepEqual(install.state.inventory, ["lamp"]);
  assert.match(install.messages[0] ?? "", /springs to life/i);
  assert.equal(
    view.actions.some((candidate) => candidate.command === "put cpu in computer"),
    false,
  );
  assert.equal(view.actions.find((candidate) => candidate.command === "type")?.disabledReason, null);
  const console = dispatchCommand(install.state, "type");
  assert.equal(console.state.mode, "unix");
  assert.equal(console.state.pendingPrompt?.kind, "unix-login");
});

void test("dark rooms hide local contents and make each immediate move deadly", () => {
  const state = stateAt("weight-room", []);
  const view = createGameView(state);

  assert.match(view.currentRoom.description, /pitch dark/i);
  assert.deepEqual(
    view.locationSegments.flat().filter((segment) => segment.kind === "item"),
    [],
  );
  assert.match(view.locationRows.join("\n"), /Pitch dark/);
  assert.equal(action(view, "west", "movement").label, "West (dangerous)");
  assert.equal(dispatchCommand(state, "west").state.lifecycle, "dead");
});

void test("turning the sauna dial follows all heat levels and death at level four", () => {
  let state = stateAt("sauna");

  for (const [level, message] of [
    [1, /lukewarm/i],
    [2, /pretty hot/i],
    [3, /very hot/i],
  ] as const) {
    const result = dispatchCommand(state, "turn dial clockwise");
    state = result.state;
    assert.equal(state.saunaLevel, level);
    assert.match(result.messages[0] ?? "", message);
  }

  const dangerous = action(createGameView(state), "turn dial clockwise", "room");
  assert.equal(dangerous.label, "Turn dial clockwise (dangerous)");
  const death = dispatchCommand(state, "turn dial clockwise");
  assert.equal(death.state.saunaLevel, 4);
  assert.equal(death.state.lifecycle, "dead");
  assert.match(death.messages[0] ?? "", /burst into flames/i);
});

void test("food can be eaten while eating another carried item is deadly", () => {
  const withFood = stateAt("dead-end", ["lamp", "food"]);
  const eaten = dispatchCommand(withFood, "eat food");

  assert.deepEqual(eaten.state.inventory, ["lamp"]);
  assert.equal(eaten.state.lifecycle, "playing");
  assert.equal(dispatchCommand(withFood, "eat lamp").state.lifecycle, "dead");
});

void test("capacity rules expose only valid weight-room item actions", () => {
  const exactFit = stateAt("weight-room", ["lamp"]);
  const overloaded = stateAt("weight-room", ["lamp", "silver"]);
  const exactView = createGameView(exactFit);
  const overloadedView = createGameView(overloaded);

  assert.equal(action(exactView, "take weight", "room").disabledReason, null);
  assert.equal(action(overloadedView, "take weight", "room").disabledReason, "Your load would be too heavy");
  assert.equal(action(overloadedView, "take life", "room").disabledReason, null);
});

function stateAt(roomId: RoomId, inventory?: readonly ItemId[]): GameState {
  const state = createGameState();
  return {
    ...state,
    currentRoom: roomId,
    visitedRooms: state.visitedRooms.includes(roomId) ? state.visitedRooms : [...state.visitedRooms, roomId],
    inventory: inventory === undefined ? [...state.inventory] : [...inventory],
  };
}

function action(view: GameView, command: string, targetScope: "movement" | "room" | "inventory" | "utility") {
  const found = view.actions.find(
    (candidate) => candidate.command === command && candidate.targetScope === targetScope,
  );
  assert.ok(found, `Expected action "${command}" in ${targetScope} scope.`);
  return found;
}
