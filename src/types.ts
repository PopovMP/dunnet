export type Direction =
  | "north"
  | "south"
  | "east"
  | "west"
  | "northeast"
  | "southeast"
  | "northwest"
  | "southwest"
  | "up"
  | "down"
  | "in"
  | "out";
export type RoomId =
  "dead-end" | "dirt-road" | "fork" | "northeast-road" | "building-front" | "southeast-road" | "bear-hangout";
export type ItemId =
  "shovel" | "lamp" | "cpu" | "food" | "key" | "boulder" | "trees" | "coconuts" | "bear" | "soft-ground" | "gate";
export type ActionCategory = "movement" | "object" | "utility";

export interface CommandEffect {
  readonly type: "clear-messages";
}

export interface GameState {
  readonly currentRoom: RoomId;
  readonly previousRoom: RoomId | null;
  readonly lastMovement: Direction | null;
  readonly visitedRooms: readonly RoomId[];
  readonly inventory: readonly ItemId[];
  readonly roomObjects: Readonly<Record<RoomId, readonly ItemId[]>>;
  readonly diggables: Readonly<Record<RoomId, readonly ItemId[] | null>>;
  readonly turn: number;
  readonly score: number;
  readonly capacity: number;
  readonly buildingGateOpen: boolean;
  readonly lifecycle: "playing" | "dead";
}

export interface CommandResult {
  readonly state: GameState;
  readonly messages: readonly string[];
  readonly effects: readonly CommandEffect[];
}

export interface LegendEntry {
  readonly glyph: string;
  readonly label: string;
}

export interface InventoryEntry {
  readonly id: ItemId;
  readonly glyph: string;
  readonly name: string;
  readonly weight: number;
}

export interface ViewAction {
  readonly label: string;
  readonly command: string;
  readonly spokenAction: string;
  readonly category: ActionCategory;
  readonly targetId: RoomId | ItemId | null;
  readonly disabledReason: string | null;
}

export interface LocationTextSegment {
  readonly kind: "text";
  readonly text: string;
}

export interface LocationMovementSegment {
  readonly kind: "movement";
  readonly text: string;
  readonly action: ViewAction;
}

export interface LocationItemSegment {
  readonly kind: "item";
  readonly text: string;
  readonly itemId: ItemId;
  readonly name: string;
  readonly actions: readonly ViewAction[];
}

export type LocationSegment = LocationTextSegment | LocationMovementSegment | LocationItemSegment;
export type LocationRow = readonly LocationSegment[];

export interface GameView {
  readonly currentRoom: {
    readonly id: RoomId;
    readonly name: string;
    readonly description: string;
  };
  readonly activeRegion: string;
  readonly locationRows: readonly string[];
  readonly locationSegments: readonly LocationRow[];
  readonly mapRows: readonly string[];
  readonly legend: readonly LegendEntry[];
  readonly inventory: readonly InventoryEntry[];
  readonly actions: readonly ViewAction[];
  readonly status: {
    readonly mode: "Dungeon";
    readonly score: number;
    readonly maximumScore: 90;
    readonly turn: number;
    readonly carriedWeight: number;
    readonly capacity: number;
    readonly dead: boolean;
  };
  readonly messages: readonly string[];
  readonly prompt: null;
}
