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
  | "treasure-room"
  | "dead-end"
  | "dirt-road"
  | "fork"
  | "northeast-road"
  | "building-front"
  | "southeast-road"
  | "bear-hangout"
  | "old-building-hallway"
  | "mailroom"
  | "computer-room"
  | "meadow"
  | "receiving-room"
  | "northbound-hallway"
  | "sauna"
  | "hallway-end"
  | "weight-room"
  | "maze-button-room"
  | "maze-northwest"
  | "maze-thirsty"
  | "maze-twenty"
  | "maze-daze"
  | "maze-cabbage"
  | "reception-area"
  | "health-club-front"
  | "lakefront-north"
  | "lakefront-south"
  | "hidden-area"
  | "cave-entrance"
  | "misty-room"
  | "cave-east-west-passage"
  | "cave-north-south-west-junction"
  | "north-end-cave-passage"
  | "south-end-cave-passage"
  | "bedroom"
  | "bathroom"
  | "urinal-room"
  | "northeast-cave-passage-end"
  | "cave-junction"
  | "southwest-cave-passage-end"
  | "east-end-cave-passage"
  | "west-end-cave-passage"
  | "horseshoe-boulder-room"
  | "empty-cave-room"
  | "blue-room"
  | "yellow-room"
  | "red-room"
  | "long-hallway-middle"
  | "long-hallway-three-quarter-north"
  | "north-end-long-hallway"
  | "long-hallway-three-quarter-south"
  | "south-end-long-hallway"
  | "stair-landing"
  | "staircase"
  | "top-of-staircase"
  | "northeast-crawlway"
  | "small-crawlspace"
  | "gamma-computing-center"
  | "pc-area"
  | "post-office"
  | "main-maple"
  | "main-oaktree"
  | "main-vermont"
  | "main-sycamore"
  | "first-maple"
  | "first-oaktree"
  | "first-vermont"
  | "first-sycamore"
  | "second-maple"
  | "second-oaktree"
  | "second-vermont"
  | "second-sycamore"
  | "third-maple"
  | "third-oaktree"
  | "third-vermont"
  | "third-sycamore"
  | "fourth-maple"
  | "fourth-oaktree"
  | "fourth-vermont"
  | "fourth-sycamore"
  | "fifth-maple"
  | "fifth-oaktree"
  | "fifth-vermont"
  | "fifth-sycamore"
  | "museum-entrance"
  | "museum-lobby"
  | "geological-display"
  | "marine-life-area"
  | "maintenance-room"
  | "classroom"
  | "vermont-station"
  | "museum-station"
  | "north-south-tunnel"
  | "north-end-tunnel"
  | "top-subway-stairs"
  | "bottom-subway-stairs"
  | "endgame-computer-room"
  | "endgame-hallway-one"
  | "question-room-one"
  | "endgame-hallway-two"
  | "question-room-two"
  | "endgame-hallway-three"
  | "question-room-three"
  | "endgame-treasure-room"
  | "winners-room";
export type ItemId =
  | "shovel"
  | "lamp"
  | "cpu"
  | "food"
  | "key"
  | "paper"
  | "rms"
  | "diamond"
  | "gold"
  | "weight"
  | "life-preserver"
  | "silver"
  | "license"
  | "platinum"
  | "towel"
  | "axe"
  | "emerald"
  | "floppy"
  | "coins"
  | "egg"
  | "jar"
  | "bone"
  | "nitric"
  | "glycerine"
  | "ruby"
  | "amethyst"
  | "mona"
  | "bill"
  | "boulder"
  | "trees"
  | "coconuts"
  | "bear"
  | "protoplasm"
  | "soft-ground"
  | "bins"
  | "computer"
  | "dial"
  | "ladder"
  | "button"
  | "lake"
  | "chute"
  | "painting"
  | "bed"
  | "urinal"
  | "urine"
  | "pipes"
  | "box"
  | "cable"
  | "pc"
  | "mail"
  | "bus"
  | "cliff"
  | "skeleton"
  | "fish"
  | "tanks"
  | "switch"
  | "blackboard"
  | "train"
  | "disposal"
  | "gate";
export type ItemCategory = "treasure" | "tool" | "container" | "clue" | "hazard" | "scenery";
export type RegionAtmosphere = "outdoors" | "building" | "cave" | "town" | "museum" | "endgame";
export type ExitState = "available" | "blocked";
export type ClueId =
  | "pokey-name"
  | "vax-login"
  | "mailroom-names"
  | "paper-password"
  | "cave-dream"
  | "towel-character"
  | "shovel-price"
  | "rms-author"
  | "cpu-memory"
  | "bus-company"
  | "bear-type"
  | "weight-pounds"
  | "treasure-chute"
  | "treasure-places"
  | "pc-instructions"
  | "dos-combination"
  | "bone-writing"
  | "museum-gate"
  | "classroom-rule"
  | "key-upgrade"
  | "network-protocol"
  | "ftp-identity"
  | "dug-cpu"
  | "dug-platinum"
  | "state-street"
  | "subway-street"
  | "town-corners"
  | "endgame-name";
export type ActionCategory = "movement" | "object" | "utility" | "prompt";
export type ActionTargetScope = "movement" | "room" | "inventory" | "utility";
export type GameMode = "dungeon" | "unix" | "ftp" | "dos";
export type UnixDirectory =
  | { readonly kind: "root" }
  | { readonly kind: "usr" }
  | { readonly kind: "home" }
  | { readonly kind: "rooms" }
  | { readonly kind: "room"; readonly roomId: RoomId };
export type PendingPrompt =
  | {
      readonly kind: "combination";
      readonly entered: string;
    }
  | {
      readonly kind: "unix-login";
      readonly field: "username" | "password";
      readonly username: string | null;
    }
  | {
      readonly kind: "ftp-login";
      readonly field: "username" | "password";
      readonly username: string | null;
    }
  | {
      readonly kind: "rlogin";
    }
  | {
      readonly kind: "question";
      readonly questionId: string;
    };

export interface CommandEffect {
  readonly type: "clear-messages";
}

export type ViewHighlight = "first-visit" | "score-increase" | "victory";

export interface GameState {
  readonly currentRoom: RoomId;
  readonly previousRoom: RoomId | null;
  readonly lastMovement: Direction | null;
  readonly visitedRooms: readonly RoomId[];
  readonly inventory: readonly ItemId[];
  readonly roomObjects: Readonly<Record<RoomId, readonly ItemId[]>>;
  readonly diggables: Readonly<Record<RoomId, readonly ItemId[] | null>>;
  readonly roomSnapshots: Readonly<Record<RoomId, readonly string[] | null>>;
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
  readonly pendingPrompt: PendingPrompt | null;
  readonly ethernetConnected: boolean;
  readonly mode: GameMode;
  readonly loggedIn: boolean;
  readonly unixDirectory: UnixDirectory;
  readonly uncompressed: boolean;
  readonly sentUnixCommands: readonly string[];
  readonly ftpTransferType: "ascii" | "binary";
  readonly ftpIdentity: string | null;
  readonly floppyInserted: boolean;
  readonly combinationKnown: boolean;
  readonly inBus: boolean;
  readonly mailRestricted: boolean;
  readonly holeOpen: boolean;
  readonly blackLight: boolean;
  readonly jarContents: readonly ItemId[];
  readonly endgame: boolean;
  readonly questionOrder: readonly string[];
  readonly currentQuestionId: string | null;
  readonly messageHistory: readonly string[];
  readonly discoveredClues: readonly ClueId[];
  readonly lifecycle: "playing" | "dead" | "won";
}

export interface CommandResult {
  readonly state: GameState;
  readonly messages: readonly string[];
  readonly effects: readonly CommandEffect[];
  readonly highlights?: readonly ViewHighlight[];
}

export interface InventoryEntry {
  readonly id: ItemId;
  readonly glyph: string;
  readonly name: string;
  readonly weight: number;
  readonly category: ItemCategory;
  readonly categoryLabel: string;
  readonly contents: readonly {
    readonly id: ItemId;
    readonly glyph: string;
    readonly name: string;
    readonly weight: number;
  }[];
  readonly actions: readonly ViewAction[];
}

export interface ViewAction {
  readonly label: string;
  readonly command: string;
  readonly spokenAction: string;
  readonly category: ActionCategory;
  readonly targetScope: ActionTargetScope;
  readonly targetId: RoomId | ItemId | null;
  readonly disabledReason: string | null;
}

export interface LocationTextSegment {
  readonly kind: "text";
  readonly text: string;
}

export interface LocationPreview {
  readonly explored: boolean;
  readonly roomId: RoomId | null;
  readonly name: string;
  readonly artRows: readonly string[] | null;
  readonly tooltip: string;
}

export interface LocationMovementSegment {
  readonly kind: "movement";
  readonly text: string;
  readonly action: ViewAction;
  readonly preview: LocationPreview;
}

export interface LocationItemSegment {
  readonly kind: "item";
  readonly text: string;
  readonly itemId: ItemId;
  readonly name: string;
  readonly actions: readonly ViewAction[];
  readonly category: ItemCategory;
}

export type LocationSegment = LocationTextSegment | LocationMovementSegment | LocationItemSegment;
export type LocationRow = readonly LocationSegment[];

export interface MapMarker extends LocationPreview {
  readonly roomId: RoomId;
  readonly name: string;
  readonly glyph: "@" | "#";
  readonly row: number;
  readonly column: number;
  readonly current: boolean;
}

export interface GameView {
  readonly currentRoom: {
    readonly id: RoomId;
    readonly name: string;
    readonly description: string;
  };
  readonly activeRegion: string;
  readonly atmosphere: RegionAtmosphere;
  readonly locationHint: string;
  readonly blockedExits: readonly {
    readonly label: string;
    readonly reason: string;
  }[];
  readonly locationRows: readonly string[];
  readonly locationSegments: readonly LocationRow[];
  readonly mapRows: readonly string[];
  readonly mapMarkers: readonly MapMarker[];
  readonly inventory: readonly InventoryEntry[];
  readonly actions: readonly ViewAction[];
  readonly journal: readonly {
    readonly id: ClueId;
    readonly title: string;
    readonly text: string;
  }[];
  readonly status: {
    readonly mode: "Dungeon" | "Unix" | "FTP" | "DOS";
    readonly score: number;
    readonly maximumScore: 90 | 110;
    readonly turn: number;
    readonly carriedWeight: number;
    readonly capacity: number;
    readonly dead: boolean;
    readonly won: boolean;
    readonly treasuresScored: number;
    readonly maximumTreasures: number;
  };
  readonly highlights: readonly ViewHighlight[];
  readonly victory: {
    readonly score: number;
    readonly maximumScore: 110;
    readonly treasures: readonly string[];
    readonly wizardPassword: string;
  } | null;
  readonly messages: readonly string[];
  readonly latestMessages: readonly string[];
  readonly prompt: {
    readonly kind: PendingPrompt["kind"];
    readonly title: string;
    readonly description: string;
    readonly entered: string;
    readonly progress: string;
  } | null;
}

export const recentMessageLimit = 6;
