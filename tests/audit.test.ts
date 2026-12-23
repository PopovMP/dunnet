import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, ItemId, RoomId } from "../src/game.ts";
import { loadGameState, saveGameState } from "../src/persistence.ts";
import type { PersistenceStorage } from "../src/persistence.ts";
import { createCommandNarration } from "../src/speech.ts";

class MemoryStorage implements PersistenceStorage {
  readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

void test("cave stair and passage exits follow their described directions", () => {
  const atEastEnd = stateAt("east-end-cave-passage");
  assert.equal(dispatchCommand(atEastEnd, "up").state.currentRoom, "horseshoe-boulder-room");

  const atNortheastEnd = stateAt("northeast-cave-passage-end");
  assert.equal(dispatchCommand(atNortheastEnd, "southwest").state.currentRoom, "cave-junction");

  const atJunction = stateAt("cave-junction");
  assert.equal(dispatchCommand(atJunction, "southwest").state.currentRoom, "southwest-cave-passage-end");
});

void test("the mail drop works by either alias and explains mailing results", () => {
  const initial = stateAt("post-office", ["lamp", "silver"]);
  const state: GameState = {
    ...initial,
    roomObjects: { ...initial.roomObjects, meadow: ["lamp", "license"] },
  };
  const mailed = dispatchCommand(state, "put silver in mail");

  assert.equal(mailed.state.score, 10);
  assert.deepEqual(mailed.state.roomObjects["treasure-room"], ["silver"]);
  assert.match(mailed.messages[0] ?? "", /mail chute/i);

  const locked = dispatchCommand({ ...state, mailRestricted: true }, "put silver in mail");
  assert.match(locked.messages[0] ?? "", /locked/i);
});

void test("bus-blocked exits are disabled with a reason", () => {
  const atPostOffice = { ...stateAt("post-office"), inBus: true };
  const atMuseum = { ...stateAt("museum-entrance"), inBus: true };
  const postOfficeView = createGameView(atPostOffice);
  const museumView = createGameView(atMuseum);

  assert.equal(
    postOfficeView.actions.find((action) => action.command === "east")?.disabledReason,
    "The bus cannot leave the town",
  );
  assert.equal(
    museumView.actions.find((action) => action.command === "north")?.disabledReason,
    "The bus cannot leave the town",
  );
});

void test("driving the bus is shown in the location drawing", () => {
  const view = createGameView({ ...stateAt("fifth-sycamore"), inBus: true });

  assert.match(view.locationRows.join("\n"), /You are driving the bus\./);
  assert.match(view.currentRoom.description, /driving the bus/i);
});

void test("leaving the overheated health club is marked dangerous", () => {
  const view = createGameView({ ...stateAt("reception-area"), saunaLevel: 3 });
  const exit = view.actions.find((action) => action.command === "south");

  assert.ok(exit);
  assert.equal(exit.label, "South (dangerous)");
  assert.match(exit.spokenAction, /dangerous/i);
});

void test("jar contents stay valid when the jar is dropped or deposited", () => {
  const dropped = dispatchCommand(jarOfDiamondState("dead-end"), "drop jar");
  assert.deepEqual(dropped.state.jarContents, []);
  assert.ok(dropped.state.roomObjects["dead-end"].includes("jar"));
  assert.ok(dropped.state.roomObjects["dead-end"].includes("diamond"));
  assert.match(dropped.messages.join(" "), /contents spill out/i);
  assertRoundTrip(dropped.state);

  const chute = dispatchCommand(jarOfDiamondState("cave-entrance"), "put jar in chute");
  assert.deepEqual(chute.state.jarContents, []);
  assert.ok(chute.state.roomObjects["treasure-room"].includes("jar"));
  assert.ok(chute.state.roomObjects["treasure-room"].includes("diamond"));
  assert.equal(chute.state.score, 10);
  assertRoundTrip(chute.state);

  const urinal = dispatchCommand(jarOfDiamondState("bathroom"), "put jar in urinal");
  assert.deepEqual(urinal.state.jarContents, []);
  assert.ok(urinal.state.roomObjects["urinal-room"].includes("jar"));
  assert.ok(urinal.state.roomObjects["urinal-room"].includes("diamond"));
  assertRoundTrip(urinal.state);
});

void test("jar contents move safely through FTP, rlogin, and cable breaking", () => {
  const ftp = jarOfDiamondState("computer-room", ["lamp", "jar"]);
  const sent = dispatchCommand(
    {
      ...ftp,
      mode: "ftp",
      loggedIn: true,
      ftpIdentity: "foo",
      ftpTransferType: "binary",
    },
    "send jar",
  );
  assert.deepEqual(sent.state.jarContents, []);
  assert.ok(sent.state.roomObjects["receiving-room"].includes("jar"));
  assert.ok(sent.state.roomObjects["receiving-room"].includes("diamond"));

  const rlogin = jarOfDiamondState("computer-room", ["lamp", "jar"]);
  const loggedIn: GameState = {
    ...rlogin,
    mode: "unix",
    loggedIn: true,
  };
  const prompted = dispatchCommand(loggedIn, "rlogin gamma");
  const transferred = dispatchCommand(prompted.state, "rlogin password worms");
  assert.deepEqual(transferred.state.inventory, []);
  assert.deepEqual(transferred.state.jarContents, []);
  assert.ok(transferred.state.roomObjects["computer-room"].includes("diamond"));
  assertRoundTrip(transferred.state);

  const gamma = jarOfDiamondState("gamma-computing-center", ["lamp", "axe", "key", "jar"]);
  const withAxe: GameState = {
    ...gamma,
    roomObjects: { ...gamma.roomObjects, "small-crawlspace": [] },
  };
  const broken = dispatchCommand(withAxe, "break cable");
  assert.deepEqual(broken.state.inventory, ["key"]);
  assert.deepEqual(broken.state.jarContents, []);
  assert.ok(broken.state.roomObjects["gamma-computing-center"].includes("jar"));
  assert.ok(broken.state.roomObjects["gamma-computing-center"].includes("diamond"));
  assertRoundTrip(broken.state);
});

void test("ASCII FTP transfers create only one protoplasm pile", () => {
  const initial = stateAt("computer-room", ["lamp", "gold", "silver"]);
  const state: GameState = {
    ...initial,
    mode: "ftp",
    loggedIn: true,
    ftpIdentity: "foo",
    roomObjects: {
      ...initial.roomObjects,
      "misty-room": [],
      meadow: ["lamp", "license"],
    },
  };
  const first = dispatchCommand(state, "send gold");
  const second = dispatchCommand(first.state, "send silver");

  assert.deepEqual(second.state.roomObjects["receiving-room"], ["protoplasm"]);
  assert.deepEqual(second.state.inventory, ["lamp"]);
});

void test("transferred Unix commands are blocked as well as hidden", () => {
  let state = stateAt("computer-room");
  state = { ...state, mode: "unix", loggedIn: true };
  state = dispatchCommand(state, "ftp gamma").state;
  state = dispatchCommand(state, "ftp username anonymous").state;
  state = dispatchCommand(state, "ftp password foo").state;

  const ftpCommands = createGameView(state).actions.map((action) => action.command);
  assert.ok(!ftpCommands.includes("send command exit"));
  assert.ok(!ftpCommands.includes("send command help"));

  state = dispatchCommand(state, "send command cd").state;
  state = dispatchCommand(state, "quit").state;

  assert.ok(!createGameView(state).actions.some((action) => action.command.startsWith("cd ")));
  const blocked = dispatchCommand(state, "cd rooms");
  assert.match(blocked.messages[0] ?? "", /transferred/i);
  assert.deepEqual(blocked.state.unixDirectory, { kind: "home" });
});

void test("Unix listings use item filenames and skip permanent objects", () => {
  const initial = stateAt("computer-room", ["lamp", "life-preserver"]);
  const state: GameState = {
    ...initial,
    mode: "unix",
    loggedIn: true,
    visitedRooms: [...initial.visitedRooms, "dirt-road"],
    roomObjects: { ...initial.roomObjects, "weight-room": [] },
  };
  const listed = dispatchCommand(state, "ls");
  assert.match(listed.messages[0] ?? "", /preserver\.o/);
  assert.doesNotMatch(listed.messages[0] ?? "", /life\.o/);

  let roomState = dispatchCommand(state, "cd rooms").state;
  roomState = dispatchCommand(roomState, "cd room dirt-road").state;
  const roomList = dispatchCommand(roomState, "ls").messages[0] ?? "";
  assert.match(roomList, /description/);
  assert.doesNotMatch(roomList, /boulder\.o/);
});

void test("PC and terminal examinations describe what is actually in the room", () => {
  const pc = stateAt("pc-area", ["lamp", "floppy"]);
  assert.match(dispatchCommand(pc, "examine computer").messages[0] ?? "", /floppy disk drive/i);
  const inserted = dispatchCommand(pc, "put floppy in computer");
  assert.equal(inserted.state.floppyInserted, true);

  assert.match(dispatchCommand(stateAt("gamma-computing-center"), "examine computer").messages[0] ?? "", /IBM 3090/);
  assert.match(dispatchCommand(stateAt("endgame-computer-room"), "examine computer").messages[0] ?? "", /endgame/);

  assert.match(
    dispatchCommand(stateAt("main-maple"), "examine gate").messages[0] ?? "",
    /Museum of Natural History|tour bus/,
  );
  assert.doesNotMatch(dispatchCommand(stateAt("main-maple"), "examine gate").messages[0] ?? "", /old building/i);
  assert.match(dispatchCommand(stateAt("building-front"), "examine gate").messages[0] ?? "", /old building|brass key/i);
});

void test("dug soft ground is described as already dug", () => {
  const initial = stateAt("fork", ["lamp", "shovel"]);
  const state: GameState = {
    ...initial,
    roomObjects: { ...initial.roomObjects, "dead-end": [] },
  };
  const dug = dispatchCommand(state, "dig");
  const examined = dispatchCommand(dug.state, "examine ground");
  assert.match(examined.messages[0] ?? "", /already been dug up/i);
});

void test("sauna heat melts items brought in at the third heat level", () => {
  const initial = stateAt("northbound-hallway", ["lamp", "rms", "floppy"]);
  const state: GameState = {
    ...initial,
    saunaLevel: 3,
    roomObjects: { ...initial.roomObjects, "maze-thirsty": [] },
  };
  const entered = dispatchCommand(state, "east");

  assert.equal(entered.state.currentRoom, "sauna");
  assert.deepEqual(entered.state.inventory, ["lamp", "diamond"]);
  assert.match(entered.messages.join(" "), /wax.*melts/i);
  assert.match(entered.messages.join(" "), /disk.*flames/i);
});

void test("breaking a treasure in the treasure room updates the score", () => {
  const initial = stateAt("treasure-room", ["lamp", "axe"]);
  const state: GameState = {
    ...initial,
    score: 10,
    roomObjects: {
      ...initial.roomObjects,
      "small-crawlspace": [],
      "treasure-room": ["diamond"],
    },
  };
  const broken = dispatchCommand(state, "break diamond");

  assert.equal(broken.state.score, 0);
  assert.ok(!broken.state.roomObjects["treasure-room"].includes("diamond"));
  assertRoundTrip(broken.state);
});

void test("speech narration does not treat scripted transition prose as a room name", () => {
  const state = stateAt("cave-entrance");
  const action = createGameView(state).actions.find((candidate) => candidate.command === "in");
  assert.ok(action);
  const entered = dispatchCommand(state, "in");
  const narration = createCommandNarration(action, state, entered);

  assert.doesNotMatch(narration, /arrive at (As|The|You)/);
  assert.match(narration, /block the entrance/i);
});

void test("floppy insertion and jar storage use descriptive messages", () => {
  const pc = dispatchCommand(stateAt("pc-area", ["lamp", "floppy"]), "put floppy in pc");
  assert.match(pc.messages[0] ?? "", /clicks into the drive/i);

  const jarState = stateAt("bathroom", ["lamp", "jar", "diamond"]);
  const jar = dispatchCommand(
    {
      ...jarState,
      roomObjects: {
        ...jarState.roomObjects,
        "marine-life-area": ["ruby"],
      },
    },
    "put diamond in jar",
  );
  assert.match(jar.messages[0] ?? "", /drops into the jar/i);
});

function stateAt(roomId: RoomId, inventory: readonly ItemId[] = ["lamp"]): GameState {
  const state = createGameState();
  return {
    ...state,
    currentRoom: roomId,
    visitedRooms: state.visitedRooms.includes(roomId) ? state.visitedRooms : [...state.visitedRooms, roomId],
    inventory: [...inventory],
    turn: Math.max(state.turn, 20),
  };
}

function jarOfDiamondState(roomId: RoomId, inventory: readonly ItemId[] = ["lamp", "jar"]): GameState {
  const initial = stateAt(roomId, inventory);
  return {
    ...initial,
    jarContents: ["diamond"],
    roomObjects: {
      ...initial.roomObjects,
      "marine-life-area": initial.roomObjects["marine-life-area"].filter((itemId) => itemId !== "jar"),
    },
  };
}

function assertRoundTrip(state: GameState): void {
  const storage = new MemoryStorage();
  saveGameState(storage, state);
  assert.deepEqual(loadGameState(storage), state);
}
