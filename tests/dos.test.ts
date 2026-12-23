import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState } from "../src/game.ts";

void test("the PC requires a floppy before it can enter DOS", () => {
  const state = pcState(["lamp"]);
  const reset = dispatchCommand(state, "reset");
  const inserted = dispatchCommand(pcState(["lamp", "floppy"]), "put floppy in pc");
  const booted = dispatchCommand(inserted.state, "reset");
  const emptyView = createGameView(state);
  const loadedView = createGameView(inserted);

  assert.match(reset.messages[0] ?? "", /boot sector not found/i);
  assert.equal(
    emptyView.actions.find((action) => action.command === "reset")?.disabledReason,
    "Insert the floppy disk first",
  );
  assert.equal(
    emptyView.actions.find((action) => action.command === "put floppy in pc")?.disabledReason,
    "Requires floppy disk",
  );
  assert.equal(loadedView.actions.find((action) => action.command === "reset")?.disabledReason, null);
  assert.equal(
    loadedView.actions.find((action) => action.command === "put floppy in pc")?.disabledReason,
    "Floppy disk already inserted",
  );
  assert.equal(inserted.state.floppyInserted, true);
  assert.deepEqual(inserted.state.inventory, ["lamp"]);
  assert.equal(booted.state.mode, "dos");
  assert.match(booted.messages.join(" "), /FOO TXT/);
  assert.equal(createGameView(booted).status.mode, "DOS");
});

void test("DOS files reveal the combination and reject binary files", () => {
  const dos = bootedState();
  const listed = dispatchCommand(dos, "dir");
  const combination = dispatchCommand(dos, "type foo.txt");
  const binary = dispatchCommand(dos, "type command.com");
  const missing = dispatchCommand(dos, "type missing.txt");

  assert.match(listed.messages[0] ?? "", /COMMAND COM/);
  assert.equal(combination.state.combinationKnown, true);
  assert.match(combination.messages[0] ?? "", /550/);
  assert.match(binary.messages[0] ?? "", /binary/i);
  assert.match(missing.messages[0] ?? "", /MISSING\.TXT/);
});

void test("DOS offers only implemented file and exit actions", () => {
  const commands = createGameView(bootedState()).actions.map((action) => action.command);
  assert.deepEqual(commands, ["dir", "type foo.txt", "type command.com", "exit"]);
  assert.equal(dispatchCommand(bootedState(), "exit").state.mode, "dungeon");
});

function pcState(inventory: readonly ("lamp" | "floppy")[] = ["lamp", "floppy"]): GameState {
  const state = createGameState();
  return {
    ...state,
    currentRoom: "pc-area",
    visitedRooms: [...state.visitedRooms, "pc-area"],
    inventory: [...inventory],
  };
}

function bootedState(): GameState {
  const inserted = dispatchCommand(pcState(), "put floppy in pc").state;
  return dispatchCommand(inserted, "reset").state;
}
