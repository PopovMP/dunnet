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
  {
    roomId: "maze-button-room",
    itemIds: ["button", "ladder"],
    movementCommands: ["east", "west", "northeast", "southeast", "northwest", "southwest", "up", "down"],
    roomCommands: ["examine button", "press button", "put weight on button", "examine ladder"],
  },
  {
    roomId: "maze-northwest",
    itemIds: [],
    movementCommands: ["north", "south", "east", "west", "northeast", "northwest", "southwest", "up", "down"],
    roomCommands: [],
  },
  {
    roomId: "maze-thirsty",
    itemIds: ["rms", "floppy"],
    movementCommands: ["south", "east", "west", "northeast", "southeast", "northwest", "southwest", "down"],
    roomCommands: ["take rms", "examine rms", "take floppy", "examine floppy"],
  },
  {
    roomId: "maze-twenty",
    itemIds: [],
    movementCommands: ["west", "down"],
    roomCommands: [],
  },
  {
    roomId: "maze-daze",
    itemIds: [],
    movementCommands: ["southeast", "northwest"],
    roomCommands: [],
  },
  {
    roomId: "maze-cabbage",
    itemIds: [],
    movementCommands: [
      "north",
      "south",
      "east",
      "west",
      "northeast",
      "southeast",
      "northwest",
      "southwest",
      "up",
      "down",
      "in",
      "out",
    ],
    roomCommands: [],
  },
  {
    roomId: "reception-area",
    itemIds: [],
    movementCommands: ["south", "southeast"],
    roomCommands: [],
  },
  {
    roomId: "health-club-front",
    itemIds: [],
    movementCommands: ["north", "south"],
    roomCommands: [],
  },
  {
    roomId: "lakefront-north",
    itemIds: ["lake"],
    movementCommands: ["north", "south", "in"],
    roomCommands: ["examine lake", "swim"],
  },
  {
    roomId: "lakefront-south",
    itemIds: ["lake"],
    movementCommands: ["north", "south", "in"],
    roomCommands: ["examine lake", "swim"],
  },
  {
    roomId: "hidden-area",
    itemIds: ["emerald"],
    movementCommands: ["northeast"],
    roomCommands: ["take bracelet", "examine bracelet"],
  },
  {
    roomId: "cave-entrance",
    itemIds: ["chute"],
    movementCommands: ["north", "south", "in"],
    roomCommands: ["examine chute"],
  },
  {
    roomId: "misty-room",
    itemIds: ["gold"],
    movementCommands: ["east"],
    roomCommands: ["take gold", "examine gold"],
  },
];

void test("every entrance-stage location has exactly its expected items and actions", () => {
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

void test("the weight holds the maze button and opens the northwest passage", () => {
  let state = stateAt("weight-room");
  state = dispatchCommand(state, "take weight").state;
  state = dispatchCommand(state, "down").state;

  assert.equal(state.currentRoom, "maze-button-room");
  assert.equal(action(createGameView(state), "northwest").disabledReason, "Requires weight on button");

  const placed = dispatchCommand(state, "put weight on button");
  assert.ok(placed.state.roomObjects["maze-button-room"].includes("weight"));
  assert.equal(placed.state.mazeWeightOnButton, true);
  assert.equal(action(createGameView(placed), "northwest").disabledReason, null);
  assert.equal(action(createGameView(placed), "up").disabledReason, "Weight is holding the passage open");
  assert.equal(dispatchCommand(placed.state, "northwest").state.currentRoom, "maze-northwest");
});

void test("a weight dropped on the maze floor leaves the button inactive", () => {
  let state = stateAt("weight-room");
  state = dispatchCommand(state, "take weight").state;
  state = dispatchCommand(state, "down").state;

  const dropped = dispatchCommand(state, "drop weight");
  assert.ok(dropped.state.roomObjects["maze-button-room"].includes("weight"));
  assert.equal(dropped.state.mazeWeightOnButton, false);
  assert.equal(action(createGameView(dropped), "northwest").disabledReason, "Requires weight on button");
  assert.equal(action(createGameView(dropped), "up").disabledReason, null);
  assert.equal(dispatchCommand(dropped.state, "up").state.currentRoom, "weight-room");

  const recovered = dispatchCommand(dropped.state, "take weight").state;
  const placed = dispatchCommand(recovered, "put weight on button").state;
  assert.equal(placed.mazeWeightOnButton, true);
  assert.equal(action(createGameView(placed), "up").disabledReason, "Weight is holding the passage open");

  const removed = dispatchCommand(placed, "take weight").state;
  assert.equal(removed.mazeWeightOnButton, false);
  assert.equal(action(createGameView(removed), "northwest").disabledReason, "Requires weight on button");
  assert.equal(action(createGameView(removed), "up").disabledReason, null);
});

void test("lake crossings require a life preserver", () => {
  const noPreserver = stateAt("lakefront-north");
  const drowned = dispatchCommand(noPreserver, "swim");
  const withPreserver = stateAt("lakefront-north", ["lamp", "life-preserver"]);
  const crossed = dispatchCommand(withPreserver, "swim");

  assert.equal(drowned.state.lifecycle, "dead");
  assert.equal(crossed.state.currentRoom, "lakefront-south");
  assert.equal(crossed.state.lifecycle, "playing");
});

void test("entering the cave collapses the entrance behind the player", () => {
  const entered = dispatchCommand(stateAt("cave-entrance"), "in");

  assert.equal(entered.state.currentRoom, "misty-room");
  assert.match(entered.messages[0] ?? "", /block the entrance/i);
  assert.ok(!createGameView(entered).actions.some((candidate) => candidate.command === "north"));
});

void test("the treasure chute moves one item to the scoring room and updates score", () => {
  const initial = stateAt("cave-entrance", ["lamp", "emerald"]);
  const state: GameState = {
    ...initial,
    roomObjects: {
      ...initial.roomObjects,
      "hidden-area": [],
    },
  };
  const deposited = dispatchCommand(state, "put emerald in chute");

  assert.deepEqual(deposited.state.inventory, ["lamp"]);
  assert.deepEqual(deposited.state.roomObjects["treasure-room"], ["emerald"]);
  assert.equal(deposited.state.score, 10);
  assert.match(deposited.messages[0] ?? "", /score is now 10/i);
  assert.ok(deposited.highlights?.includes("score-increase"));
  assert.equal(createGameView(deposited).status.treasuresScored, 1);
  assert.equal(createGameView(deposited).status.maximumTreasures, 9);
});

void test("the sauna's third heat level melts the statuette and floppy", () => {
  const initial = stateAt("sauna", ["lamp", "rms", "floppy"]);
  const state: GameState = {
    ...initial,
    roomObjects: {
      ...initial.roomObjects,
      "maze-thirsty": [],
    },
  };
  const heated = dispatchCommand(dispatchCommand(state, "turn dial clockwise").state, "turn dial clockwise");
  const melted = dispatchCommand(heated.state, "turn dial clockwise");

  assert.deepEqual(melted.state.inventory, ["lamp", "diamond"]);
  assert.match(melted.messages.join(" "), /wax.*melts/i);
  assert.match(melted.messages.join(" "), /disk.*flames/i);
});

void test("leaving at sauna level three triggers the health-club explosion", () => {
  const state: GameState = { ...stateAt("reception-area"), saunaLevel: 3 };
  const exit = dispatchCommand(state, "south");

  assert.equal(exit.state.lifecycle, "dead");
  assert.match(exit.messages[0] ?? "", /explodes/i);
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
