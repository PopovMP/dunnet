import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, ItemId, RoomId } from "../src/game.ts";

void test("endgame halls expose the complete north and south route", () => {
  const expected = new Map<RoomId, readonly string[]>([
    ["endgame-hallway-one", ["north", "south"]],
    ["question-room-one", []],
    ["endgame-hallway-two", ["north", "south"]],
    ["question-room-two", []],
    ["endgame-hallway-three", ["north", "south"]],
    ["question-room-three", []],
    ["endgame-treasure-room", ["north", "south"]],
    ["winners-room", ["south"]],
  ]);
  for (const [roomId, commands] of expected) {
    assert.deepEqual(
      createGameView(stateAt(roomId))
        .actions.filter((action) => action.targetScope === "movement")
        .map((action) => action.command),
      commands,
      roomId,
    );
  }
});

void test("the treasure room opens into endgame only after Unix access", () => {
  const regular = createGameView(stateAt("treasure-room"));
  const endgame = createGameView({ ...stateAt("treasure-room"), endgame: true });

  assert.equal(
    regular.actions.find((action) => action.command === "north")?.disabledReason,
    "Requires 90-point endgame access",
  );
  assert.equal(endgame.actions.find((action) => action.command === "north")?.disabledReason, null);
  assert.equal(
    dispatchCommand({ ...stateAt("treasure-room"), endgame: true }, "north").state.currentRoom,
    "endgame-hallway-one",
  );
});

void test("question rooms select a deterministic question and advance on a correct choice", () => {
  let state: GameState = {
    ...stateAt("endgame-hallway-one"),
    endgame: true,
    questionOrder: ["pokey-password", "ftp-password", "treasure-places"],
  };
  const asked = dispatchCommand(state, "north");

  assert.equal(asked.state.pendingPrompt?.kind, "question");
  assert.match(createGameView(asked).prompt?.description ?? "", /password.*pokey/i);
  assert.equal(createGameView(asked).prompt?.progress, "Question 1 of 3");
  assert.deepEqual(
    createGameView(asked).actions.map((action) => action.label),
    ["robert", "worms", "foo", "moby"],
  );

  state = dispatchCommand(asked.state, "answer 0").state;
  assert.equal(state.currentRoom, "endgame-hallway-two");
  assert.equal(state.pendingPrompt, null);
});

void test("wrong answers retain the question and southbound answers go backward", () => {
  const asked = dispatchCommand(
    {
      ...stateAt("endgame-hallway-one"),
      endgame: true,
      questionOrder: ["pokey-password"],
    },
    "north",
  );
  const wrong = dispatchCommand(asked.state, "answer 1");
  assert.equal(wrong.state.currentRoom, "question-room-one");
  assert.equal(wrong.state.pendingPrompt?.kind, "question");

  const fromLaterHall: GameState = {
    ...stateAt("endgame-hallway-two"),
    endgame: true,
    questionOrder: ["pokey-password"],
  };
  const south = dispatchCommand(fromLaterHall, "south");
  const answered = dispatchCommand(south.state, "answer 0");
  assert.equal(answered.state.currentRoom, "endgame-hallway-one");
});

void test("the endgame treasure and Mona Lisa produce 110 points and a winner", () => {
  const treasures: readonly ItemId[] = [
    "bill",
    "diamond",
    "silver",
    "emerald",
    "gold",
    "platinum",
    "ruby",
    "coins",
    "egg",
    "amethyst",
    "mona",
  ];
  const state: GameState = {
    ...stateAt("endgame-treasure-room"),
    endgame: true,
    roomObjects: {
      ...stateAt("endgame-treasure-room").roomObjects,
      "endgame-treasure-room": [...treasures],
      "winners-room": [],
    },
  };
  const view = createGameView(state);
  const winner = dispatchCommand(state, "north");

  assert.equal(view.status.score, 110);
  assert.equal(view.status.maximumScore, 110);
  assert.equal(view.status.treasuresScored, 11);
  assert.equal(view.status.maximumTreasures, 11);
  assert.equal(winner.state.lifecycle, "won");
  assert.match(winner.messages.join(" "), /won Dunnet/i);
  assert.equal(createGameView(winner).status.won, true);
  assert.equal(createGameView(winner).victory?.treasures.length, 11);
  assert.match(createGameView(winner).victory?.wizardPassword ?? "", /wizard password.*moby/i);
  assert.ok(createGameView(winner).highlights.includes("victory"));
  assert.deepEqual(
    createGameView(winner).actions.map((action) => action.command),
    ["restart"],
  );
});

function stateAt(roomId: RoomId): GameState {
  const state = createGameState();
  return {
    ...state,
    currentRoom: roomId,
    visitedRooms: state.visitedRooms.includes(roomId) ? state.visitedRooms : [...state.visitedRooms, roomId],
  };
}
