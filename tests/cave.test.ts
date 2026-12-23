import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, GameView, ItemId, RoomId } from "../src/game.ts";

interface LocationExpectation {
  readonly roomId: RoomId;
  readonly itemIds: readonly ItemId[];
  readonly movementCommands: readonly string[];
  readonly roomCommands: readonly string[];
}

const expectations: readonly LocationExpectation[] = [
  { roomId: "cave-east-west-passage", itemIds: [], movementCommands: ["east", "west"], roomCommands: [] },
  {
    roomId: "cave-north-south-west-junction",
    itemIds: [],
    movementCommands: ["north", "south", "west"],
    roomCommands: [],
  },
  {
    roomId: "north-end-cave-passage",
    itemIds: [],
    movementCommands: ["south", "west", "down"],
    roomCommands: [],
  },
  {
    roomId: "south-end-cave-passage",
    itemIds: [],
    movementCommands: ["north", "down"],
    roomCommands: [],
  },
  {
    roomId: "bedroom",
    itemIds: ["painting", "bed"],
    movementCommands: ["south", "up", "down"],
    roomCommands: ["examine painting", "examine bed", "sleep"],
  },
  {
    roomId: "bathroom",
    itemIds: ["urinal", "pipes"],
    movementCommands: ["north"],
    roomCommands: ["examine urinal", "urinate", "flush", "examine pipes"],
  },
  {
    roomId: "northeast-cave-passage-end",
    itemIds: [],
    movementCommands: ["northwest", "up"],
    roomCommands: [],
  },
  {
    roomId: "cave-junction",
    itemIds: [],
    movementCommands: ["east", "west", "northeast", "northwest"],
    roomCommands: [],
  },
  {
    roomId: "southwest-cave-passage-end",
    itemIds: [],
    movementCommands: ["northeast"],
    roomCommands: [],
  },
  {
    roomId: "east-end-cave-passage",
    itemIds: [],
    movementCommands: ["west", "down"],
    roomCommands: [],
  },
  {
    roomId: "west-end-cave-passage",
    itemIds: [],
    movementCommands: ["east", "down"],
    roomCommands: [],
  },
  {
    roomId: "horseshoe-boulder-room",
    itemIds: ["boulder"],
    movementCommands: ["down"],
    roomCommands: ["examine boulder"],
  },
  {
    roomId: "empty-cave-room",
    itemIds: [],
    movementCommands: ["north", "east"],
    roomCommands: [],
  },
  {
    roomId: "blue-room",
    itemIds: [],
    movementCommands: ["south", "east"],
    roomCommands: [],
  },
  {
    roomId: "yellow-room",
    itemIds: [],
    movementCommands: ["south", "west"],
    roomCommands: [],
  },
  {
    roomId: "red-room",
    itemIds: ["towel"],
    movementCommands: ["north", "west", "down"],
    roomCommands: ["take towel", "examine towel"],
  },
];

void test("every cave location has exactly its expected visible items and actions", () => {
  for (const expectation of expectations) {
    const view = createGameView(stateAt(expectation.roomId));
    assert.deepEqual(
      view.locationSegments
        .flat()
        .filter((segment) => segment.kind === "item")
        .map((segment) => segment.itemId),
      expectation.itemIds,
      expectation.roomId,
    );
    assert.deepEqual(
      view.actions.filter((action) => action.targetScope === "movement").map((action) => action.command),
      expectation.movementCommands,
      expectation.roomId,
    );
    assert.deepEqual(
      view.actions.filter((action) => action.targetScope === "room").map((action) => action.command),
      expectation.roomCommands,
      expectation.roomId,
    );
  }
});

void test("sleep, urination, and urinal flushing update their persistent state", () => {
  let state: GameState = { ...stateAt("bedroom"), needsUrination: false };
  state = dispatchCommand(state, "sleep").state;
  assert.equal(state.needsUrination, true);

  state = { ...state, currentRoom: "bathroom" };
  const urinated = dispatchCommand(state, "urinate");
  assert.equal(urinated.state.needsUrination, false);
  assert.deepEqual(urinated.state.roomObjects["urinal-room"], ["urine"]);
  assert.equal(
    createGameView(urinated).actions.find((candidate) => candidate.command === "urinate")?.disabledReason,
    "You do not need to urinate",
  );

  const flushed = dispatchCommand(urinated.state, "flush");
  assert.deepEqual(flushed.state.roomObjects["urinal-room"], []);
  assert.deepEqual(flushed.state.roomObjects["treasure-room"], ["urine"]);
  assert.equal(flushed.state.score, 0);
});

void test("carried items can be put into the urinal and flushed to score", () => {
  const initial = stateAt("bathroom", ["lamp", "gold"]);
  const state: GameState = {
    ...initial,
    roomObjects: { ...initial.roomObjects, "misty-room": [] },
  };
  const put = dispatchCommand(state, "put gold in urinal");
  const flushed = dispatchCommand(put.state, "flush");

  assert.deepEqual(put.state.roomObjects["urinal-room"], ["gold"]);
  assert.match(createGameView(put).currentRoom.description, /urinal contains: Gold bar/i);
  assert.deepEqual(flushed.state.roomObjects["treasure-room"], ["gold"]);
  assert.equal(flushed.state.score, 10);
});

void test("the horseshoe boulder room reveals the platinum bar when dug", () => {
  const initial = stateAt("horseshoe-boulder-room", ["lamp", "shovel"]);
  const state: GameState = {
    ...initial,
    roomObjects: { ...initial.roomObjects, "dead-end": [] },
  };
  const dug = dispatchCommand(state, "dig");

  assert.deepEqual(dug.state.roomObjects["horseshoe-boulder-room"], ["platinum"]);
  assert.equal(dug.state.diggables["horseshoe-boulder-room"], null);
});

void test("taking the red towel exposes the hidden passage condition", () => {
  const blocked = createGameView(stateAt("red-room"));
  assert.equal(action(blocked, "down").disabledReason, "Take the towel to reveal the passage");

  const taken = dispatchCommand(stateAt("red-room"), "take towel");
  assert.match(taken.messages.join(" "), /reveals a hole/i);
  assert.match(createGameView(taken).currentRoom.description, /hole in the floor/i);
  assert.equal(action(createGameView(taken), "down").disabledReason, null);
  assert.equal(dispatchCommand(taken.state, "down").state.currentRoom, "long-hallway-middle");
});

function stateAt(roomId: RoomId, inventory: readonly ItemId[] = ["lamp"]): GameState {
  const state = createGameState();
  return {
    ...state,
    currentRoom: roomId,
    visitedRooms: state.visitedRooms.includes(roomId) ? state.visitedRooms : [...state.visitedRooms, roomId],
    inventory: [...inventory],
  };
}

function action(view: GameView, command: string) {
  const found = view.actions.find((candidate) => candidate.command === command);
  assert.ok(found, `Expected action "${command}".`);
  return found;
}
