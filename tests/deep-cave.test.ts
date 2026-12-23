import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, ItemId, RoomId } from "../src/game.ts";

interface LocationExpectation {
  readonly roomId: RoomId;
  readonly itemIds: readonly ItemId[];
  readonly movementCommands: readonly string[];
  readonly roomCommands: readonly string[];
}

const expectations: readonly LocationExpectation[] = [
  {
    roomId: "long-hallway-middle",
    itemIds: [],
    movementCommands: ["north", "south"],
    roomCommands: [],
  },
  {
    roomId: "long-hallway-three-quarter-north",
    itemIds: [],
    movementCommands: ["north", "south"],
    roomCommands: [],
  },
  {
    roomId: "north-end-long-hallway",
    itemIds: [],
    movementCommands: ["south", "up"],
    roomCommands: [],
  },
  {
    roomId: "long-hallway-three-quarter-south",
    itemIds: [],
    movementCommands: ["north", "south"],
    roomCommands: [],
  },
  {
    roomId: "south-end-long-hallway",
    itemIds: [],
    movementCommands: ["north", "south"],
    roomCommands: [],
  },
  {
    roomId: "stair-landing",
    itemIds: ["box"],
    movementCommands: ["up", "down"],
    roomCommands: ["examine box", "put key in box"],
  },
  {
    roomId: "staircase",
    itemIds: [],
    movementCommands: ["up", "down"],
    roomCommands: [],
  },
  {
    roomId: "top-of-staircase",
    itemIds: [],
    movementCommands: ["northeast", "down"],
    roomCommands: [],
  },
  {
    roomId: "northeast-crawlway",
    itemIds: [],
    movementCommands: ["northeast", "southwest", "out"],
    roomCommands: [],
  },
  {
    roomId: "small-crawlspace",
    itemIds: ["axe"],
    movementCommands: ["southwest", "down"],
    roomCommands: ["take axe", "examine axe"],
  },
  {
    roomId: "gamma-computing-center",
    itemIds: ["computer", "cable"],
    movementCommands: ["east"],
    roomCommands: ["examine computer", "examine cable", "break cable"],
  },
  {
    roomId: "pc-area",
    itemIds: ["pc"],
    movementCommands: ["north"],
    roomCommands: ["examine pc", "put floppy in pc", "reset"],
  },
];

void test("every deep-cave location has exactly its expected items and actions", () => {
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

void test("the random combination is injectable and persisted in state", () => {
  assert.equal(createGameState(() => 0).combination, 100);
  assert.equal(createGameState(() => 0.999).combination, 999);
  assert.equal(createGameState().combination, 550);
  assert.throws(() => createGameState(() => 1), /random source/i);
});

void test("the locked door uses a three-digit structured prompt", () => {
  const state = stateAt("north-end-cave-passage");
  let prompted = dispatchCommand(state, "west");

  assert.equal(prompted.state.pendingPrompt?.kind, "combination");
  assert.equal(prompted.state.pendingPrompt.entered, "");
  assert.equal(createGameView(prompted).prompt?.kind, "combination");
  assert.equal(createGameView(prompted).prompt?.progress, "0 of 3 digits entered");
  assert.equal(createGameView(prompted).actions.filter((candidate) => candidate.category === "prompt").length, 13);

  for (const digit of String(state.combination)) {
    prompted = dispatchCommand(prompted.state, `digit ${digit}`);
  }
  assert.equal(createGameView(prompted).prompt?.progress, "3 of 3 digits entered");
  assert.equal(createGameView(prompted).prompt?.entered, String(state.combination));
  const unlocked = dispatchCommand(prompted.state, "submit combination");

  assert.equal(unlocked.state.pendingPrompt, null);
  assert.equal(unlocked.state.currentRoom, "gamma-computing-center");
  assert.match(unlocked.messages[0] ?? "", /opens the west door/i);
});

void test("an incorrect combination returns to the door without moving", () => {
  const state = { ...stateAt("north-end-cave-passage"), combination: 321 };
  let prompted = dispatchCommand(state, "west");
  for (const digit of "123") {
    prompted = dispatchCommand(prompted.state, `digit ${digit}`);
  }
  const rejected = dispatchCommand(prompted.state, "submit combination");

  assert.equal(rejected.state.currentRoom, "north-end-cave-passage");
  assert.equal(rejected.state.pendingPrompt, null);
  assert.match(rejected.messages[0] ?? "", /incorrect/i);
});

void test("the key-upgrade box consumes the key and returns it to the computer room", () => {
  const upgraded = dispatchCommand(stateAt("stair-landing", ["lamp", "key"]), "put key in box");

  assert.equal(upgraded.state.keyLevel, 1);
  assert.ok(!upgraded.state.inventory.includes("key"));
  assert.ok(!upgraded.state.roomObjects["stair-landing"].includes("box"));
  assert.ok(upgraded.state.roomObjects["computer-room"].includes("key"));
});

void test("breaking Gamma's cable returns to the VAX and drops carried equipment", () => {
  const broken = dispatchCommand(stateAt("gamma-computing-center", ["lamp", "axe", "key"]), "break cable");

  assert.equal(broken.state.currentRoom, "computer-room");
  assert.equal(broken.state.ethernetConnected, false);
  assert.deepEqual(broken.state.inventory, ["key"]);
  assert.deepEqual(broken.state.roomObjects["gamma-computing-center"], ["lamp", "axe"]);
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
