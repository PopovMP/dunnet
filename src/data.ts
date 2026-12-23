import messages from "./data/content/messages.json" with { type: "json" };
import symbols from "./data/ui-symbols.json" with { type: "json" };
import initialState from "./data/world/initial-state.json" with { type: "json" };
import items from "./data/world/items.json" with { type: "json" };
import rooms from "./data/world/rooms.json" with { type: "json" };
import type { Direction, ItemId, RoomId } from "./types.ts";

export interface RoomDefinition {
  readonly id: RoomId;
  readonly legacyId: number;
  readonly name: string;
  readonly description: string;
  readonly region: string;
  readonly naturallyLit: boolean;
  readonly layout: {
    readonly x: number;
    readonly y: number;
  };
  readonly exits: Readonly<Partial<Record<Direction, RoomId>>>;
  readonly conditionalExits: readonly Direction[];
  readonly scenery: readonly ItemId[];
}

export interface ItemDefinition {
  readonly id: ItemId;
  readonly legacyId: number;
  readonly name: string;
  readonly glyph: string;
  readonly weight: number;
  readonly maximumCopies: number;
  readonly portable: boolean;
  readonly aliases: readonly string[];
  readonly examination: string;
}

export interface SymbolDefinition {
  readonly id: string;
  readonly glyph: string;
  readonly label: string;
}

const roomIds = new Set<string>([
  "dead-end",
  "dirt-road",
  "fork",
  "northeast-road",
  "building-front",
  "southeast-road",
  "bear-hangout",
  "old-building-hallway",
  "mailroom",
  "computer-room",
  "meadow",
  "receiving-room",
  "northbound-hallway",
  "sauna",
  "hallway-end",
  "weight-room",
]);
const itemIds = new Set<string>([
  "shovel",
  "lamp",
  "cpu",
  "food",
  "key",
  "weight",
  "life-preserver",
  "silver",
  "license",
  "boulder",
  "trees",
  "coconuts",
  "bear",
  "soft-ground",
  "bins",
  "computer",
  "dial",
  "ladder",
  "gate",
]);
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
const symbolIds = new Set<string>(["player", "location", "connection"]);
const oppositeDirections: Readonly<Record<Direction, Direction>> = {
  north: "south",
  south: "north",
  east: "west",
  west: "east",
  northeast: "southwest",
  southeast: "northwest",
  northwest: "southeast",
  southwest: "northeast",
  up: "down",
  down: "up",
  in: "out",
  out: "in",
};

export const roomDefinitions = rooms.map((room, index) => parseRoom(room, index));
export const itemDefinitions = items.map((item, index) => parseItem(item, index));
export const symbolDefinitions = symbols.map((symbol, index) => parseSymbol(symbol, index));
export const gameMessages = messages;
export const initialGameState: {
  readonly currentRoom: RoomId;
  readonly inventory: readonly ItemId[];
  readonly roomObjects: Readonly<Record<RoomId, readonly ItemId[]>>;
  readonly diggables: Readonly<Record<RoomId, readonly ItemId[] | null>>;
  readonly turn: number;
  readonly score: number;
  readonly capacity: number;
  readonly buildingGateOpen: boolean;
  readonly computerRepaired: boolean;
  readonly saunaLevel: number;
  readonly keyLevel: number;
} = parseInitialState(initialState);

validateResources();

export const roomsById = new Map(roomDefinitions.map((room) => [room.id, room]));
export const itemsById = new Map(itemDefinitions.map((item) => [item.id, item]));
export const itemsByAlias = new Map(
  itemDefinitions.flatMap((item) => item.aliases.map((alias) => [alias, item] as const)),
);

function validateResources(): void {
  assertUnique(
    roomDefinitions.map((room) => room.id),
    "room",
  );
  assertUnique(
    itemDefinitions.map((item) => item.id),
    "item",
  );
  assertUnique(
    symbolDefinitions.map((symbol) => symbol.id),
    "symbol",
  );
  assertUnique(
    roomDefinitions.map((room) => room.legacyId.toString()),
    "room legacy",
  );
  assertUnique(
    itemDefinitions.map((item) => item.legacyId.toString()),
    "item legacy",
  );
  assertUnique(
    itemDefinitions.flatMap((item) => item.aliases),
    "item alias",
  );
  assertCompleteIds(
    roomDefinitions.map((room) => room.id),
    roomIds,
    "room",
  );
  assertCompleteIds(
    itemDefinitions.map((item) => item.id),
    itemIds,
    "item",
  );
  assertCompleteIds(
    symbolDefinitions.map((symbol) => symbol.id),
    symbolIds,
    "symbol",
  );

  const itemDefinitionsById = new Map(itemDefinitions.map((item) => [item.id, item]));
  const layoutPositions = new Set<string>();
  for (const room of roomDefinitions) {
    if (!roomIds.has(room.id)) {
      throw new Error(`Unknown room ID "${room.id}".`);
    }
    if (!Number.isInteger(room.legacyId)) {
      throw new Error(`Room "${room.id}" has a non-integer legacy ID.`);
    }
    if (!Number.isInteger(room.layout.x) || !Number.isInteger(room.layout.y)) {
      throw new Error(`Room "${room.id}" has a non-integer layout coordinate.`);
    }

    const position = `${String(room.layout.x)},${String(room.layout.y)}`;
    if (layoutPositions.has(position)) {
      throw new Error(`Duplicate room layout coordinate "${position}".`);
    }
    layoutPositions.add(position);

    for (const [direction, destination] of Object.entries(room.exits)) {
      if (!directions.has(direction) || !roomIds.has(destination)) {
        throw new Error(`Invalid exit from "${room.id}" to "${destination}".`);
      }
      const reverseDirection = oppositeDirections[direction as Direction];
      const destinationRoom = roomDefinitions.find((candidate) => candidate.id === destination);
      const reciprocalExit = destinationRoom?.exits[reverseDirection] === room.id;
      const reciprocalConditional = destinationRoom?.conditionalExits.includes(reverseDirection) ?? false;
      const conditionalDestination = destinationRoom?.conditionalExits.length !== 0;
      if (!reciprocalExit && !reciprocalConditional && !conditionalDestination) {
        throw new Error(`Exit from "${room.id}" to "${destination}" is not reciprocal.`);
      }
    }

    assertUnique(room.conditionalExits, `conditional exit in "${room.id}"`);
    for (const direction of room.conditionalExits) {
      if (room.exits[direction] !== undefined) {
        throw new Error(`Room "${room.id}" defines "${direction}" twice.`);
      }
    }

    assertUnique(room.scenery, `scenery in "${room.id}"`);
    for (const objectId of room.scenery) {
      if (!itemIds.has(objectId)) {
        throw new Error(`Room "${room.id}" references unknown scenery "${objectId}".`);
      }
      if (itemDefinitionsById.get(objectId)?.portable !== false) {
        throw new Error(`Room "${room.id}" defines portable scenery "${objectId}".`);
      }
    }
  }

  for (const item of itemDefinitions) {
    if (item.aliases.length === 0) {
      throw new Error(`Item "${item.id}" must define at least one alias.`);
    }
    if (!Number.isInteger(item.weight) || item.weight < 0) {
      throw new Error(`Item "${item.id}" has an invalid weight.`);
    }
    if (!Number.isInteger(item.maximumCopies) || item.maximumCopies <= 0) {
      throw new Error(`Item "${item.id}" has an invalid copy limit.`);
    }
    if (!Number.isInteger(item.legacyId)) {
      throw new Error(`Item "${item.id}" has a non-integer legacy ID.`);
    }
  }

  if (!roomIds.has(initialGameState.currentRoom)) {
    throw new Error(`Initial room "${initialGameState.currentRoom}" does not exist.`);
  }
  if (!Number.isInteger(initialGameState.turn) || initialGameState.turn < 0) {
    throw new Error("Initial turn must be a non-negative integer.");
  }
  if (!Number.isInteger(initialGameState.score) || initialGameState.score < 0 || initialGameState.score > 90) {
    throw new Error("Initial score must be an integer between 0 and 90.");
  }
  if (!Number.isInteger(initialGameState.capacity) || initialGameState.capacity <= 0) {
    throw new Error("Initial capacity must be a positive integer.");
  }
  if (
    !Number.isInteger(initialGameState.saunaLevel) ||
    initialGameState.saunaLevel < 0 ||
    initialGameState.saunaLevel > 4
  ) {
    throw new Error("Initial sauna level must be an integer between 0 and 4.");
  }
  if (!Number.isInteger(initialGameState.keyLevel) || initialGameState.keyLevel < 0) {
    throw new Error("Initial key level must be a non-negative integer.");
  }

  for (const itemId of initialGameState.inventory) {
    if (!itemIds.has(itemId)) {
      throw new Error(`Initial inventory references unknown item "${itemId}".`);
    }
    if (itemDefinitionsById.get(itemId)?.portable !== true) {
      throw new Error(`Initial inventory includes non-portable item "${itemId}".`);
    }
  }

  const initialPlacements: ItemId[] = [...initialGameState.inventory];
  for (const roomId of roomIds) {
    const itemsInRoom = initialGameState.roomObjects[roomId as RoomId];
    const diggableItems = initialGameState.diggables[roomId as RoomId];
    for (const itemId of [...itemsInRoom, ...(diggableItems ?? [])]) {
      if (!itemIds.has(itemId)) {
        throw new Error(`Room "${roomId}" references unknown item "${itemId}".`);
      }
    }
    for (const itemId of diggableItems ?? []) {
      if (itemDefinitionsById.get(itemId)?.portable !== true) {
        throw new Error(`Diggable in "${roomId}" includes non-portable item "${itemId}".`);
      }
    }
    for (const itemId of itemsInRoom) {
      const room = roomDefinitions.find((definition) => definition.id === roomId);
      if (room?.scenery.includes(itemId)) {
        throw new Error(`Room "${roomId}" places scenery "${itemId}" in mutable objects.`);
      }
    }
    initialPlacements.push(...itemsInRoom, ...(diggableItems ?? []));
  }
  const placementCounts = new Map<ItemId, number>();
  for (const itemId of initialPlacements) {
    placementCounts.set(itemId, (placementCounts.get(itemId) ?? 0) + 1);
  }
  for (const [itemId, count] of placementCounts) {
    const maximumCopies = itemDefinitionsById.get(itemId)?.maximumCopies;
    if (maximumCopies === undefined || count > maximumCopies) {
      throw new Error(`Initial item "${itemId}" exceeds its copy limit.`);
    }
  }
}

function assertUnique(values: readonly string[], kind: string): void {
  if (new Set(values).size !== values.length) {
    throw new Error(`Duplicate ${kind}.`);
  }
}

function assertCompleteIds(values: readonly string[], expected: ReadonlySet<string>, kind: string): void {
  for (const expectedId of expected) {
    if (!values.includes(expectedId)) {
      throw new Error(`Missing ${kind} "${expectedId}".`);
    }
  }
}

function parseRoom(value: unknown, index: number): RoomDefinition {
  const path = `rooms[${String(index)}]`;
  const room = expectRecord(value, path);
  const layout = expectRecord(room["layout"], `${path}.layout`);
  const exits = expectRecord(room["exits"], `${path}.exits`);
  const parsedExits: Partial<Record<Direction, RoomId>> = {};

  for (const [direction, destination] of Object.entries(exits)) {
    if (!isDirection(direction)) {
      throw new Error(`${path}.exits contains invalid direction "${direction}".`);
    }
    parsedExits[direction] = expectRoomId(destination, `${path}.exits.${direction}`);
  }

  return {
    id: expectRoomId(room["id"], `${path}.id`),
    legacyId: expectNumber(room["legacyId"], `${path}.legacyId`),
    name: expectString(room["name"], `${path}.name`),
    description: expectString(room["description"], `${path}.description`),
    region: expectString(room["region"], `${path}.region`),
    naturallyLit: expectBoolean(room["naturallyLit"], `${path}.naturallyLit`),
    layout: {
      x: expectNumber(layout["x"], `${path}.layout.x`),
      y: expectNumber(layout["y"], `${path}.layout.y`),
    },
    exits: parsedExits,
    conditionalExits: expectArray(room["conditionalExits"], `${path}.conditionalExits`).map((direction, exitIndex) => {
      const parsedDirection = expectString(direction, `${path}.conditionalExits[${String(exitIndex)}]`);
      if (!isDirection(parsedDirection)) {
        throw new Error(`${path}.conditionalExits contains invalid direction.`);
      }
      return parsedDirection;
    }),
    scenery: expectArray(room["scenery"], `${path}.scenery`).map((itemId, itemIndex) =>
      expectItemId(itemId, `${path}.scenery[${String(itemIndex)}]`),
    ),
  };
}

function parseItem(value: unknown, index: number): ItemDefinition {
  const path = `items[${String(index)}]`;
  const item = expectRecord(value, path);

  return {
    id: expectItemId(item["id"], `${path}.id`),
    legacyId: expectNumber(item["legacyId"], `${path}.legacyId`),
    name: expectString(item["name"], `${path}.name`),
    glyph: expectString(item["glyph"], `${path}.glyph`),
    weight: expectNumber(item["weight"], `${path}.weight`),
    maximumCopies: expectNumber(item["maximumCopies"], `${path}.maximumCopies`),
    portable: expectBoolean(item["portable"], `${path}.portable`),
    aliases: expectArray(item["aliases"], `${path}.aliases`).map((alias, aliasIndex) =>
      expectString(alias, `${path}.aliases[${String(aliasIndex)}]`),
    ),
    examination: expectString(item["examination"], `${path}.examination`),
  };
}

function parseSymbol(value: unknown, index: number): SymbolDefinition {
  const path = `symbols[${String(index)}]`;
  const symbol = expectRecord(value, path);

  return {
    id: expectString(symbol["id"], `${path}.id`),
    glyph: expectString(symbol["glyph"], `${path}.glyph`),
    label: expectString(symbol["label"], `${path}.label`),
  };
}

function parseInitialState(value: unknown) {
  const state = expectRecord(value, "initial-state");

  return {
    currentRoom: expectRoomId(state["currentRoom"], "initial-state.currentRoom"),
    inventory: expectArray(state["inventory"], "initial-state.inventory").map((itemId, index) =>
      expectItemId(itemId, `initial-state.inventory[${String(index)}]`),
    ),
    roomObjects: parseInitialRoomItems(state["roomObjects"], "initial-state.roomObjects"),
    diggables: parseDiggables(state["diggables"], "initial-state.diggables"),
    turn: expectNumber(state["turn"], "initial-state.turn"),
    score: expectNumber(state["score"], "initial-state.score"),
    capacity: expectNumber(state["capacity"], "initial-state.capacity"),
    buildingGateOpen: expectBoolean(state["buildingGateOpen"], "initial-state.buildingGateOpen"),
    computerRepaired: expectBoolean(state["computerRepaired"], "initial-state.computerRepaired"),
    saunaLevel: expectNumber(state["saunaLevel"], "initial-state.saunaLevel"),
    keyLevel: expectNumber(state["keyLevel"], "initial-state.keyLevel"),
  };
}

function parseInitialRoomItems(value: unknown, path: string): Readonly<Record<RoomId, readonly ItemId[]>> {
  const roomsWithItems = expectRecord(value, path);
  return {
    "dead-end": parseItemArray(roomsWithItems["dead-end"], `${path}.dead-end`),
    "dirt-road": parseItemArray(roomsWithItems["dirt-road"], `${path}.dirt-road`),
    fork: parseItemArray(roomsWithItems["fork"], `${path}.fork`),
    "northeast-road": parseItemArray(roomsWithItems["northeast-road"], `${path}.northeast-road`),
    "building-front": parseItemArray(roomsWithItems["building-front"], `${path}.building-front`),
    "southeast-road": parseItemArray(roomsWithItems["southeast-road"], `${path}.southeast-road`),
    "bear-hangout": parseItemArray(roomsWithItems["bear-hangout"], `${path}.bear-hangout`),
    "old-building-hallway": parseItemArray(roomsWithItems["old-building-hallway"], `${path}.old-building-hallway`),
    mailroom: parseItemArray(roomsWithItems["mailroom"], `${path}.mailroom`),
    "computer-room": parseItemArray(roomsWithItems["computer-room"], `${path}.computer-room`),
    meadow: parseItemArray(roomsWithItems["meadow"], `${path}.meadow`),
    "receiving-room": parseItemArray(roomsWithItems["receiving-room"], `${path}.receiving-room`),
    "northbound-hallway": parseItemArray(roomsWithItems["northbound-hallway"], `${path}.northbound-hallway`),
    sauna: parseItemArray(roomsWithItems["sauna"], `${path}.sauna`),
    "hallway-end": parseItemArray(roomsWithItems["hallway-end"], `${path}.hallway-end`),
    "weight-room": parseItemArray(roomsWithItems["weight-room"], `${path}.weight-room`),
  };
}

function parseDiggables(value: unknown, path: string): Readonly<Record<RoomId, readonly ItemId[] | null>> {
  const diggables = expectRecord(value, path);
  const parse = (roomId: RoomId): readonly ItemId[] | null => {
    const roomValue = diggables[roomId];
    return roomValue === null ? null : parseItemArray(roomValue, `${path}.${roomId}`);
  };

  return {
    "dead-end": parse("dead-end"),
    "dirt-road": parse("dirt-road"),
    fork: parse("fork"),
    "northeast-road": parse("northeast-road"),
    "building-front": parse("building-front"),
    "southeast-road": parse("southeast-road"),
    "bear-hangout": parse("bear-hangout"),
    "old-building-hallway": parse("old-building-hallway"),
    mailroom: parse("mailroom"),
    "computer-room": parse("computer-room"),
    meadow: parse("meadow"),
    "receiving-room": parse("receiving-room"),
    "northbound-hallway": parse("northbound-hallway"),
    sauna: parse("sauna"),
    "hallway-end": parse("hallway-end"),
    "weight-room": parse("weight-room"),
  };
}

function parseItemArray(value: unknown, path: string): readonly ItemId[] {
  return expectArray(value, path).map((itemId, index) => expectItemId(itemId, `${path}[${String(index)}]`));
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
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${path} must be a non-empty string.`);
  }
  return value;
}

function expectNumber(value: unknown, path: string): number {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    throw new Error(`${path} must be a finite number.`);
  }
  return value;
}

function expectBoolean(value: unknown, path: string): boolean {
  if (typeof value !== "boolean") {
    throw new Error(`${path} must be a boolean.`);
  }
  return value;
}

function expectRoomId(value: unknown, path: string): RoomId {
  const roomId = expectString(value, path);
  if (!isRoomId(roomId)) {
    throw new Error(`${path} references unknown room "${roomId}".`);
  }
  return roomId;
}

function expectItemId(value: unknown, path: string): ItemId {
  const itemId = expectString(value, path);
  if (!isItemId(itemId)) {
    throw new Error(`${path} references unknown item "${itemId}".`);
  }
  return itemId;
}

function isRoomId(value: string): value is RoomId {
  return roomIds.has(value);
}

function isItemId(value: string): value is ItemId {
  return itemIds.has(value);
}

function isDirection(value: string): value is Direction {
  return directions.has(value);
}
