import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import {
  deleteGameSnapshot,
  listGameSaves,
  loadGameSnapshot,
  loadGameState,
  loadSpeechPreference,
  saveGameSnapshot,
  saveGameState,
  saveSpeechPreference,
} from "../src/persistence.ts";
import type { PersistenceStorage } from "../src/persistence.ts";

class MemoryStorage implements PersistenceStorage {
  readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }
}

void test("round-trips the complete mutable game state", () => {
  const storage = new MemoryStorage();
  const state = dispatchCommand(dispatchCommand(createGameState(), "east").state, "east").state;

  saveGameState(storage, state);

  assert.deepEqual(loadGameState(storage), state);
});

void test("round-trips generated clue values in the journal view", () => {
  const storage = new MemoryStorage();
  const state = {
    ...createGameState(),
    combination: 731,
    combinationKnown: true,
    discoveredClues: ["dos-combination"] as const,
  };

  saveGameState(storage, state);
  const restored = loadGameState(storage);

  assert.ok(restored);
  assert.equal(
    createGameView(restored).journal.find((clue) => clue.id === "dos-combination")?.text,
    "The FOO.TXT file gives the three-digit combination 731.",
  );
});

void test("creates named save slots, loads them, and deletes them independently", () => {
  const storage = new MemoryStorage();
  const firstState = createGameState();
  const secondState = dispatchCommand(firstState, "east").state;

  const first = saveGameSnapshot(storage, firstState, {
    id: "save-one",
    savedAt: "2026-01-01T10:00:00.000Z",
  });
  const second = saveGameSnapshot(storage, secondState, {
    id: "save-two",
    savedAt: "2026-01-01T11:00:00.000Z",
  });

  assert.equal(first.label, "Turn 000 | Score 0/90 | Dead end");
  assert.equal(second.label, "Turn 001 | Score 0/90 | E/W Dirt road");
  assert.deepEqual(
    listGameSaves(storage).map((save) => save.id),
    ["save-two", "save-one"],
  );
  assert.deepEqual(loadGameSnapshot(storage, "save-one")?.state, firstState);
  assert.equal(deleteGameSnapshot(storage, "save-two"), true);
  assert.equal(deleteGameSnapshot(storage, "save-two"), false);
  assert.deepEqual(
    listGameSaves(storage).map((save) => save.id),
    ["save-one"],
  );
});

void test("rejects malformed manual save collections without inventing a snapshot", () => {
  const storage = new MemoryStorage();
  saveGameSnapshot(storage, createGameState(), {
    id: "valid-save",
    savedAt: "2026-01-01T10:00:00.000Z",
  });
  const collection = JSON.parse(storage.values.get("dunnet.game-saves.v1") ?? "") as {
    version: number;
    saves: { id: string; savedAt: string; game: { version: number; state: Record<string, unknown> } }[];
  };
  const firstSave = collection.saves[0];
  assert.ok(firstSave);
  firstSave.game.state["currentRoom"] = "missing-room";
  storage.setItem("dunnet.game-saves.v1", JSON.stringify(collection));

  assert.throws(() => listGameSaves(storage), /unknown room/);
  assert.throws(() => loadGameSnapshot(storage, "valid-save"), /unknown room/);
});

void test("rejects unsupported save versions without inventing a fallback", () => {
  const storage = new MemoryStorage();
  saveGameState(storage, createGameState());
  storage.setItem(
    "dunnet.game.v1",
    JSON.stringify({
      version: 99,
      state: createGameState(),
    }),
  );

  assert.throws(() => loadGameState(storage), /Unsupported saved-game version/);
});

void test("migrates version-1 saves with empty departure snapshots", () => {
  const storage = new MemoryStorage();
  const state = dispatchCommand(createGameState(), "east").state;
  const previousState = { ...state } as Record<string, unknown>;
  delete previousState["roomSnapshots"];
  storage.setItem(
    "dunnet.game.v1",
    JSON.stringify({
      version: 1,
      state: previousState,
    }),
  );

  const loaded = loadGameState(storage);

  assert.ok(loaded);
  assert.equal(loaded.currentRoom, "dirt-road");
  assert.deepEqual(loaded.roomSnapshots, createGameState().roomSnapshots);
  const marker = createGameView(loaded).mapMarkers.find((candidate) => candidate.roomId === "dead-end");
  assert.match(marker?.tooltip ?? "", /No departure view was recorded/);
});

void test("migrates version-2 saves with old-building state defaults", () => {
  const storage = new MemoryStorage();
  saveGameState(storage, createGameState());
  const envelope = JSON.parse(storage.values.get("dunnet.game.v1") ?? "") as {
    version: number;
    state: Record<string, unknown>;
  };
  envelope.version = 2;
  delete envelope.state["computerRepaired"];
  delete envelope.state["saunaLevel"];
  delete envelope.state["keyLevel"];
  for (const key of ["roomObjects", "diggables", "roomSnapshots"]) {
    const rooms = envelope.state[key] as Record<string, unknown>;
    for (const roomId of [
      "old-building-hallway",
      "mailroom",
      "computer-room",
      "meadow",
      "receiving-room",
      "northbound-hallway",
      "sauna",
      "hallway-end",
      "weight-room",
    ]) {
      Reflect.deleteProperty(rooms, roomId);
    }
  }
  storage.setItem("dunnet.game.v1", JSON.stringify(envelope));

  const loaded = loadGameState(storage);

  assert.ok(loaded);
  assert.equal(loaded.computerRepaired, false);
  assert.equal(loaded.saunaLevel, 0);
  assert.equal(loaded.keyLevel, 0);
  assert.deepEqual(loaded.roomObjects.meadow, ["lamp", "license", "silver"]);
  assert.deepEqual(loaded.roomObjects["weight-room"], ["weight", "life-preserver"]);
  assert.equal(loaded.roomSnapshots.mailroom, null);
});

void test("migrates version-11 saves with empty UX history defaults", () => {
  const storage = new MemoryStorage();
  saveGameState(storage, createGameState());
  const envelope = JSON.parse(storage.values.get("dunnet.game.v1") ?? "") as {
    version: number;
    state: Record<string, unknown>;
  };
  envelope.version = 11;
  delete envelope.state["messageHistory"];
  delete envelope.state["discoveredClues"];
  storage.setItem("dunnet.game.v1", JSON.stringify(envelope));

  const loaded = loadGameState(storage);

  assert.ok(loaded);
  assert.deepEqual(loaded.messageHistory, []);
  assert.deepEqual(loaded.discoveredClues, []);
});

void test("migrates version-12 maze weights as floor placements", () => {
  const storage = new MemoryStorage();
  const state: ReturnType<typeof createGameState> = {
    ...createGameState(),
    currentRoom: "maze-button-room",
    visitedRooms: ["dead-end", "maze-button-room"],
    turn: 20,
    roomObjects: {
      ...createGameState().roomObjects,
      "weight-room": ["life-preserver"],
      "maze-button-room": ["weight"],
    },
  };
  saveGameState(storage, state);
  const envelope = JSON.parse(storage.values.get("dunnet.game.v1") ?? "") as {
    version: number;
    state: Record<string, unknown>;
  };
  envelope.version = 12;
  delete envelope.state["mazeWeightOnButton"];
  storage.setItem("dunnet.game.v1", JSON.stringify(envelope));

  const loaded = loadGameState(storage);

  assert.ok(loaded);
  assert.equal(loaded.mazeWeightOnButton, false);
  assert.equal(createGameView(loaded).actions.find((action) => action.command === "up")?.disabledReason, null);
});

void test("rejects malformed saved state and persists the speech preference", () => {
  const storage = new MemoryStorage();
  storage.setItem("dunnet.game.v1", "{bad json");

  assert.throws(() => loadGameState(storage), /not valid JSON/);

  saveSpeechPreference(storage, true);
  assert.equal(loadSpeechPreference(storage), true);
  saveSpeechPreference(storage, false);
  assert.equal(loadSpeechPreference(storage), false);
});

void test("rejects saves with duplicate discoveries or misplaced items", () => {
  const duplicateRoom = saveWithState(createGameState(), (state) => {
    state.visitedRooms.push("dead-end");
  });
  const nonPortableInventory = saveWithState(createGameState(), (state) => {
    state.inventory.push("bear");
    state.roomObjects["bear-hangout"] = [];
  });
  const duplicateItem = saveWithState(createGameState(), (state) => {
    state.inventory.push("food");
  });
  const nonPortableDiggable = saveWithState(createGameState(), (state) => {
    state.inventory = [];
    state.diggables.fork = ["boulder"];
  });
  const excessiveLampCopies = saveWithState(createGameState(), (state) => {
    state.inventory.push("lamp");
    state.inventory.push("lamp");
  });

  assert.throws(() => loadGameState(duplicateRoom), /visitedRooms must not contain duplicates/);
  assert.throws(() => loadGameState(nonPortableInventory), /non-portable item/);
  assert.throws(() => loadGameState(duplicateItem), /places item "food" too many times/);
  assert.throws(() => loadGameState(nonPortableDiggable), /diggables contains non-portable item/);
  assert.throws(() => loadGameState(excessiveLampCopies), /places item "lamp" too many times/);
});

void test("rejects saves with inconsistent movement and overloaded inventory", () => {
  const inconsistentMovement = saveWithState(createGameState(), (state) => {
    state.previousRoom = "dirt-road";
  });
  const overloaded = saveWithState(createGameState(), (state) => {
    state.inventory.push("food");
    state.roomObjects["southeast-road"] = [];
    state.capacity = 1;
  });

  assert.throws(() => loadGameState(inconsistentMovement), /inconsistent previous movement/);
  assert.throws(() => loadGameState(overloaded), /exceeds its carrying capacity/);
});

void test("rejects saves that claim the maze weight is on its button without the weight", () => {
  const missingWeight = saveWithState(createGameState(), (state) => {
    state.mazeWeightOnButton = true;
  });

  assert.throws(() => loadGameState(missingWeight), /requires the weight in the maze button room/);
});

void test("rejects invalid recent messages and clue journal entries", () => {
  const excessiveHistory = saveWithState(createGameState(), (state) => {
    state.messageHistory = ["one", "two", "three", "four", "five", "six", "seven"];
  });
  const unknownClue = saveWithState(createGameState(), (state) => {
    state.discoveredClues = ["missing-clue"];
  });
  const duplicateClue = saveWithState(createGameState(), (state) => {
    state.discoveredClues = ["mailroom-names", "mailroom-names"];
  });

  assert.throws(() => loadGameState(excessiveHistory), /at most 6 messages/);
  assert.throws(() => loadGameState(unknownClue), /unknown clue/);
  assert.throws(() => loadGameState(duplicateClue), /must not contain duplicates/);
});

void test("round-trips conditional, scripted, and mode transitions", () => {
  const enteredCave = dispatchCommand(
    {
      ...createGameState(),
      currentRoom: "cave-entrance",
      visitedRooms: ["dead-end", "cave-entrance"],
      turn: 20,
    },
    "in",
  ).state;
  assertRoundTrip(enteredCave);

  const unixState: ReturnType<typeof createGameState> = {
    ...createGameState(),
    currentRoom: "computer-room",
    visitedRooms: ["dead-end", "computer-room"],
    turn: 20,
    mode: "unix",
    loggedIn: true,
  };
  assertRoundTrip(dispatchCommand(unixState, "rlogin gamma").state);
  assertRoundTrip(dispatchCommand(dispatchCommand(unixState, "rlogin gamma").state, "rlogin password worms").state);

  const questionState: ReturnType<typeof createGameState> = {
    ...createGameState(),
    currentRoom: "question-room-one",
    visitedRooms: ["dead-end", "question-room-one"],
    turn: 20,
    endgame: true,
    questionOrder: ["pokey-password", "ftp-password"],
    pendingPrompt: { kind: "question", questionId: "pokey-password" },
    currentQuestionId: "pokey-password",
  };
  assertRoundTrip(dispatchCommand(questionState, "answer 0").state);
});

function saveWithState(
  state: ReturnType<typeof createGameState>,
  mutate: (state: MutableGameState) => void,
): MemoryStorage {
  const storage = new MemoryStorage();
  saveGameState(storage, state);
  const envelope = JSON.parse(storage.values.get("dunnet.game.v1") ?? "") as {
    version: number;
    state: MutableGameState;
  };
  mutate(envelope.state);
  storage.setItem("dunnet.game.v1", JSON.stringify(envelope));
  return storage;
}

interface MutableGameState {
  currentRoom: ReturnType<typeof createGameState>["currentRoom"];
  previousRoom: ReturnType<typeof createGameState>["previousRoom"];
  lastMovement: ReturnType<typeof createGameState>["lastMovement"];
  visitedRooms: ReturnType<typeof createGameState>["visitedRooms"][number][];
  inventory: ReturnType<typeof createGameState>["inventory"][number][];
  roomObjects: Record<
    ReturnType<typeof createGameState>["currentRoom"],
    ReturnType<typeof createGameState>["inventory"][number][]
  >;
  diggables: Record<
    ReturnType<typeof createGameState>["currentRoom"],
    ReturnType<typeof createGameState>["inventory"][number][] | null
  >;
  roomSnapshots: Record<ReturnType<typeof createGameState>["currentRoom"], string[] | null>;
  turn: number;
  score: number;
  capacity: number;
  buildingGateOpen: boolean;
  mazeWeightOnButton: boolean;
  lifecycle: "playing" | "dead" | "won";
  computerRepaired: boolean;
  saunaLevel: number;
  keyLevel: number;
  needsUrination: boolean;
  combination: number;
  pendingPrompt: unknown;
  ethernetConnected: boolean;
  mode: "dungeon" | "unix" | "ftp" | "dos";
  loggedIn: boolean;
  unixDirectory: unknown;
  uncompressed: boolean;
  sentUnixCommands: string[];
  ftpTransferType: "ascii" | "binary";
  ftpIdentity: string | null;
  floppyInserted: boolean;
  combinationKnown: boolean;
  inBus: boolean;
  mailRestricted: boolean;
  holeOpen: boolean;
  blackLight: boolean;
  jarContents: ReturnType<typeof createGameState>["jarContents"];
  endgame: boolean;
  questionOrder: string[];
  currentQuestionId: string | null;
  messageHistory: string[];
  discoveredClues: string[];
}

function assertRoundTrip(state: ReturnType<typeof createGameState>): void {
  const storage = new MemoryStorage();
  saveGameState(storage, state);
  assert.deepEqual(loadGameState(storage), state);
}
