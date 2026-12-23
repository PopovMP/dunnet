import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import { createCommandNarration, formatMessageForSpeech } from "../src/speech.ts";
import type { GameState, ItemId, RoomId } from "../src/game.ts";

void test("the VAX login is button-driven and preserves the world view", () => {
  const state: GameState = { ...stateAt("computer-room"), computerRepaired: true };
  let result = dispatchCommand(state, "type");

  assert.equal(result.state.mode, "unix");
  assert.equal(result.state.pendingPrompt?.kind, "unix-login");
  assert.equal(createGameView(result).status.mode, "Unix");
  assert.equal(createGameView(result).currentRoom.id, "computer-room");

  result = dispatchCommand(result.state, "login username toukmond");
  result = dispatchCommand(result.state, "login password robert");

  assert.equal(result.state.loggedIn, true);
  assert.equal(result.state.pendingPrompt, null);
  assert.ok(createGameView(result).actions.some((action) => action.command === "ls"));
});

void test("Unix listings keep their layout but are spoken without file permissions", () => {
  const state = loggedInState();
  const action = createGameView(state).actions.find((candidate) => candidate.command === "ls");
  assert.ok(action);
  const listing = dispatchCommand(state, "ls");

  assert.match(listing.messages[0] ?? "", /^-rwxr-xr-x ls$/m);
  assert.equal(formatMessageForSpeech("drwxr-xr-x usr\ndrwxr-xr-x rooms"), "usr, rooms");
  assert.equal(formatMessageForSpeech("-rw-r--r-- lamp.o"), "lamp.o");

  const narration = createCommandNarration(action, state, listing);
  assert.doesNotMatch(narration, /rwx|r--|drwx/);
  assert.match(narration, /ls, pwd, cd/);
  assert.match(narration, /paper\.o\.Z/);
});

void test("the Unix filesystem exposes files, rooms, and the uncompressed paper", () => {
  let state = loggedInState();
  const files = dispatchCommand(state, "ls");
  assert.match(files.messages[0] ?? "", /paper\.o\.Z/);

  state = dispatchCommand(state, "uncompress paper.o.z").state;
  assert.equal(state.uncompressed, true);
  assert.ok(state.inventory.includes("paper"));
  assert.match(dispatchCommand(state, "cat paper.o").messages[0] ?? "", /worms/i);

  state = dispatchCommand(state, "cd rooms").state;
  const opened = dispatchCommand(state, "cd room dead-end");
  assert.equal(opened.state.unixDirectory.kind, "room");
  assert.match(dispatchCommand(opened.state, "cat description").messages[0] ?? "", /dead end/i);
});

void test("FTP supports anonymous login and binary or ASCII transfer", () => {
  const state: GameState = {
    ...loggedInState(["lamp", "gold", "silver"]),
    roomObjects: {
      ...loggedInState().roomObjects,
      "misty-room": [],
      meadow: ["lamp", "license"],
    },
  };
  let ftp = dispatchCommand(state, "ftp gamma");
  ftp = dispatchCommand(ftp.state, "ftp username anonymous");
  ftp = dispatchCommand(ftp.state, "ftp password foo");

  assert.equal(ftp.state.mode, "ftp");
  assert.equal(ftp.state.ftpIdentity, "foo");
  const binary = dispatchCommand(ftp.state, "binary");
  const gold = dispatchCommand(binary.state, "send gold");
  const ascii = dispatchCommand(gold.state, "ascii");
  const silver = dispatchCommand(ascii.state, "send silver");

  assert.deepEqual(silver.state.roomObjects["receiving-room"], ["gold", "protoplasm"]);
  assert.deepEqual(silver.state.inventory, ["lamp"]);
});

void test("sending a Unix command removes that action until restart", () => {
  let state = loggedInState();
  state = dispatchCommand(state, "ftp gamma").state;
  state = dispatchCommand(state, "ftp username anonymous").state;
  state = dispatchCommand(state, "ftp password guest").state;
  state = dispatchCommand(state, "send command ls").state;
  state = dispatchCommand(state, "quit").state;

  assert.ok(state.sentUnixCommands.includes("ls"));
  assert.ok(!createGameView(state).actions.some((action) => action.command === "ls"));
});

void test("rlogin to Gamma moves all carried items to Pokey and enters receiving", () => {
  const state = loggedInState(["lamp", "paper", "silver"]);
  let login = dispatchCommand(state, "rlogin gamma");
  login = dispatchCommand(login.state, "rlogin password worms");

  assert.equal(login.state.mode, "dungeon");
  assert.equal(login.state.currentRoom, "receiving-room");
  assert.deepEqual(login.state.inventory, []);
  assert.deepEqual(login.state.roomObjects["computer-room"], ["lamp", "paper", "silver"]);
});

void test("network commands fail explicitly after the ethernet cable is cut", () => {
  const state: GameState = { ...loggedInState(), ethernetConnected: false };
  assert.match(dispatchCommand(state, "ftp gamma").messages[0] ?? "", /not responding/i);
  assert.match(dispatchCommand(state, "rlogin gamma").messages[0] ?? "", /not responding/i);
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

function loggedInState(inventory: readonly ItemId[] = ["lamp"]): GameState {
  return {
    ...stateAt("computer-room", inventory),
    mode: "unix",
    loggedIn: true,
  };
}
