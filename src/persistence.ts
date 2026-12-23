import { itemDefinitions, roomDefinitions } from "./data.ts";
import type { Direction, GameState, ItemId, RoomId } from "./types.ts";

const gameKey = "dunnet.game.v1";
const speechKey = "dunnet.speech.v1";
const saveVersion = 2;
const previousSaveVersion = 1;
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

export interface PersistenceStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export function saveGameState(storage: PersistenceStorage, state: GameState): void {
  storage.setItem(
    gameKey,
    JSON.stringify({
      version: saveVersion,
      state,
    }),
  );
}

export function loadGameState(storage: PersistenceStorage): GameState | null {
  const serialized = storage.getItem(gameKey);
  if (serialized === null) {
    return null;
  }

  const envelope = expectRecord(parseJson(serialized, "saved game"), "saved game");
  const version = envelope["version"];
  if (version === previousSaveVersion) {
    const previousState = expectRecord(envelope["state"], "saved game state");
    return parseGameState({ ...previousState, roomSnapshots: emptyRoomSnapshots() }, "saved game state");
  }
  if (version !== saveVersion) {
    throw new Error(`Unsupported saved-game version "${String(version)}".`);
  }

  return parseGameState(envelope["state"], "saved game state");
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
    if (previousRoom?.exits[state.lastMovement] !== state.currentRoom) {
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

  const placements = [
    ...state.inventory,
    ...Object.values(state.roomObjects).flat(),
    ...Object.values(state.diggables).flatMap((items) => items ?? []),
  ];
  if (new Set(placements).size !== placements.length) {
    throw new Error(`${path} places the same item more than once.`);
  }

  const weights = new Map(itemDefinitions.map((item) => [item.id, item.weight]));
  const carriedWeight = state.inventory.reduce((total, itemId) => {
    const weight = weights.get(itemId);
    if (weight === undefined) {
      throw new Error(`${path}.inventory references unknown item "${itemId}".`);
    }
    return total + weight;
  }, 0);
  if (carriedWeight > state.capacity) {
    throw new Error(`${path}.inventory exceeds its carrying capacity.`);
  }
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

function createRoomRecord<T>(parseRoom: (roomId: RoomId) => T): Readonly<Record<RoomId, T>> {
  return {
    "dead-end": parseRoom("dead-end"),
    "dirt-road": parseRoom("dirt-road"),
    fork: parseRoom("fork"),
    "northeast-road": parseRoom("northeast-road"),
    "building-front": parseRoom("building-front"),
    "southeast-road": parseRoom("southeast-road"),
    "bear-hangout": parseRoom("bear-hangout"),
  };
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

function expectBoolean(value: unknown, path: string): boolean {
  if (typeof value !== "boolean") {
    throw new Error(`${path} must be a boolean.`);
  }
  return value;
}

function expectLifecycle(value: unknown, path: string): GameState["lifecycle"] {
  if (value !== "playing" && value !== "dead") {
    throw new Error(`${path} must be "playing" or "dead".`);
  }
  return value;
}
