import messages from "./data/content/messages.json" with { type: "json" };
import clues from "./data/content/clues.json" with { type: "json" };
import questions from "./data/content/questions.json" with { type: "json" };
import ftpCommands from "./data/commands/ftp.json" with { type: "json" };
import dosCommands from "./data/commands/dos.json" with { type: "json" };
import unixCommands from "./data/commands/unix.json" with { type: "json" };
import symbols from "./data/ui-symbols.json" with { type: "json" };
import uiClassification from "./data/ui-classification.json" with { type: "json" };
import initialState from "./data/world/initial-state.json" with { type: "json" };
import items from "./data/world/items.json" with { type: "json" };
import rooms from "./data/world/rooms.json" with { type: "json" };
import type { ClueId, Direction, ExitState, ItemCategory, ItemId, RegionAtmosphere, RoomId } from "./types.ts";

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
  readonly points: number;
  readonly portable: boolean;
  readonly unixFile: string | null;
  readonly aliases: readonly string[];
  readonly examination: string;
  readonly category: ItemCategory;
}

export interface SymbolDefinition {
  readonly id: string;
  readonly glyph: string;
  readonly label: string;
}

export interface ItemCategoryDefinition {
  readonly id: ItemCategory;
  readonly glyph: string;
  readonly label: string;
  readonly itemIds: readonly ItemId[];
}

export interface ExitStateDefinition {
  readonly id: ExitState;
  readonly glyph: string;
  readonly label: string;
}

export interface RegionAtmosphereDefinition {
  readonly id: RegionAtmosphere;
  readonly regions: readonly string[];
}

export interface ModeCommandDefinition {
  readonly id: string;
  readonly label: string;
  readonly aliases: readonly string[];
  readonly handlerId: string;
}

export interface QuestionDefinition {
  readonly id: string;
  readonly question: string;
  readonly answers: readonly string[];
  readonly choices: readonly string[];
}

export interface ClueDefinition {
  readonly id: ClueId;
  readonly title: string;
  readonly text: string;
  readonly triggers: readonly ClueTrigger[];
}

type ClueTrigger =
  | { readonly kind: "room"; readonly roomId: RoomId }
  | { readonly kind: "message"; readonly text: string }
  | { readonly kind: "rule"; readonly ruleId: ClueRuleId };

export type ClueRuleId =
  | "combination-known"
  | "logged-in"
  | "ftp-connected"
  | "fork-dug"
  | "horseshoe-dug"
  | "treasure-locations-visited"
  | "town-explored";

const roomIds = new Set<string>([
  "treasure-room",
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
  "maze-button-room",
  "maze-northwest",
  "maze-thirsty",
  "maze-twenty",
  "maze-daze",
  "maze-cabbage",
  "reception-area",
  "health-club-front",
  "lakefront-north",
  "lakefront-south",
  "hidden-area",
  "cave-entrance",
  "misty-room",
  "cave-east-west-passage",
  "cave-north-south-west-junction",
  "north-end-cave-passage",
  "south-end-cave-passage",
  "bedroom",
  "bathroom",
  "urinal-room",
  "northeast-cave-passage-end",
  "cave-junction",
  "southwest-cave-passage-end",
  "east-end-cave-passage",
  "west-end-cave-passage",
  "horseshoe-boulder-room",
  "empty-cave-room",
  "blue-room",
  "yellow-room",
  "red-room",
  "long-hallway-middle",
  "long-hallway-three-quarter-north",
  "north-end-long-hallway",
  "long-hallway-three-quarter-south",
  "south-end-long-hallway",
  "stair-landing",
  "staircase",
  "top-of-staircase",
  "northeast-crawlway",
  "small-crawlspace",
  "gamma-computing-center",
  "pc-area",
  "post-office",
  "main-maple",
  "main-oaktree",
  "main-vermont",
  "main-sycamore",
  "first-maple",
  "first-oaktree",
  "first-vermont",
  "first-sycamore",
  "second-maple",
  "second-oaktree",
  "second-vermont",
  "second-sycamore",
  "third-maple",
  "third-oaktree",
  "third-vermont",
  "third-sycamore",
  "fourth-maple",
  "fourth-oaktree",
  "fourth-vermont",
  "fourth-sycamore",
  "fifth-maple",
  "fifth-oaktree",
  "fifth-vermont",
  "fifth-sycamore",
  "museum-entrance",
  "museum-lobby",
  "geological-display",
  "marine-life-area",
  "maintenance-room",
  "classroom",
  "vermont-station",
  "museum-station",
  "north-south-tunnel",
  "north-end-tunnel",
  "top-subway-stairs",
  "bottom-subway-stairs",
  "endgame-computer-room",
  "endgame-hallway-one",
  "question-room-one",
  "endgame-hallway-two",
  "question-room-two",
  "endgame-hallway-three",
  "question-room-three",
  "endgame-treasure-room",
  "winners-room",
]);
const itemIds = new Set<string>([
  "shovel",
  "lamp",
  "cpu",
  "food",
  "key",
  "paper",
  "rms",
  "diamond",
  "gold",
  "weight",
  "life-preserver",
  "silver",
  "license",
  "platinum",
  "towel",
  "axe",
  "emerald",
  "floppy",
  "coins",
  "egg",
  "jar",
  "bone",
  "nitric",
  "glycerine",
  "ruby",
  "amethyst",
  "mona",
  "bill",
  "boulder",
  "trees",
  "coconuts",
  "bear",
  "protoplasm",
  "soft-ground",
  "bins",
  "computer",
  "dial",
  "ladder",
  "button",
  "lake",
  "chute",
  "painting",
  "bed",
  "urinal",
  "urine",
  "pipes",
  "box",
  "cable",
  "pc",
  "mail",
  "bus",
  "cliff",
  "skeleton",
  "fish",
  "tanks",
  "switch",
  "blackboard",
  "train",
  "disposal",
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
const clueIds = new Set<string>([
  "pokey-name",
  "vax-login",
  "mailroom-names",
  "paper-password",
  "cave-dream",
  "towel-character",
  "shovel-price",
  "rms-author",
  "cpu-memory",
  "bus-company",
  "bear-type",
  "weight-pounds",
  "treasure-chute",
  "treasure-places",
  "pc-instructions",
  "dos-combination",
  "bone-writing",
  "museum-gate",
  "classroom-rule",
  "key-upgrade",
  "network-protocol",
  "ftp-identity",
  "dug-cpu",
  "dug-platinum",
  "state-street",
  "subway-street",
  "town-corners",
  "endgame-name",
]);
const clueRuleIds = new Set<string>([
  "combination-known",
  "logged-in",
  "ftp-connected",
  "fork-dug",
  "horseshoe-dug",
  "treasure-locations-visited",
  "town-explored",
]);
const itemCategoryIds = new Set<string>(["treasure", "tool", "container", "clue", "hazard", "scenery"]);
const regionAtmosphereIds = new Set<string>(["outdoors", "building", "cave", "town", "museum", "endgame"]);
const exitStateIds = new Set<string>(["available", "blocked"]);

export const itemCategoryDefinitions = expectArray(
  uiClassification.itemCategories,
  "ui-classification.itemCategories",
).map((category, index) => parseItemCategory(category, index));
const itemCategoryByItemId = new Map(
  itemCategoryDefinitions.flatMap((category) => category.itemIds.map((itemId) => [itemId, category] as const)),
);
export const roomDefinitions = rooms.map((room, index) => parseRoom(room, index));
export const itemDefinitions = items.map((item, index) => {
  const parsed = parseItem(item, index);
  const category = itemCategoryByItemId.get(parsed.id);
  if (category === undefined) {
    throw new Error(`Item "${parsed.id}" is missing a UI category.`);
  }
  return { ...parsed, category: category.id };
});
export const symbolDefinitions = symbols.map((symbol, index) => parseSymbol(symbol, index));
export const exitStateDefinitions = expectArray(uiClassification.exitStates, "ui-classification.exitStates").map(
  (state, index) => parseExitState(state, index),
);
export const regionAtmosphereDefinitions = expectArray(
  uiClassification.regionAtmospheres,
  "ui-classification.regionAtmospheres",
).map((atmosphere, index) => parseRegionAtmosphere(atmosphere, index));
export const regionAtmosphereByRegion = new Map(
  regionAtmosphereDefinitions.flatMap((atmosphere) =>
    atmosphere.regions.map((region) => [region, atmosphere.id] as const),
  ),
);
export const gameMessages = messages;
export const questionDefinitions = questions.map((question, index) => parseQuestion(question, index));
export const clueDefinitions = clues.map((clue, index) => parseClue(clue, index));
export const unixCommandDefinitions: readonly ModeCommandDefinition[] = unixCommands.map((command, index) =>
  parseModeCommand(command, `unix-commands[${String(index)}]`),
);
export const ftpCommandDefinitions: readonly ModeCommandDefinition[] = ftpCommands.map((command, index) =>
  parseModeCommand(command, `ftp-commands[${String(index)}]`),
);
export const dosCommandDefinitions: readonly ModeCommandDefinition[] = dosCommands.map((command, index) =>
  parseModeCommand(command, `dos-commands[${String(index)}]`),
);
export const initialGameState: {
  readonly currentRoom: RoomId;
  readonly inventory: readonly ItemId[];
  readonly roomObjects: Readonly<Record<RoomId, readonly ItemId[]>>;
  readonly diggables: Readonly<Record<RoomId, readonly ItemId[] | null>>;
  readonly turn: number;
  readonly score: number;
  readonly capacity: number;
  readonly buildingGateOpen: boolean;
  readonly mazeWeightOnButton: boolean;
  readonly computerRepaired: boolean;
  readonly saunaLevel: number;
  readonly keyLevel: number;
  readonly needsUrination: boolean;
  readonly combination: number;
  readonly pendingPrompt: null;
  readonly ethernetConnected: boolean;
  readonly mode: "dungeon";
  readonly loggedIn: boolean;
  readonly unixDirectory: { readonly kind: "home" };
  readonly uncompressed: boolean;
  readonly sentUnixCommands: readonly string[];
  readonly ftpTransferType: "ascii";
  readonly ftpIdentity: null;
  readonly floppyInserted: boolean;
  readonly combinationKnown: boolean;
  readonly inBus: boolean;
  readonly mailRestricted: boolean;
  readonly holeOpen: boolean;
  readonly blackLight: boolean;
  readonly jarContents: readonly ItemId[];
  readonly endgame: boolean;
  readonly questionOrder: readonly string[];
  readonly currentQuestionId: null;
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
    unixCommandDefinitions.map((command) => command.id),
    "Unix command",
  );
  assertUnique(
    ftpCommandDefinitions.map((command) => command.id),
    "FTP command",
  );
  assertUnique(
    dosCommandDefinitions.map((command) => command.id),
    "DOS command",
  );
  assertUnique(
    questionDefinitions.map((question) => question.id),
    "endgame question",
  );
  assertUnique(
    itemCategoryDefinitions.map((category) => category.id),
    "item category",
  );
  assertUnique(
    exitStateDefinitions.map((state) => state.id),
    "exit state",
  );
  assertUnique(
    regionAtmosphereDefinitions.map((atmosphere) => atmosphere.id),
    "region atmosphere",
  );
  assertUnique(
    clueDefinitions.map((clue) => clue.id),
    "clue",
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
  assertCompleteIds(
    itemCategoryDefinitions.map((category) => category.id),
    itemCategoryIds,
    "item category",
  );
  assertCompleteIds(
    exitStateDefinitions.map((state) => state.id),
    exitStateIds,
    "exit state",
  );
  assertCompleteIds(
    regionAtmosphereDefinitions.map((atmosphere) => atmosphere.id),
    regionAtmosphereIds,
    "region atmosphere",
  );
  assertCompleteIds(
    clueDefinitions.map((clue) => clue.id),
    clueIds,
    "clue",
  );

  const itemDefinitionsById = new Map(itemDefinitions.map((item) => [item.id, item]));
  const categorizedItemIds = itemCategoryDefinitions.flatMap((category) => category.itemIds);
  assertUnique(categorizedItemIds, "item category assignment");
  assertCompleteIds(categorizedItemIds, itemIds, "categorized item");
  const themedRegions = regionAtmosphereDefinitions.flatMap((atmosphere) => atmosphere.regions);
  assertUnique(themedRegions, "region atmosphere assignment");
  const roomRegions = new Set(roomDefinitions.map((room) => room.region));
  assertCompleteIds(themedRegions, roomRegions, "themed region");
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
      const destinationRoom = roomDefinitions.find((candidate) => candidate.id === destination);
      if (destinationRoom === undefined) {
        throw new Error(`Exit from "${room.id}" references missing room "${destination}".`);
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

  assertUnique(
    itemDefinitions.flatMap((item) => (item.unixFile === null ? [] : [item.unixFile])),
    "Unix item filename",
  );
  for (const item of itemDefinitions) {
    if (item.aliases.length === 0) {
      throw new Error(`Item "${item.id}" must define at least one alias.`);
    }
    if (item.portable && (item.unixFile === null || !/^[a-z0-9-]+\.o$/.test(item.unixFile))) {
      throw new Error(`Portable item "${item.id}" must define a valid Unix filename.`);
    }
    if (!item.portable && item.unixFile !== null) {
      throw new Error(`Non-portable item "${item.id}" must not define a Unix filename.`);
    }
    if (!Number.isInteger(item.weight) || item.weight < 0) {
      throw new Error(`Item "${item.id}" has an invalid weight.`);
    }
    if (!Number.isInteger(item.maximumCopies) || item.maximumCopies <= 0) {
      throw new Error(`Item "${item.id}" has an invalid copy limit.`);
    }
    if (!Number.isInteger(item.points) || item.points < 0) {
      throw new Error(`Item "${item.id}" has invalid points.`);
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
  if (
    !Number.isInteger(initialGameState.combination) ||
    initialGameState.combination < 100 ||
    initialGameState.combination > 999
  ) {
    throw new Error("Initial combination must be an integer between 100 and 999.");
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

function parseItem(value: unknown, index: number): Omit<ItemDefinition, "category"> {
  const path = `items[${String(index)}]`;
  const item = expectRecord(value, path);

  return {
    id: expectItemId(item["id"], `${path}.id`),
    legacyId: expectNumber(item["legacyId"], `${path}.legacyId`),
    name: expectString(item["name"], `${path}.name`),
    glyph: expectString(item["glyph"], `${path}.glyph`),
    weight: expectNumber(item["weight"], `${path}.weight`),
    maximumCopies: expectNumber(item["maximumCopies"], `${path}.maximumCopies`),
    points: expectNumber(item["points"], `${path}.points`),
    portable: expectBoolean(item["portable"], `${path}.portable`),
    unixFile: item["unixFile"] === null ? null : expectString(item["unixFile"], `${path}.unixFile`),
    aliases: expectArray(item["aliases"], `${path}.aliases`).map((alias, aliasIndex) =>
      expectString(alias, `${path}.aliases[${String(aliasIndex)}]`),
    ),
    examination: expectString(item["examination"], `${path}.examination`),
  };
}

function parseItemCategory(value: unknown, index: number): ItemCategoryDefinition {
  const path = `ui-classification.itemCategories[${String(index)}]`;
  const category = expectRecord(value, path);
  const id = expectString(category["id"], `${path}.id`);
  if (!itemCategoryIds.has(id)) {
    throw new Error(`${path}.id references an unknown item category.`);
  }
  return {
    id: id as ItemCategory,
    glyph: expectString(category["glyph"], `${path}.glyph`),
    label: expectString(category["label"], `${path}.label`),
    itemIds: expectArray(category["itemIds"], `${path}.itemIds`).map((itemId, itemIndex) =>
      expectItemId(itemId, `${path}.itemIds[${String(itemIndex)}]`),
    ),
  };
}

function parseExitState(value: unknown, index: number): ExitStateDefinition {
  const path = `ui-classification.exitStates[${String(index)}]`;
  const state = expectRecord(value, path);
  const id = expectString(state["id"], `${path}.id`);
  if (!exitStateIds.has(id)) {
    throw new Error(`${path}.id references an unknown exit state.`);
  }
  return {
    id: id as ExitState,
    glyph: expectString(state["glyph"], `${path}.glyph`),
    label: expectString(state["label"], `${path}.label`),
  };
}

function parseRegionAtmosphere(value: unknown, index: number): RegionAtmosphereDefinition {
  const path = `ui-classification.regionAtmospheres[${String(index)}]`;
  const atmosphere = expectRecord(value, path);
  const id = expectString(atmosphere["id"], `${path}.id`);
  if (!regionAtmosphereIds.has(id)) {
    throw new Error(`${path}.id references an unknown region atmosphere.`);
  }
  return {
    id: id as RegionAtmosphere,
    regions: expectArray(atmosphere["regions"], `${path}.regions`).map((region, regionIndex) =>
      expectString(region, `${path}.regions[${String(regionIndex)}]`),
    ),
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

function parseModeCommand(value: unknown, path: string): ModeCommandDefinition {
  const command = expectRecord(value, path);
  return {
    id: expectString(command["id"], `${path}.id`),
    label: expectString(command["label"], `${path}.label`),
    aliases: expectArray(command["aliases"], `${path}.aliases`).map((alias, index) =>
      expectString(alias, `${path}.aliases[${String(index)}]`),
    ),
    handlerId: expectString(command["handlerId"], `${path}.handlerId`),
  };
}

function parseQuestion(value: unknown, index: number): QuestionDefinition {
  const path = `questions[${String(index)}]`;
  const question = expectRecord(value, path);
  const answers = expectArray(question["answers"], `${path}.answers`).map((answer, answerIndex) =>
    expectString(answer, `${path}.answers[${String(answerIndex)}]`),
  );
  const choices = expectArray(question["choices"], `${path}.choices`).map((choice, choiceIndex) =>
    expectString(choice, `${path}.choices[${String(choiceIndex)}]`),
  );
  if (answers.length === 0 || choices.length === 0 || !choices.some((choice) => answers.includes(choice))) {
    throw new Error(`${path} must contain a valid correct choice.`);
  }
  return {
    id: expectString(question["id"], `${path}.id`),
    question: expectString(question["question"], `${path}.question`),
    answers,
    choices,
  };
}

function parseClue(value: unknown, index: number): ClueDefinition {
  const path = `clues[${String(index)}]`;
  const clue = expectRecord(value, path);
  const id = expectString(clue["id"], `${path}.id`);
  if (!clueIds.has(id)) {
    throw new Error(`${path}.id references an unknown clue.`);
  }
  const triggers = expectArray(clue["triggers"], `${path}.triggers`);
  if (triggers.length === 0) {
    throw new Error(`${path}.triggers must not be empty.`);
  }
  return {
    id: id as ClueId,
    title: expectString(clue["title"], `${path}.title`),
    text: expectString(clue["text"], `${path}.text`),
    triggers: triggers.map((value, triggerIndex) =>
      parseClueTrigger(value, `${path}.triggers[${String(triggerIndex)}]`),
    ),
  };
}

function parseClueTrigger(value: unknown, path: string): ClueTrigger {
  const trigger = expectRecord(value, path);
  const kind = expectString(trigger["kind"], `${path}.kind`);
  const id = expectString(trigger["id"], `${path}.id`);
  if (kind === "room") {
    return { kind: "room", roomId: expectRoomId(id, `${path}.id`) };
  }
  if (kind === "item") {
    const itemId = expectItemId(id, `${path}.id`);
    const item = itemDefinitions.find((candidate) => candidate.id === itemId);
    if (item === undefined) {
      throw new Error(`${path}.id references a missing item.`);
    }
    return { kind: "message", text: item.examination };
  }
  if (kind === "message") {
    const message = (messages as Record<string, unknown>)[id];
    const text = expectString(message, `${path}.id`);
    return { kind: "message", text };
  }
  if (kind === "rule") {
    if (!clueRuleIds.has(id)) {
      throw new Error(`${path}.id references an unknown clue rule.`);
    }
    return { kind: "rule", ruleId: id as ClueRuleId };
  }
  throw new Error(`${path}.kind must be "room", "item", "message", or "rule".`);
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
    mazeWeightOnButton: expectBoolean(state["mazeWeightOnButton"], "initial-state.mazeWeightOnButton"),
    computerRepaired: expectBoolean(state["computerRepaired"], "initial-state.computerRepaired"),
    saunaLevel: expectNumber(state["saunaLevel"], "initial-state.saunaLevel"),
    keyLevel: expectNumber(state["keyLevel"], "initial-state.keyLevel"),
    needsUrination: expectBoolean(state["needsUrination"], "initial-state.needsUrination"),
    combination: expectNumber(state["combination"], "initial-state.combination"),
    pendingPrompt: null,
    ethernetConnected: expectBoolean(state["ethernetConnected"], "initial-state.ethernetConnected"),
    mode: "dungeon" as const,
    loggedIn: false,
    unixDirectory: { kind: "home" as const },
    uncompressed: false,
    sentUnixCommands: [],
    ftpTransferType: "ascii" as const,
    ftpIdentity: null,
    floppyInserted: false,
    combinationKnown: false,
    inBus: false,
    mailRestricted: false,
    holeOpen: false,
    blackLight: false,
    jarContents: [],
    endgame: false,
    questionOrder: questionDefinitions
      .filter((question) => question.id !== "fallback-question")
      .map((question) => question.id),
    currentQuestionId: null,
  };
}

function parseInitialRoomItems(value: unknown, path: string): Readonly<Record<RoomId, readonly ItemId[]>> {
  const roomsWithItems = expectRecord(value, path);
  const parsed: Partial<Record<RoomId, readonly ItemId[]>> = {};
  for (const roomId of roomIds) {
    const typedRoomId = roomId as RoomId;
    parsed[typedRoomId] = parseItemArray(roomsWithItems[roomId], `${path}.${roomId}`);
  }
  return parsed as Readonly<Record<RoomId, readonly ItemId[]>>;
}

function parseDiggables(value: unknown, path: string): Readonly<Record<RoomId, readonly ItemId[] | null>> {
  const diggables = expectRecord(value, path);
  const parsed: Partial<Record<RoomId, readonly ItemId[] | null>> = {};
  for (const roomId of roomIds) {
    const roomValue = diggables[roomId];
    parsed[roomId as RoomId] = roomValue === null ? null : parseItemArray(roomValue, `${path}.${roomId}`);
  }
  return parsed as Readonly<Record<RoomId, readonly ItemId[] | null>>;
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
