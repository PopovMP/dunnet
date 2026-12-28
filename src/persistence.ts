import { clueDefinitions, initialGameState, itemDefinitions, questionDefinitions, roomDefinitions } from "./data.ts";
import { recentMessageLimit } from "./types.ts";
import type { ClueId, Direction, GameState, ItemId, RoomId } from "./types.ts";

const gameKey = "dunnet.game.v1";
const speechKey = "dunnet.speech.v1";
const gameSavesKey = "dunnet.game-saves.v1";
const saveVersion = 13;
const gameSavesVersion = 1;
const minimumSaveVersion = 1;
const roomIds = new Set<string>(roomDefinitions.map((room) => room.id));
const itemIds = new Set<string>(itemDefinitions.map((item) => item.id));
const portableItemIds = new Set<string>(itemDefinitions.filter((item) => item.portable).map((item) => item.id));
const directions = new Set<string>([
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
]);
const questionIds = new Set<string>(questionDefinitions.map((question) => question.id));
const clueIds = new Set<string>(clueDefinitions.map((clue) => clue.id));

export interface PersistenceStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface GameSave {
  readonly id: string;
  readonly label: string;
  readonly savedAt: string;
  readonly state: GameState;
}

export function saveGameState(storage: PersistenceStorage, state: GameState): void {
  storage.setItem(gameKey, JSON.stringify(createGameStateEnvelope(state)));
}

export function loadGameState(storage: PersistenceStorage): GameState | null {
  const serialized = storage.getItem(gameKey);
  if (serialized === null) {
    return null;
  }

  return parseGameStateEnvelope(parseJson(serialized, "saved game"), "saved game");
}

export function saveGameSnapshot(
  storage: PersistenceStorage,
  state: GameState,
  options: { readonly id?: string; readonly savedAt?: string } = {},
): GameSave {
  const id = options.id ?? `${String(Date.now())}-${Math.random().toString(36).slice(2, 8)}`;
  const savedAt = options.savedAt ?? new Date().toISOString();
  expectSaveId(id, "saved game.id");
  expectSavedAt(savedAt, "saved game.savedAt");
  const saves = listGameSaves(storage).filter((save) => save.id !== id);
  const save: GameSave = {
    id,
    savedAt,
    label: formatGameSaveLabel(state),
    state,
  };
  storage.setItem(
    gameSavesKey,
    JSON.stringify({
      version: gameSavesVersion,
      saves: [save, ...saves].map(({ id: saveId, savedAt: saveTime, state: savedState }) => ({
        id: saveId,
        savedAt: saveTime,
        game: createGameStateEnvelope(savedState),
      })),
    }),
  );
  return save;
}

export function listGameSaves(storage: PersistenceStorage): readonly GameSave[] {
  const serialized = storage.getItem(gameSavesKey);
  if (serialized === null) {
    return [];
  }

  const envelope = expectRecord(parseJson(serialized, "saved-game list"), "saved-game list");
  if (envelope["version"] !== gameSavesVersion) {
    throw new Error(`Unsupported saved-game list version "${String(envelope["version"])}".`);
  }
  const saves = expectArray(envelope["saves"], "saved-game list.saves").map((value, index) => {
    const path = `saved-game list.saves[${String(index)}]`;
    const record = expectRecord(value, path);
    const id = expectSaveId(record["id"], `${path}.id`);
    const savedAt = expectSavedAt(record["savedAt"], `${path}.savedAt`);
    const state = parseGameStateEnvelope(record["game"], `${path}.game`);
    return {
      id,
      savedAt,
      label: formatGameSaveLabel(state),
      state,
    };
  });
  if (new Set(saves.map((save) => save.id)).size !== saves.length) {
    throw new Error("saved-game list contains duplicate IDs.");
  }
  return saves.sort((left, right) => Date.parse(right.savedAt) - Date.parse(left.savedAt));
}

export function loadGameSnapshot(storage: PersistenceStorage, id: string): GameSave | null {
  return listGameSaves(storage).find((save) => save.id === id) ?? null;
}

export function deleteGameSnapshot(storage: PersistenceStorage, id: string): boolean {
  const saves = listGameSaves(storage);
  if (!saves.some((save) => save.id === id)) {
    return false;
  }
  storage.setItem(
    gameSavesKey,
    JSON.stringify({
      version: gameSavesVersion,
      saves: saves
        .filter((save) => save.id !== id)
        .map(({ id: saveId, savedAt, state }) => ({
          id: saveId,
          savedAt,
          game: createGameStateEnvelope(state),
        })),
    }),
  );
  return true;
}

export function formatGameSaveLabel(state: GameState): string {
  const room = roomDefinitions.find((candidate) => candidate.id === state.currentRoom);
  if (room === undefined) {
    throw new Error(`Cannot name a save in unknown room "${state.currentRoom}".`);
  }
  const points = state.endgame
    ? state.roomObjects["endgame-treasure-room"].reduce(
        (total, itemId) => total + (itemDefinitions.find((item) => item.id === itemId)?.points ?? 0),
        0,
      )
    : state.score;
  const maximumScore = state.endgame ? 110 : 90;
  return `Turn ${String(state.turn).padStart(3, "0")} | Score ${String(points)}/${String(maximumScore)} | ${room.name}`;
}

function createGameStateEnvelope(state: GameState): { version: number; state: GameState } {
  return { version: saveVersion, state };
}

function parseGameStateEnvelope(value: unknown, path: string): GameState {
  const envelope = expectRecord(value, path);
  const version = envelope["version"];
  if (
    typeof version === "number" &&
    Number.isInteger(version) &&
    version >= minimumSaveVersion &&
    version < saveVersion
  ) {
    return migratePreviousGameState(envelope["state"], version, `${path}.state`);
  }
  if (version !== saveVersion) {
    throw new Error(`Unsupported saved-game version "${String(version)}".`);
  }

  return parseGameState(envelope["state"], `${path}.state`);
}

export function saveSpeechPreference(storage: PersistenceStorage, enabled: boolean): void {
  storage.setItem(speechKey, enabled ? "on" : "off");
}

export function loadSpeechPreference(storage: PersistenceStorage): boolean {
  const preference = storage.getItem(speechKey);
  if (preference === null || preference === "off") {
    return false;
  }
  if (preference === "on") {
    return true;
  }
  throw new Error("The saved read-aloud preference is invalid.");
}

function parseGameState(value: unknown, path: string): GameState {
  const record = expectRecord(value, path);
  const currentRoom = expectRoomId(record["currentRoom"], `${path}.currentRoom`);
  const visitedRooms = expectArray(record["visitedRooms"], `${path}.visitedRooms`).map((roomId, index) =>
    expectRoomId(roomId, `${path}.visitedRooms[${String(index)}]`),
  );
  if (!visitedRooms.includes(currentRoom)) {
    throw new Error(`${path}.visitedRooms must include the current room.`);
  }
  if (new Set(visitedRooms).size !== visitedRooms.length) {
    throw new Error(`${path}.visitedRooms must not contain duplicates.`);
  }

  const state: GameState = {
    currentRoom,
    previousRoom: expectNullableRoomId(record["previousRoom"], `${path}.previousRoom`),
    lastMovement: expectNullableDirection(record["lastMovement"], `${path}.lastMovement`),
    visitedRooms,
    inventory: parseItemArray(record["inventory"], `${path}.inventory`),
    roomObjects: parseRoomObjects(record["roomObjects"], `${path}.roomObjects`),
    diggables: parseDiggables(record["diggables"], `${path}.diggables`),
    roomSnapshots: parseRoomSnapshots(record["roomSnapshots"], `${path}.roomSnapshots`),
    turn: expectNonNegativeInteger(record["turn"], `${path}.turn`),
    score: expectScore(record["score"], `${path}.score`),
    capacity: expectPositiveInteger(record["capacity"], `${path}.capacity`),
    buildingGateOpen: expectBoolean(record["buildingGateOpen"], `${path}.buildingGateOpen`),
    mazeWeightOnButton: expectBoolean(record["mazeWeightOnButton"], `${path}.mazeWeightOnButton`),
    computerRepaired: expectBoolean(record["computerRepaired"], `${path}.computerRepaired`),
    saunaLevel: expectSaunaLevel(record["saunaLevel"], `${path}.saunaLevel`),
    keyLevel: expectNonNegativeInteger(record["keyLevel"], `${path}.keyLevel`),
    needsUrination: expectBoolean(record["needsUrination"], `${path}.needsUrination`),
    combination: expectCombination(record["combination"], `${path}.combination`),
    pendingPrompt: expectPendingPrompt(record["pendingPrompt"], `${path}.pendingPrompt`),
    ethernetConnected: expectBoolean(record["ethernetConnected"], `${path}.ethernetConnected`),
    mode: expectGameMode(record["mode"], `${path}.mode`),
    loggedIn: expectBoolean(record["loggedIn"], `${path}.loggedIn`),
    unixDirectory: expectUnixDirectory(record["unixDirectory"], `${path}.unixDirectory`),
    uncompressed: expectBoolean(record["uncompressed"], `${path}.uncompressed`),
    sentUnixCommands: expectArray(record["sentUnixCommands"], `${path}.sentUnixCommands`).map((command, index) =>
      expectString(command, `${path}.sentUnixCommands[${String(index)}]`),
    ),
    ftpTransferType: expectFtpTransferType(record["ftpTransferType"], `${path}.ftpTransferType`),
    ftpIdentity: record["ftpIdentity"] === null ? null : expectString(record["ftpIdentity"], `${path}.ftpIdentity`),
    floppyInserted: expectBoolean(record["floppyInserted"], `${path}.floppyInserted`),
    combinationKnown: expectBoolean(record["combinationKnown"], `${path}.combinationKnown`),
    inBus: expectBoolean(record["inBus"], `${path}.inBus`),
    mailRestricted: expectBoolean(record["mailRestricted"], `${path}.mailRestricted`),
    holeOpen: expectBoolean(record["holeOpen"], `${path}.holeOpen`),
    blackLight: expectBoolean(record["blackLight"], `${path}.blackLight`),
    jarContents: parseItemArray(record["jarContents"], `${path}.jarContents`),
    endgame: expectBoolean(record["endgame"], `${path}.endgame`),
    questionOrder: expectArray(record["questionOrder"], `${path}.questionOrder`).map((questionId, index) =>
      expectString(questionId, `${path}.questionOrder[${String(index)}]`),
    ),
    currentQuestionId:
      record["currentQuestionId"] === null
        ? null
        : expectString(record["currentQuestionId"], `${path}.currentQuestionId`),
    messageHistory: expectArray(record["messageHistory"], `${path}.messageHistory`).map((message, index) =>
      expectString(message, `${path}.messageHistory[${String(index)}]`),
    ),
    discoveredClues: expectArray(record["discoveredClues"], `${path}.discoveredClues`).map((clueId, index) =>
      expectClueId(clueId, `${path}.discoveredClues[${String(index)}]`),
    ),
    lifecycle: expectLifecycle(record["lifecycle"], `${path}.lifecycle`),
  };
  validateGameState(state, path);
  return state;
}

function validateGameState(state: GameState, path: string): void {
  if (state.visitedRooms[0] !== "dead-end") {
    throw new Error(`${path}.visitedRooms must begin with the starting room.`);
  }
  if (state.visitedRooms.length - 1 > state.turn) {
    throw new Error(`${path}.turn is too low for the discovered rooms.`);
  }
  if ((state.previousRoom === null) !== (state.lastMovement === null) || state.previousRoom === state.currentRoom) {
    throw new Error(`${path} has an inconsistent previous movement.`);
  }
  if (state.previousRoom !== null && !state.visitedRooms.includes(state.previousRoom)) {
    throw new Error(`${path}.previousRoom must be a visited room.`);
  }
  if (state.previousRoom !== null && state.lastMovement !== null) {
    const previousRoom = roomDefinitions.find((room) => room.id === state.previousRoom);
    const directExit = previousRoom?.exits[state.lastMovement] === state.currentRoom;
    const conditionalExit = previousRoom?.conditionalExits.includes(state.lastMovement) === true;
    const scriptedTransitions: Readonly<Record<string, string>> = {
      "computer-room:receiving-room:in": "rlogin-gamma",
      "computer-room:treasure-room:in": "rlogin-endgame",
      "gamma-computing-center:computer-room:east": "break-cable",
      "fourth-vermont:vermont-station:down": "jar-explosion",
    };
    const isQuestionAnswer =
      isQuestionRoom(state.previousRoom) && (state.lastMovement === "north" || state.lastMovement === "south");
    const transitionKey = `${state.previousRoom}:${state.currentRoom}:${state.lastMovement}`;
    if (!directExit && !conditionalExit && !isQuestionAnswer && scriptedTransitions[transitionKey] === undefined) {
      throw new Error(`${path} has an inconsistent previous movement.`);
    }
  }

  for (const [roomId, snapshot] of Object.entries(state.roomSnapshots)) {
    if (snapshot !== null && !state.visitedRooms.includes(roomId as RoomId)) {
      throw new Error(`${path}.roomSnapshots must only contain visited rooms.`);
    }
  }

  for (const itemId of state.inventory) {
    if (!portableItemIds.has(itemId)) {
      throw new Error(`${path}.inventory contains non-portable item "${itemId}".`);
    }
  }
  if (state.jarContents.length > 0 && !state.inventory.includes("jar")) {
    throw new Error(`${path}.jarContents requires a carried jar.`);
  }
  if (state.mazeWeightOnButton && !state.roomObjects["maze-button-room"].includes("weight")) {
    throw new Error(`${path}.mazeWeightOnButton requires the weight in the maze button room.`);
  }

  for (const items of Object.values(state.diggables)) {
    for (const itemId of items ?? []) {
      if (!portableItemIds.has(itemId)) {
        throw new Error(`${path}.diggables contains non-portable item "${itemId}".`);
      }
    }
  }

  for (const [roomId, items] of Object.entries(state.roomObjects)) {
    const room = roomDefinitions.find((definition) => definition.id === roomId);
    for (const itemId of items) {
      if (room?.scenery.includes(itemId)) {
        throw new Error(`${path}.roomObjects duplicates scenery "${itemId}" in "${roomId}".`);
      }
    }
  }

  if (state.saunaLevel === 4 && state.lifecycle !== "dead") {
    throw new Error(`${path}.lifecycle must be "dead" at sauna level 4.`);
  }
  if (state.pendingPrompt?.kind === "combination" && state.currentRoom !== "north-end-cave-passage") {
    throw new Error(`${path}.pendingPrompt is invalid in the current room.`);
  }
  if ((state.pendingPrompt?.kind === "unix-login" || state.pendingPrompt?.kind === "rlogin") && state.mode !== "unix") {
    throw new Error(`${path}.pendingPrompt is invalid in the current mode.`);
  }
  if (state.pendingPrompt?.kind === "ftp-login" && state.mode !== "ftp") {
    throw new Error(`${path}.pendingPrompt is invalid in the current mode.`);
  }
  if (state.pendingPrompt?.kind === "question") {
    if (!questionIds.has(state.pendingPrompt.questionId)) {
      throw new Error(`${path}.pendingPrompt references an unknown question.`);
    }
    if (state.currentQuestionId !== state.pendingPrompt.questionId) {
      throw new Error(`${path}.pendingPrompt does not match the current question.`);
    }
  }
  if (state.currentQuestionId !== null) {
    if (!questionIds.has(state.currentQuestionId)) {
      throw new Error(`${path}.currentQuestionId references an unknown question.`);
    }
    if (state.pendingPrompt?.kind !== "question") {
      throw new Error(`${path}.currentQuestionId requires a pending question prompt.`);
    }
  }
  if (
    state.questionOrder.some((questionId) => !questionIds.has(questionId)) ||
    new Set(state.questionOrder).size !== state.questionOrder.length
  ) {
    throw new Error(`${path}.questionOrder is invalid.`);
  }
  if (state.messageHistory.length > recentMessageLimit) {
    throw new Error(`${path}.messageHistory must contain at most ${String(recentMessageLimit)} messages.`);
  }
  if (state.messageHistory.some((message) => message.length === 0)) {
    throw new Error(`${path}.messageHistory must not contain empty messages.`);
  }
  if (new Set(state.discoveredClues).size !== state.discoveredClues.length) {
    throw new Error(`${path}.discoveredClues must not contain duplicates.`);
  }
  if (regularScore(state) !== state.score) {
    throw new Error(`${path}.score does not match the treasure room.`);
  }

  const placements = [
    ...state.inventory,
    ...state.jarContents,
    ...Object.values(state.roomObjects).flat(),
    ...Object.values(state.diggables).flatMap((items) => items ?? []),
  ];
  const placementCounts = new Map<ItemId, number>();
  for (const itemId of placements) {
    placementCounts.set(itemId, (placementCounts.get(itemId) ?? 0) + 1);
  }

  for (const [itemId, count] of placementCounts) {
    const maximumCopies = itemDefinitions.find((item) => item.id === itemId)?.maximumCopies;
    if (maximumCopies === undefined || count > maximumCopies) {
      throw new Error(`${path} places item "${itemId}" too many times.`);
    }
  }

  const weights = new Map(itemDefinitions.map((item) => [item.id, item.weight]));
  const carriedWeight =
    state.inventory.reduce((total, itemId) => {
      const weight = weights.get(itemId);
      if (weight === undefined) {
        throw new Error(`${path}.inventory references unknown item "${itemId}".`);
      }
      return total + weight;
    }, 0) + state.jarContents.reduce((total, itemId) => total + (weights.get(itemId) ?? 0), 0);
  if (carriedWeight > state.capacity) {
    throw new Error(`${path}.inventory exceeds its carrying capacity.`);
  }
}

function regularScore(state: GameState): number {
  if (state.roomObjects["treasure-room"].includes("urine")) {
    return 0;
  }
  const weights = new Map(itemDefinitions.map((item) => [item.id, item.points]));
  return state.roomObjects["treasure-room"].reduce((total, itemId) => total + (weights.get(itemId) ?? 0), 0);
}

function parseRoomObjects(value: unknown, path: string): GameState["roomObjects"] {
  const roomObjects = expectRecord(value, path);
  return createRoomRecord((roomId) => parseItemArray(roomObjects[roomId], `${path}.${roomId}`));
}

function parseDiggables(value: unknown, path: string): GameState["diggables"] {
  const diggables = expectRecord(value, path);
  return createRoomRecord((roomId) => {
    const items = diggables[roomId];
    return items === null ? null : parseItemArray(items, `${path}.${roomId}`);
  });
}

function parseRoomSnapshots(value: unknown, path: string): GameState["roomSnapshots"] {
  const roomSnapshots = expectRecord(value, path);
  return createRoomRecord((roomId) => {
    const snapshot = roomSnapshots[roomId];
    if (snapshot === null) {
      return null;
    }
    const rows = expectArray(snapshot, `${path}.${roomId}`);
    if (rows.length === 0) {
      throw new Error(`${path}.${roomId} must contain at least one row.`);
    }
    return rows.map((row, index) => expectString(row, `${path}.${roomId}[${String(index)}]`));
  });
}

function emptyRoomSnapshots(): GameState["roomSnapshots"] {
  return createRoomRecord(() => null);
}

function migratePreviousGameState(value: unknown, version: number, path: string): GameState {
  const previousState = expectRecord(value, path);
  const roomObjects = expectRecord(previousState["roomObjects"], `${path}.roomObjects`);
  const diggables = expectRecord(previousState["diggables"], `${path}.diggables`);
  const roomSnapshots =
    version === 1
      ? emptyRoomSnapshots()
      : {
          ...emptyRoomSnapshots(),
          ...expectRecord(previousState["roomSnapshots"], `${path}.roomSnapshots`),
        };

  return parseGameState(
    {
      ...previousState,
      roomObjects: { ...initialGameState.roomObjects, ...roomObjects },
      diggables: { ...initialGameState.diggables, ...diggables },
      roomSnapshots,
      mazeWeightOnButton: previousStateValue(previousState, "mazeWeightOnButton", initialGameState.mazeWeightOnButton),
      computerRepaired: previousStateValue(previousState, "computerRepaired", initialGameState.computerRepaired),
      saunaLevel: previousStateValue(previousState, "saunaLevel", initialGameState.saunaLevel),
      keyLevel: previousStateValue(previousState, "keyLevel", initialGameState.keyLevel),
      needsUrination: previousStateValue(previousState, "needsUrination", initialGameState.needsUrination),
      combination: previousStateValue(previousState, "combination", initialGameState.combination),
      pendingPrompt: null,
      ethernetConnected: previousStateValue(previousState, "ethernetConnected", initialGameState.ethernetConnected),
      mode: previousStateValue(previousState, "mode", initialGameState.mode),
      loggedIn: previousStateValue(previousState, "loggedIn", initialGameState.loggedIn),
      unixDirectory: previousStateValue(previousState, "unixDirectory", initialGameState.unixDirectory),
      uncompressed: previousStateValue(previousState, "uncompressed", initialGameState.uncompressed),
      sentUnixCommands: previousStateValue(previousState, "sentUnixCommands", initialGameState.sentUnixCommands),
      ftpTransferType: previousStateValue(previousState, "ftpTransferType", initialGameState.ftpTransferType),
      ftpIdentity: previousStateValue(previousState, "ftpIdentity", initialGameState.ftpIdentity),
      floppyInserted: previousStateValue(previousState, "floppyInserted", initialGameState.floppyInserted),
      combinationKnown: previousStateValue(previousState, "combinationKnown", initialGameState.combinationKnown),
      inBus: previousStateValue(previousState, "inBus", initialGameState.inBus),
      mailRestricted: previousStateValue(previousState, "mailRestricted", initialGameState.mailRestricted),
      holeOpen: previousStateValue(previousState, "holeOpen", initialGameState.holeOpen),
      blackLight: previousStateValue(previousState, "blackLight", initialGameState.blackLight),
      jarContents: previousStateValue(previousState, "jarContents", initialGameState.jarContents),
      endgame: previousStateValue(previousState, "endgame", initialGameState.endgame),
      questionOrder: previousStateValue(previousState, "questionOrder", initialGameState.questionOrder),
      currentQuestionId: previousStateValue(previousState, "currentQuestionId", initialGameState.currentQuestionId),
      messageHistory: previousStateValue(previousState, "messageHistory", []),
      discoveredClues: previousStateValue(previousState, "discoveredClues", []),
    },
    path,
  );
}

function previousStateValue(state: Record<string, unknown>, key: string, defaultValue: unknown): unknown {
  return Object.hasOwn(state, key) ? state[key] : defaultValue;
}

function createRoomRecord<T>(parseRoom: (roomId: RoomId) => T): Readonly<Record<RoomId, T>> {
  const record: Partial<Record<RoomId, T>> = {};
  for (const room of roomDefinitions) {
    record[room.id] = parseRoom(room.id);
  }
  return record as Readonly<Record<RoomId, T>>;
}

function parseItemArray(value: unknown, path: string): readonly ItemId[] {
  return expectArray(value, path).map((itemId, index) => expectItemId(itemId, `${path}[${String(index)}]`));
}

function parseJson(serialized: string, label: string): unknown {
  try {
    return JSON.parse(serialized) as unknown;
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new Error(`The ${label} is not valid JSON: ${detail}`);
  }
}

function expectRecord(value: unknown, path: string): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error(`${path} must be an object.`);
  }
  return value as Record<string, unknown>;
}

function expectArray(value: unknown, path: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`${path} must be an array.`);
  }
  return value;
}

function expectString(value: unknown, path: string): string {
  if (typeof value !== "string") {
    throw new Error(`${path} must be a string.`);
  }
  return value;
}

function expectSaveId(value: unknown, path: string): string {
  const id = expectString(value, path);
  if (id.length === 0 || id.length > 120) {
    throw new Error(`${path} must contain between 1 and 120 characters.`);
  }
  return id;
}

function expectSavedAt(value: unknown, path: string): string {
  const savedAt = expectString(value, path);
  const timestamp = Date.parse(savedAt);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString() !== savedAt) {
    throw new Error(`${path} must be a valid ISO timestamp.`);
  }
  return savedAt;
}

function expectRoomId(value: unknown, path: string): RoomId {
  if (typeof value !== "string" || !roomIds.has(value)) {
    throw new Error(`${path} references an unknown room.`);
  }
  return value as RoomId;
}

function expectNullableRoomId(value: unknown, path: string): RoomId | null {
  return value === null ? null : expectRoomId(value, path);
}

function expectItemId(value: unknown, path: string): ItemId {
  if (typeof value !== "string" || !itemIds.has(value)) {
    throw new Error(`${path} references an unknown item.`);
  }
  return value as ItemId;
}

function expectClueId(value: unknown, path: string): ClueId {
  if (typeof value !== "string" || !clueIds.has(value)) {
    throw new Error(`${path} references an unknown clue.`);
  }
  return value as ClueId;
}

function expectNullableDirection(value: unknown, path: string): Direction | null {
  if (value === null) {
    return null;
  }
  if (typeof value !== "string" || !directions.has(value)) {
    throw new Error(`${path} references an unknown direction.`);
  }
  return value as Direction;
}

function expectNonNegativeInteger(value: unknown, path: string): number {
  if (!Number.isInteger(value) || (value as number) < 0) {
    throw new Error(`${path} must be a non-negative integer.`);
  }
  return value as number;
}

function expectPositiveInteger(value: unknown, path: string): number {
  if (!Number.isInteger(value) || (value as number) <= 0) {
    throw new Error(`${path} must be a positive integer.`);
  }
  return value as number;
}

function expectScore(value: unknown, path: string): number {
  const score = expectNonNegativeInteger(value, path);
  if (score > 90) {
    throw new Error(`${path} must not exceed 90.`);
  }
  return score;
}

function expectSaunaLevel(value: unknown, path: string): number {
  const level = expectNonNegativeInteger(value, path);
  if (level > 4) {
    throw new Error(`${path} must not exceed 4.`);
  }
  return level;
}

function expectCombination(value: unknown, path: string): number {
  const combination = expectNonNegativeInteger(value, path);
  if (combination < 100 || combination > 999) {
    throw new Error(`${path} must be between 100 and 999.`);
  }
  return combination;
}

function expectPendingPrompt(value: unknown, path: string): GameState["pendingPrompt"] {
  if (value === null) {
    return null;
  }
  const prompt = expectRecord(value, path);
  if (prompt["kind"] === "combination") {
    const entered = expectString(prompt["entered"], `${path}.entered`);
    if (entered.length > 3 || !/^\d*$/.test(entered)) {
      throw new Error(`${path}.entered must contain at most three digits.`);
    }
    return { kind: "combination", entered };
  }
  if (prompt["kind"] === "rlogin") {
    return { kind: "rlogin" };
  }
  if (prompt["kind"] === "question") {
    return {
      kind: "question",
      questionId: expectString(prompt["questionId"], `${path}.questionId`),
    };
  }
  if (prompt["kind"] === "unix-login" || prompt["kind"] === "ftp-login") {
    const field = prompt["field"];
    if (field !== "username" && field !== "password") {
      throw new Error(`${path}.field must be "username" or "password".`);
    }
    const username = prompt["username"] === null ? null : expectString(prompt["username"], `${path}.username`);
    return { kind: prompt["kind"], field, username };
  }
  throw new Error(`${path}.kind is invalid.`);
}

function expectGameMode(value: unknown, path: string): GameState["mode"] {
  if (value !== "dungeon" && value !== "unix" && value !== "ftp" && value !== "dos") {
    throw new Error(`${path} is invalid.`);
  }
  return value;
}

function expectUnixDirectory(value: unknown, path: string): GameState["unixDirectory"] {
  const directory = expectRecord(value, path);
  if (
    directory["kind"] === "root" ||
    directory["kind"] === "usr" ||
    directory["kind"] === "home" ||
    directory["kind"] === "rooms"
  ) {
    return { kind: directory["kind"] };
  }
  if (directory["kind"] === "room") {
    return { kind: "room", roomId: expectRoomId(directory["roomId"], `${path}.roomId`) };
  }
  throw new Error(`${path}.kind is invalid.`);
}

function expectFtpTransferType(value: unknown, path: string): GameState["ftpTransferType"] {
  if (value !== "ascii" && value !== "binary") {
    throw new Error(`${path} must be "ascii" or "binary".`);
  }
  return value;
}

function expectBoolean(value: unknown, path: string): boolean {
  if (typeof value !== "boolean") {
    throw new Error(`${path} must be a boolean.`);
  }
  return value;
}

function expectLifecycle(value: unknown, path: string): GameState["lifecycle"] {
  if (value !== "playing" && value !== "dead" && value !== "won") {
    throw new Error(`${path} must be "playing", "dead", or "won".`);
  }
  return value;
}

function isQuestionRoom(roomId: RoomId): roomId is "question-room-one" | "question-room-two" | "question-room-three" {
  return roomId === "question-room-one" || roomId === "question-room-two" || roomId === "question-room-three";
}
