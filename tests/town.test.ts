import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, ItemId, RoomId } from "../src/game.ts";

const expectedExits: Readonly<Partial<Record<RoomId, readonly string[]>>> = {
  ...Object.fromEntries([
    ["dead-end", []],
    ["dirt-road", []],
    ["fork", []],
    ["northeast-road", []],
    ["building-front", []],
    ["southeast-road", []],
    ["bear-hangout", []],
    ["old-building-hallway", []],
    ["mailroom", []],
    ["computer-room", []],
    ["meadow", []],
    ["receiving-room", []],
    ["northbound-hallway", []],
    ["sauna", []],
    ["hallway-end", []],
    ["weight-room", []],
    ["maze-button-room", []],
    ["maze-northwest", []],
    ["maze-thirsty", []],
    ["maze-twenty", []],
    ["maze-daze", []],
    ["maze-cabbage", []],
    ["reception-area", []],
    ["health-club-front", []],
    ["lakefront-north", []],
    ["lakefront-south", []],
    ["hidden-area", []],
    ["cave-entrance", []],
    ["misty-room", []],
    ["cave-east-west-passage", []],
    ["cave-north-south-west-junction", []],
    ["north-end-cave-passage", []],
    ["south-end-cave-passage", []],
    ["bedroom", []],
    ["bathroom", []],
    ["urinal-room", []],
    ["northeast-cave-passage-end", []],
    ["cave-junction", []],
    ["southwest-cave-passage-end", []],
    ["east-end-cave-passage", []],
    ["west-end-cave-passage", []],
    ["horseshoe-boulder-room", []],
    ["empty-cave-room", []],
    ["blue-room", []],
    ["yellow-room", []],
    ["red-room", []],
    ["long-hallway-middle", []],
    ["long-hallway-three-quarter-north", []],
    ["north-end-long-hallway", []],
    ["long-hallway-three-quarter-south", []],
    ["south-end-long-hallway", []],
    ["stair-landing", []],
    ["staircase", []],
    ["top-of-staircase", []],
    ["northeast-crawlway", []],
    ["small-crawlspace", []],
    ["gamma-computing-center", []],
    ["pc-area", []],
    ["treasure-room", []],
  ]),
  "post-office": ["north", "east", "in", "out"],
  "main-maple": ["north", "south", "east", "northwest", "in", "out"],
  "main-oaktree": ["north", "south", "east", "in", "out"],
  "main-vermont": ["north", "south", "east", "in", "out"],
  "main-sycamore": ["south", "east", "in", "out"],
  "first-maple": ["north", "east", "west", "in", "out"],
  "first-oaktree": ["north", "south", "east", "west", "in", "out"],
  "first-vermont": ["north", "south", "east", "west", "in", "out"],
  "first-sycamore": ["south", "east", "west", "in", "out"],
  "second-maple": ["north", "east", "west", "in", "out"],
  "second-oaktree": ["north", "south", "east", "west", "in", "out"],
  "second-vermont": ["north", "south", "east", "west", "in", "out"],
  "second-sycamore": ["south", "east", "west", "in", "out"],
  "third-maple": ["north", "east", "west", "in", "out"],
  "third-oaktree": ["north", "south", "east", "west", "in", "out"],
  "third-vermont": ["north", "south", "east", "west", "in", "out"],
  "third-sycamore": ["south", "east", "west", "in", "out"],
  "fourth-maple": ["north", "east", "west", "in", "out"],
  "fourth-oaktree": ["north", "south", "east", "west", "in", "out"],
  "fourth-vermont": ["north", "south", "east", "west", "in", "out"],
  "fourth-sycamore": ["south", "east", "west", "in", "out"],
  "fifth-maple": ["north", "west", "in", "out"],
  "fifth-oaktree": ["north", "south", "east", "west", "in", "out"],
  "fifth-vermont": ["north", "south", "west", "in", "out"],
  "fifth-sycamore": ["south", "west", "in", "out"],
  "museum-entrance": ["north", "southeast", "in", "out"],
};

const townRooms = Object.entries(expectedExits)
  .filter(([, exits]) => exits.length > 0)
  .map(([roomId]) => roomId as RoomId);

void test("all town locations expose exactly their road and vehicle actions", () => {
  for (const roomId of townRooms) {
    const commands = createGameView(stateAt(roomId))
      .actions.filter((action) => action.targetScope === "movement")
      .map((action) => action.command);
    assert.deepEqual(commands, expectedExits[roomId] ?? [], roomId);
  }
});

void test("the egg is placed deterministically in the original town range", () => {
  const first = createGameState(randomSequence(0.5, 0));
  const last = createGameState(randomSequence(0.5, 0.999));

  assert.ok(first.roomObjects["main-oaktree"].includes("egg"));
  assert.ok(last.roomObjects["fourth-vermont"].includes("egg"));
});

void test("boarding requires a license and driving carries the bus with the player", () => {
  const state = stateAt("fifth-sycamore", ["lamp", "license"]);
  const boarded = dispatchCommand(state, "in");
  const driven = dispatchCommand(boarded.state, "south");

  assert.equal(boarded.state.inBus, true);
  assert.equal(boarded.state.mailRestricted, true);
  assert.equal(driven.state.currentRoom, "fifth-vermont");
  assert.ok(driven.state.roomObjects["fifth-vermont"].includes("bus"));
  assert.ok(!driven.state.roomObjects["fifth-sycamore"].includes("bus"));
  assert.equal(
    createGameView(boarded).actions.find((action) => action.command === "drop lamp")?.disabledReason,
    "Cannot drop items while driving",
  );
});

void test("mail scores before boarding and is locked after boarding", () => {
  const before = stateAt("post-office", ["lamp", "silver"]);
  const scored = dispatchCommand(
    {
      ...before,
      roomObjects: { ...before.roomObjects, meadow: ["lamp", "license"] },
    },
    "put silver in drop",
  );
  const restricted = dispatchCommand(
    {
      ...before,
      mailRestricted: true,
    },
    "put silver in drop",
  );

  assert.equal(scored.state.score, 10);
  assert.deepEqual(scored.state.roomObjects["treasure-room"], ["silver"]);
  assert.match(restricted.messages[0] ?? "", /locked/i);
});

void test("the bus opens the museum gate and moves with the player", () => {
  let state = stateAt("main-maple", ["lamp", "license"]);
  state = {
    ...state,
    inBus: true,
    roomObjects: {
      ...state.roomObjects,
      "fifth-sycamore": [],
      "main-maple": [...state.roomObjects["main-maple"], "bus"],
    },
  };
  const entered = dispatchCommand(state, "northwest");

  assert.equal(entered.state.currentRoom, "museum-entrance");
  assert.ok(entered.state.roomObjects["museum-entrance"].includes("bus"));
  assert.ok(!entered.state.roomObjects["main-maple"].includes("bus"));
});

void test("the east cliff is deadly on foot and in the bus", () => {
  const onFoot = dispatchCommand(stateAt("fifth-oaktree"), "east");
  const inBus = dispatchCommand({ ...stateAt("fifth-oaktree"), inBus: true }, "east");

  assert.equal(onFoot.state.lifecycle, "dead");
  assert.equal(inBus.state.lifecycle, "dead");
  assert.match(inBus.messages[0] ?? "", /bus.*explodes/i);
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

function randomSequence(...values: number[]): () => number {
  let index = 0;
  return () => values[index++] ?? values[values.length - 1] ?? 0;
}
