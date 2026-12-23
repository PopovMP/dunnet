import {
  gameMessages,
  initialGameState,
  itemsByAlias,
  itemsById,
  roomDefinitions,
  roomsById,
  symbolDefinitions,
} from "./data.ts";
import type {
  CommandResult,
  Direction,
  GameState,
  GameView,
  ItemId,
  LocationItemSegment,
  LocationPreview,
  LocationRow,
  LocationSegment,
  MapMarker,
  RoomId,
  ViewAction,
} from "./types.ts";

export type {
  CommandEffect,
  CommandResult,
  GameState,
  GameView,
  ItemId,
  LocationItemSegment,
  LocationMovementSegment,
  LocationPreview,
  LocationRow,
  LocationSegment,
  LocationTextSegment,
  MapMarker,
  RoomId,
  ViewAction,
} from "./types.ts";

const directions = [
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
] as const;

const directionAliases: Readonly<Record<string, Direction>> = {
  n: "north",
  north: "north",
  s: "south",
  south: "south",
  e: "east",
  east: "east",
  w: "west",
  west: "west",
  ne: "northeast",
  northeast: "northeast",
  se: "southeast",
  southeast: "southeast",
  nw: "northwest",
  northwest: "northwest",
  sw: "southwest",
  southwest: "southwest",
  u: "up",
  up: "up",
  d: "down",
  down: "down",
  in: "in",
  enter: "in",
  out: "out",
  exit: "out",
};

const fogPreviewArtRows = [
  "       +----------------------------------------+",
  "       |  ~   ~   ~   ~   ~   ~   ~   ~   ~   ~ |",
  "       |        ?   Fog hides this location   ? |",
  "       |  ~   ~   ~   ~   ~   ~   ~   ~   ~   ~ |",
  "       +----------------------------------------+",
] as const;

const directionLabels: Readonly<Record<Direction, string>> = {
  north: "North",
  south: "South",
  east: "East",
  west: "West",
  northeast: "Northeast",
  southeast: "Southeast",
  northwest: "Northwest",
  southwest: "Southwest",
  up: "Up",
  down: "Down",
  in: "In",
  out: "Out",
};

export function createGameState(): GameState {
  return {
    currentRoom: initialGameState.currentRoom,
    previousRoom: null,
    lastMovement: null,
    visitedRooms: [initialGameState.currentRoom],
    inventory: [...initialGameState.inventory],
    roomObjects: cloneRoomObjects(initialGameState.roomObjects),
    diggables: cloneDiggables(initialGameState.diggables),
    roomSnapshots: createEmptyRoomSnapshots(),
    turn: initialGameState.turn,
    score: initialGameState.score,
    capacity: initialGameState.capacity,
    buildingGateOpen: initialGameState.buildingGateOpen,
    lifecycle: "playing",
  };
}

export function dispatchCommand(state: GameState, input: string): CommandResult {
  const command = normalizeCommand(input);
  if (command.length === 0) {
    return result(state);
  }

  if (command === "restart" && state.lifecycle === "dead") {
    return result(createGameState(), [gameMessages.restart]);
  }

  if (state.lifecycle === "dead") {
    return result(state, [gameMessages.dead]);
  }

  const nextState: GameState = {
    ...state,
    turn: state.turn + 1,
  };

  if (command === "clear") {
    return {
      state: nextState,
      messages: [],
      effects: [{ type: "clear-messages" }],
    };
  }
  if (command === "help" || command === "?") {
    return result(nextState, gameMessages.help);
  }
  if (command === "look" || command === "l") {
    return result(nextState, [describeRoom(nextState)]);
  }
  if (command === "inventory" || command === "i") {
    return result(nextState, [describeInventory(nextState)]);
  }
  if (command === "score") {
    return result(nextState, [`Your score is ${String(nextState.score)} out of a possible 90 points.`]);
  }
  if (command === "dig") {
    return dig(nextState);
  }
  if (command === "save") {
    return result(nextState, [gameMessages.saveUnavailable]);
  }
  if (command === "restore") {
    return result(nextState, [gameMessages.restoreUnavailable]);
  }
  if (command in directionAliases) {
    return move(nextState, resolveDirection(command));
  }

  const [verb = "", ...argumentWords] = command.split(" ");
  const target = resolveTarget(argumentWords);

  if (verb === "go" || verb === "walk" || verb === "move") {
    const resolvedDirection = directionAliases[target];
    return resolvedDirection === undefined
      ? result(nextState, [gameMessages.unknownDirection])
      : move(nextState, resolvedDirection);
  }
  if (verb === "examine" || verb === "describe" || verb === "read" || verb === "x") {
    return examine(nextState, target);
  }
  if (verb === "look" && argumentWords[0] === "at") {
    return examine(nextState, resolveTarget(argumentWords.slice(1)));
  }
  if (verb === "take" || verb === "get") {
    return take(nextState, target);
  }
  if (verb === "drop" || verb === "throw") {
    return drop(nextState, target);
  }
  if (verb === "shake" || verb === "wave") {
    return shake(nextState, target);
  }
  if (verb === "feed") {
    return feed(nextState, target);
  }

  return result(nextState, [gameMessages.unknownCommand]);
}

export function runCommand(state: GameState, input: string): CommandResult {
  return dispatchCommand(state, input);
}

export function describeRoom(state: GameState): string {
  return getRoom(state.currentRoom).description;
}

export function createGameView(result: CommandResult): GameView;
export function createGameView(state: GameState, messages?: readonly string[]): GameView;
export function createGameView(stateOrResult: GameState | CommandResult, messages: readonly string[] = []): GameView {
  const isResult = "state" in stateOrResult;
  const state = isResult ? stateOrResult.state : stateOrResult;
  const viewMessages = isResult ? stateOrResult.messages : messages;
  const room = getRoom(state.currentRoom);
  const carriedWeight = state.inventory.reduce((total, itemId) => total + getItem(itemId).weight, 0);
  const actions = createActions(state);
  const locationSegments = createLocationSegments(state, actions);
  const locationRows = locationSegments.map((row) => row.map((segment) => segment.text).join(""));
  const minimap = createMinimap(state, locationRows);

  return {
    currentRoom: {
      id: room.id,
      name: room.name,
      description: room.description,
    },
    activeRegion: room.region,
    locationRows,
    locationSegments,
    mapRows: minimap.rows,
    mapMarkers: minimap.markers,
    legend: symbolDefinitions.map(({ glyph, label }) => ({ glyph, label })),
    inventory: state.inventory.map((itemId) => {
      const item = getItem(itemId);
      return {
        id: item.id,
        glyph: item.glyph,
        name: item.name,
        weight: item.weight,
        actions: actions.filter((action) => action.category === "object" && action.targetId === item.id),
      };
    }),
    actions,
    status: {
      mode: "Dungeon",
      score: state.score,
      maximumScore: 90,
      turn: state.turn,
      carriedWeight,
      capacity: state.capacity,
      dead: state.lifecycle === "dead",
    },
    messages: [...viewMessages],
    prompt: null,
  };
}

function move(state: GameState, direction: Direction): CommandResult {
  const room = getRoom(state.currentRoom);
  const nextRoom = room.exits[direction];
  if (nextRoom !== undefined) {
    return enterRoom(state, nextRoom, direction);
  }

  if (!room.conditionalExits.includes(direction)) {
    return result(state, [gameMessages.cannotGo]);
  }
  if (room.id === "building-front") {
    if (!state.inventory.includes("key")) {
      return result(state, [gameMessages.gateLocked]);
    }
    if (state.buildingGateOpen) {
      return result(state, [gameMessages.scopeBoundary]);
    }
    return result(
      {
        ...state,
        buildingGateOpen: true,
      },
      [gameMessages.gateOpened],
    );
  }
  if (room.id === "bear-hangout") {
    return roomHasObject(state, "bear")
      ? result(
          {
            ...state,
            lifecycle: "dead",
          },
          [gameMessages.deathByBear],
        )
      : result(state, [gameMessages.cannotGo]);
  }

  return result(state, [gameMessages.cannotGo]);
}

function enterRoom(state: GameState, roomId: RoomId, direction: Direction): CommandResult {
  const visitedRooms = state.visitedRooms.includes(roomId) ? state.visitedRooms : [...state.visitedRooms, roomId];
  const nextState: GameState = {
    ...state,
    currentRoom: roomId,
    previousRoom: state.currentRoom,
    lastMovement: direction,
    visitedRooms,
    roomSnapshots: {
      ...state.roomSnapshots,
      [state.currentRoom]: createLocationLines(state),
    },
  };
  return result(nextState, [getRoom(roomId).name, describeRoom(nextState)]);
}

function createLocationLines(state: GameState): readonly string[] {
  return createLocationSegments(state, createActions(state)).map((row) => row.map((segment) => segment.text).join(""));
}

function take(state: GameState, target: string): CommandResult {
  if (target.length === 0) {
    return result(state, [gameMessages.mustSupplyObject]);
  }

  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  const room = getRoom(state.currentRoom);
  const itemIsHere = state.roomObjects[state.currentRoom].includes(item.id) || room.scenery.includes(item.id);
  if (!itemIsHere) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (!item.portable) {
    return result(state, [gameMessages.cannotTake]);
  }

  if (carriedWeight(state) + item.weight > state.capacity) {
    return result(state, [gameMessages.loadTooHeavy]);
  }

  return result(
    {
      ...state,
      inventory: [...state.inventory, item.id],
      roomObjects: withRoomObjects(
        state.roomObjects,
        state.currentRoom,
        state.roomObjects[state.currentRoom].filter((itemId) => itemId !== item.id),
      ),
    },
    [gameMessages.taken],
  );
}

function drop(state: GameState, target: string): CommandResult {
  if (target.length === 0) {
    return result(state, [gameMessages.mustSupplyObject]);
  }

  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!state.inventory.includes(item.id)) {
    return result(state, [gameMessages.notCarrying]);
  }

  return dropCarriedItem(state, item.id);
}

function dropCarriedItem(state: GameState, itemId: ItemId): CommandResult {
  const withoutItem = state.inventory.filter((inventoryId) => inventoryId !== itemId);
  const roomObjects = [...state.roomObjects[state.currentRoom], itemId];
  if (itemId === "food" && state.currentRoom === "bear-hangout" && roomObjects.includes("bear")) {
    return result(
      {
        ...state,
        inventory: withoutItem,
        roomObjects: withRoomObjects(
          state.roomObjects,
          "bear-hangout",
          roomObjects.filter((roomItemId) => roomItemId !== "bear" && roomItemId !== "food").concat("key"),
        ),
      },
      [gameMessages.bearTakesFood],
    );
  }

  return result(
    {
      ...state,
      inventory: withoutItem,
      roomObjects: withRoomObjects(state.roomObjects, state.currentRoom, roomObjects),
    },
    [gameMessages.dropped],
  );
}

function shake(state: GameState, target: string): CommandResult {
  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (state.inventory.includes(item.id)) {
    return result(state, [gameMessages.shakeNoEffect]);
  }
  if (!visibleItems(state).includes(item.id)) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (item.id === "trees") {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      [gameMessages.deathByCoconut],
    );
  }
  if (item.id === "bear") {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      [gameMessages.deathByBear],
    );
  }
  return result(state, [gameMessages.cannotShake]);
}

function feed(state: GameState, target: string): CommandResult {
  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!visibleItems(state).includes(item.id)) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (item.id !== "bear") {
    return result(state, [gameMessages.cannotFeed]);
  }
  if (!state.inventory.includes("food")) {
    return result(state, [gameMessages.nothingForBear]);
  }

  return dropCarriedItem(state, "food");
}

function dig(state: GameState): CommandResult {
  if (!state.inventory.includes("shovel")) {
    return result(state, [gameMessages.noShovel]);
  }

  const contents = state.diggables[state.currentRoom];
  if (contents === null) {
    return result(state, [gameMessages.nothingToDig]);
  }

  return result(
    {
      ...state,
      roomObjects: withRoomObjects(state.roomObjects, state.currentRoom, [
        ...state.roomObjects[state.currentRoom],
        ...contents,
      ]),
      diggables: {
        ...state.diggables,
        [state.currentRoom]: null,
      },
    },
    [gameMessages.digSuccess],
  );
}

function examine(state: GameState, target: string): CommandResult {
  if (target.length === 0) {
    return result(state, [describeRoom(state)]);
  }

  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (item.id === "gate" && state.buildingGateOpen) {
    return result(state, [gameMessages.gateOpenDescription]);
  }
  return visibleItems(state).includes(item.id)
    ? result(state, [item.examination])
    : result(state, [gameMessages.nothingHere]);
}

function createActions(state: GameState): readonly ViewAction[] {
  if (state.lifecycle === "dead") {
    return [utilityAction("Restart", "restart")];
  }

  const room = getRoom(state.currentRoom);
  const movementActions = directions.flatMap((direction): ViewAction[] => {
    const destination = room.exits[direction];
    if (destination !== undefined) {
      return [movementAction(direction, destination)];
    }
    if (!room.conditionalExits.includes(direction)) {
      return [];
    }
    return [conditionalAction(state, direction)];
  });
  const visibleRoomItems = [...room.scenery, ...state.roomObjects[state.currentRoom]];
  const roomActions = visibleRoomItems.flatMap((itemId): ViewAction[] => {
    const item = getItem(itemId);
    const actions: ViewAction[] = [];
    if (item.portable) {
      const disabledReason =
        carriedWeight(state) + item.weight > state.capacity ? "Your load would be too heavy" : null;
      actions.push(
        objectAction(`Take ${item.name.toLowerCase()}`, `take ${primaryAlias(item.id)}`, item.id, disabledReason),
      );
    }
    if (item.id === "bear") {
      actions.push(
        objectAction("Feed bear", "feed bear", item.id, state.inventory.includes("food") ? null : "Requires food"),
      );
    }
    actions.push(objectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id));
    if (item.id === "trees" || item.id === "bear") {
      actions.push(
        objectAction(`Shake ${item.name.toLowerCase()} (dangerous)`, `shake ${primaryAlias(item.id)}`, item.id),
      );
    }
    return actions;
  });
  const inventoryActions = state.inventory.flatMap((itemId): ViewAction[] => {
    const item = getItem(itemId);
    return [
      objectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id),
      objectAction(`Drop ${item.name.toLowerCase()}`, `drop ${primaryAlias(item.id)}`, item.id),
    ];
  });
  const utilityActions: ViewAction[] = [];
  if (state.diggables[state.currentRoom] !== null) {
    utilityActions.push(utilityAction("Dig", "dig", state.inventory.includes("shovel") ? null : "Requires shovel"));
  }
  utilityActions.push(utilityAction("Score", "score"), utilityAction("Help", "help"));

  return [...movementActions, ...roomActions, ...inventoryActions, ...utilityActions];
}

function movementAction(direction: Direction, destination: RoomId): ViewAction {
  return {
    label: directionLabels[direction],
    command: direction,
    spokenAction: `You head ${direction}.`,
    category: "movement",
    targetId: destination,
    disabledReason: null,
  };
}

function conditionalAction(state: GameState, direction: Direction): ViewAction {
  if (state.currentRoom === "building-front") {
    return {
      label: state.buildingGateOpen
        ? `${directionLabels[direction]} (beyond gate)`
        : `Unlock gate (${directionLabels[direction].toLowerCase()})`,
      command: direction,
      spokenAction: state.buildingGateOpen
        ? direction === "in"
          ? "You head inside the old building."
          : `You head ${direction} toward the old building.`
        : direction === "in"
          ? "You try the key in the gate ahead."
          : `You try the key in the gate to the ${direction}.`,
      category: "movement",
      targetId: state.currentRoom,
      disabledReason: state.buildingGateOpen
        ? "Beyond the implemented rooms"
        : state.inventory.includes("key")
          ? null
          : "Requires brass key",
    };
  }

  if (state.currentRoom === "bear-hangout") {
    const bearPresent = roomHasObject(state, "bear");
    return {
      label: bearPresent ? `${directionLabels[direction]} (dangerous)` : directionLabels[direction],
      command: direction,
      spokenAction: bearPresent ? `You head ${direction}. This is dangerous.` : `You head ${direction}.`,
      category: "movement",
      targetId: null,
      disabledReason: bearPresent ? null : gameMessages.cannotGo,
    };
  }

  return movementAction(direction, state.currentRoom);
}

function objectAction(
  label: string,
  command: string,
  targetId: ItemId,
  disabledReason: string | null = null,
): ViewAction {
  const verb = label.split(" ", 1)[0]?.toLowerCase() ?? "inspect";
  const itemName = getItem(targetId).name.toLowerCase();
  const dangerWarning = label.includes("(dangerous)") ? " This is dangerous." : "";

  return {
    label,
    command,
    spokenAction: `You ${verb} the ${itemName}.${dangerWarning}`,
    category: "object",
    targetId,
    disabledReason,
  };
}

function utilityAction(label: string, command: string, disabledReason: string | null = null): ViewAction {
  const spokenActions: Readonly<Record<string, string>> = {
    Restart: "You begin the adventure again.",
    Look: "You look carefully around.",
    Inventory: "You check your inventory.",
    Dig: "You dig into the ground.",
    Score: "You check your score.",
    Help: "You ask for guidance.",
    Clear: "You clear the message panel.",
    Save: "You try to save the game.",
    Restore: "You try to restore the game.",
  };

  return {
    label,
    command,
    spokenAction: spokenActions[label] ?? `You choose ${label.toLowerCase()}.`,
    category: "utility",
    targetId: null,
    disabledReason,
  };
}

function createLocationSegments(state: GameState, actions: readonly ViewAction[]): readonly LocationRow[] {
  const room = getRoom(state.currentRoom);
  const roomDirections = new Set<Direction>([...(Object.keys(room.exits) as Direction[]), ...room.conditionalExits]);
  const movementActions = new Map<Direction, ViewAction>();
  const movementPreviews = new Map<Direction, LocationPreview>();
  for (const direction of roomDirections) {
    const action = actions.find((candidate) => candidate.category === "movement" && candidate.command === direction);
    if (action !== undefined) {
      movementActions.set(direction, action);
    }
    const destination = room.exits[direction];
    movementPreviews.set(
      direction,
      destination !== undefined && state.visitedRooms.includes(destination)
        ? createExploredPreview(destination, state.roomSnapshots[destination])
        : createFogPreview(),
    );
  }

  const roomItems = [...room.scenery, ...state.roomObjects[state.currentRoom]].map((itemId) => {
    const item = getItem(itemId);
    const itemActions = actions.filter((action) => action.category === "object" && action.targetId === item.id);
    return {
      item,
      itemActions,
      display: `${item.glyph} ${item.name}`,
    };
  });
  const boxWidth = Math.max(42, ...roomItems.map(({ display }) => display.length + 6), room.name.length + 8);
  const innerWidth = boxWidth - 4;
  const border = `+${"-".repeat(boxWidth - 2)}+`;
  const contentRows: readonly { readonly segments: readonly LocationSegment[]; readonly textLength: number }[] = [
    {
      segments: [textSegment(`@ ${room.name.toUpperCase()}`)],
      textLength: room.name.length + 2,
    },
    { segments: [textSegment("")], textLength: 0 },
    ...roomItems.map(({ item, itemActions, display }) => ({
      segments:
        itemActions.length > 0 ? [itemSegment(display, item.id, item.name, itemActions)] : [textSegment(display)],
      textLength: display.length,
    })),
  ];
  const boxRows: LocationRow[] = [
    [textSegment(border)],
    ...contentRows.map(({ segments, textLength }): LocationRow => [
      textSegment("| "),
      ...segments,
      textSegment(`${" ".repeat(Math.max(0, innerWidth - textLength))} |`),
    ]),
    [textSegment(border)],
  ];

  const sideRoadWidth = 7;
  const rows: LocationRow[] = [];
  rows.push(...createCompassRows("top", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth));
  boxRows.forEach((line, index) => {
    const isRoadRow = index === 1;
    const row: LocationSegment[] = [];
    row.push(
      isRoadRow && roomDirections.has("west")
        ? directionalSegment("W .... ", "west", movementActions, movementPreviews)
        : textSegment(" ".repeat(sideRoadWidth)),
    );
    row.push(...line);
    row.push(
      isRoadRow && roomDirections.has("east")
        ? directionalSegment(" .... E", "east", movementActions, movementPreviews)
        : textSegment(" ".repeat(sideRoadWidth)),
    );
    rows.push(row);
  });
  rows.push(...createCompassRows("bottom", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth));

  const specialDirections = (["up", "down", "in", "out"] as const).filter((direction) => roomDirections.has(direction));
  if (specialDirections.length > 0) {
    const row: LocationSegment[] = [];
    specialDirections.forEach((direction, index) => {
      if (index > 0) {
        row.push(textSegment(" / "));
      }
      row.push(directionalSegment(direction.toUpperCase(), direction, movementActions, movementPreviews));
    });
    rows.push(row);
  }

  return rows.map((row) => trimTrailingSpaces(row));
}

function createCompassRows(
  side: "top" | "bottom",
  roomDirections: ReadonlySet<Direction>,
  movementActions: ReadonlyMap<Direction, ViewAction>,
  movementPreviews: ReadonlyMap<Direction, LocationPreview>,
  sideWidth: number,
  boxWidth: number,
): readonly LocationRow[] {
  const definitions =
    side === "top"
      ? ([
          ["northwest", "NW", "\\"],
          ["north", "N", "|"],
          ["northeast", "NE", "/"],
        ] as const)
      : ([
          ["southwest", "SW", "/"],
          ["south", "S", "|"],
          ["southeast", "SE", "\\"],
        ] as const);
  const available = definitions.filter(([direction]) => roomDirections.has(direction));
  if (available.length === 0) {
    return [];
  }

  const width = sideWidth * 2 + boxWidth;
  const positions = [sideWidth + 2, sideWidth + Math.floor(boxWidth / 2), sideWidth + boxWidth - 3];
  const labels = " ".repeat(width).split("");
  const roads = " ".repeat(width).split("");
  const labelRanges: { readonly start: number; readonly end: number; readonly direction: Direction }[] = [];

  definitions.forEach(([direction, label, road], index) => {
    if (!roomDirections.has(direction)) {
      return;
    }
    const position = positions[index];
    if (position === undefined) {
      return;
    }
    for (let offset = 0; offset < label.length; offset += 1) {
      const character = label.charAt(offset);
      if (position + offset < labels.length) {
        labels[position + offset] = character;
      }
    }
    roads[position] = road;
    labelRanges.push({ start: position, end: position + label.length, direction });
  });

  const labelRow = segmentTextWithActions(labels.join(""), labelRanges, movementActions, movementPreviews);
  const roadRow: LocationRow = [textSegment(roads.join(""))];
  return side === "top" ? [labelRow, roadRow] : [roadRow, labelRow];
}

function segmentTextWithActions(
  text: string,
  ranges: readonly { readonly start: number; readonly end: number; readonly direction: Direction }[],
  movementActions: ReadonlyMap<Direction, ViewAction>,
  movementPreviews: ReadonlyMap<Direction, LocationPreview>,
): LocationRow {
  const row: LocationSegment[] = [];
  let cursor = 0;
  for (const range of [...ranges].sort((left, right) => left.start - right.start)) {
    if (range.start > cursor) {
      row.push(textSegment(text.slice(cursor, range.start)));
    }
    const token = text.slice(range.start, range.end);
    row.push(directionalSegment(token, range.direction, movementActions, movementPreviews));
    cursor = range.end;
  }
  if (cursor < text.length) {
    row.push(textSegment(text.slice(cursor)));
  }
  return row;
}

function directionalSegment(
  text: string,
  direction: Direction,
  movementActions: ReadonlyMap<Direction, ViewAction>,
  movementPreviews: ReadonlyMap<Direction, LocationPreview>,
): LocationSegment {
  const action = movementActions.get(direction);
  const preview = movementPreviews.get(direction);
  return action === undefined || preview === undefined
    ? textSegment(text)
    : { kind: "movement", text, action, preview };
}

function textSegment(text: string): LocationSegment {
  return { kind: "text", text };
}

function itemSegment(text: string, itemId: ItemId, name: string, actions: readonly ViewAction[]): LocationItemSegment {
  return { kind: "item", text, itemId, name, actions };
}

function trimTrailingSpaces(row: LocationRow): LocationRow {
  const trimmed = [...row];
  while (trimmed.length > 0) {
    const last = trimmed[trimmed.length - 1];
    if (last?.kind !== "text") {
      break;
    }
    const text = last.text.replace(/ +$/, "");
    if (text.length === 0) {
      trimmed.pop();
      continue;
    }
    if (text !== last.text) {
      trimmed[trimmed.length - 1] = { kind: "text", text };
    }
    break;
  }
  return trimmed;
}

interface MinimapProjection {
  readonly rows: readonly string[];
  readonly markers: readonly MapMarker[];
}

function createMinimap(state: GameState, currentLocationRows: readonly string[]): MinimapProjection {
  const xSpacing = 4;
  const ySpacing = 2;
  const discoveredRooms = roomDefinitions.filter((room) => state.visitedRooms.includes(room.id));
  const minX = Math.min(...discoveredRooms.map((room) => room.layout.x));
  const minY = Math.min(...discoveredRooms.map((room) => room.layout.y));
  const maxX = Math.max(...discoveredRooms.map((room) => room.layout.x));
  const maxY = Math.max(...discoveredRooms.map((room) => room.layout.y));
  const width = (maxX - minX) * xSpacing + 1;
  const height = (maxY - minY) * ySpacing + 1;
  const grid = Array.from({ length: height }, () => " ".repeat(width).split(""));
  const position = (room: (typeof discoveredRooms)[number]) => ({
    x: (room.layout.x - minX) * xSpacing,
    y: (room.layout.y - minY) * ySpacing,
  });
  const discoveredIds = new Set(state.visitedRooms);

  for (const room of discoveredRooms) {
    for (const destinationId of Object.values(room.exits)) {
      if (!discoveredIds.has(destinationId)) {
        continue;
      }

      const destination = roomsById.get(destinationId);
      if (destination !== undefined) {
        drawConnection(grid, position(room), position(destination));
      }
    }
  }

  const markers: MapMarker[] = [];
  for (const room of discoveredRooms) {
    const point = position(room);
    const current = room.id === state.currentRoom;
    const glyph: "@" | "#" = current ? "@" : "#";
    setMapCell(grid, point.x, point.y, glyph);
    const artRows = current ? currentLocationRows : state.roomSnapshots[room.id];
    markers.push({
      ...createExploredPreview(room.id, artRows),
      roomId: room.id,
      glyph,
      row: point.y,
      column: point.x,
      current,
    });
  }

  return {
    rows: grid.map((row) => row.join("").trimEnd()),
    markers,
  };
}

function createExploredPreview(roomId: RoomId, artRows: readonly string[] | null): LocationPreview {
  const room = getRoom(roomId);
  return {
    explored: true,
    roomId,
    name: room.name,
    artRows,
    tooltip:
      artRows === null
        ? `${room.name}\n\nNo departure view was recorded for this location.`
        : `${room.name}\n\n${artRows.join("\n")}`,
  };
}

function createFogPreview(): LocationPreview {
  return {
    explored: false,
    roomId: null,
    name: "Unexplored location",
    artRows: null,
    tooltip: `Unexplored location\n\n${fogPreviewArtRows.join("\n")}`,
  };
}

function drawConnection(
  grid: string[][],
  source: { readonly x: number; readonly y: number },
  destination: { readonly x: number; readonly y: number },
): void {
  const left = source.x <= destination.x ? source : destination;
  const right = source.x <= destination.x ? destination : source;
  const deltaX = right.x - left.x;
  const deltaY = right.y - left.y;

  if (deltaX === 0) {
    const start = Math.min(source.y, destination.y);
    const end = Math.max(source.y, destination.y);
    for (let y = start + 1; y < end; y += 1) {
      setMapCell(grid, source.x, y, "|");
    }
    return;
  }

  if (deltaY === 0) {
    for (let x = left.x + 1; x < right.x; x += 1) {
      setMapCell(grid, x, left.y, ".");
    }
    return;
  }

  setMapCell(grid, left.x + deltaX / 2, (left.y + right.y) / 2, deltaY < 0 ? "/" : "\\");
}

function setMapCell(grid: string[][], x: number, y: number, glyph: string): void {
  const row = grid[y];
  if (row === undefined || !Number.isInteger(x) || !Number.isInteger(y) || row[x] === undefined) {
    throw new Error(`Invalid minimap coordinate (${String(x)}, ${String(y)}).`);
  }
  row[x] = glyph;
}

function visibleItems(state: GameState): readonly ItemId[] {
  const room = getRoom(state.currentRoom);
  return [...state.inventory, ...room.scenery, ...state.roomObjects[state.currentRoom]];
}

function roomHasObject(state: GameState, itemId: ItemId): boolean {
  return state.roomObjects[state.currentRoom].includes(itemId);
}

function carriedWeight(state: GameState): number {
  return state.inventory.reduce((total, itemId) => total + getItem(itemId).weight, 0);
}

function describeInventory(state: GameState): string {
  if (state.inventory.length === 0) {
    return gameMessages.emptyInventory;
  }
  return `Inventory: ${state.inventory
    .map((itemId) => {
      const item = getItem(itemId);
      return `${item.name} (${String(item.weight)} lb)`;
    })
    .join(", ")}`;
}

function resolveTarget(words: readonly string[]): string {
  return words.filter((word) => word !== "the" && word !== "to" && word !== "at").join(" ");
}

function normalizeCommand(input: string): string {
  return input.trim().toLowerCase().replace(/\s+/g, " ");
}

function resolveDirection(command: string): Direction {
  const direction = directionAliases[command];
  if (direction === undefined) {
    throw new Error(`Unknown direction alias "${command}".`);
  }
  return direction;
}

function getRoom(roomId: RoomId) {
  const room = roomsById.get(roomId);
  if (room === undefined) {
    throw new Error(`Unknown room "${roomId}".`);
  }
  return room;
}

function getItem(itemId: ItemId) {
  const item = itemsById.get(itemId);
  if (item === undefined) {
    throw new Error(`Unknown item "${itemId}".`);
  }
  return item;
}

function primaryAlias(itemId: ItemId): string {
  const alias = getItem(itemId).aliases[0];
  if (alias === undefined) {
    throw new Error(`Item "${itemId}" has no aliases.`);
  }
  return alias;
}

function withRoomObjects(
  roomObjects: GameState["roomObjects"],
  roomId: RoomId,
  objects: readonly ItemId[],
): GameState["roomObjects"] {
  return {
    ...roomObjects,
    [roomId]: objects,
  };
}

function cloneRoomObjects(roomObjects: GameState["roomObjects"]): GameState["roomObjects"] {
  return {
    "dead-end": [...roomObjects["dead-end"]],
    "dirt-road": [...roomObjects["dirt-road"]],
    fork: [...roomObjects.fork],
    "northeast-road": [...roomObjects["northeast-road"]],
    "building-front": [...roomObjects["building-front"]],
    "southeast-road": [...roomObjects["southeast-road"]],
    "bear-hangout": [...roomObjects["bear-hangout"]],
  };
}

function cloneDiggables(diggables: GameState["diggables"]): GameState["diggables"] {
  return {
    "dead-end": diggables["dead-end"] === null ? null : [...diggables["dead-end"]],
    "dirt-road": diggables["dirt-road"] === null ? null : [...diggables["dirt-road"]],
    fork: diggables.fork === null ? null : [...diggables.fork],
    "northeast-road": diggables["northeast-road"] === null ? null : [...diggables["northeast-road"]],
    "building-front": diggables["building-front"] === null ? null : [...diggables["building-front"]],
    "southeast-road": diggables["southeast-road"] === null ? null : [...diggables["southeast-road"]],
    "bear-hangout": diggables["bear-hangout"] === null ? null : [...diggables["bear-hangout"]],
  };
}

function createEmptyRoomSnapshots(): GameState["roomSnapshots"] {
  return {
    "dead-end": null,
    "dirt-road": null,
    fork: null,
    "northeast-road": null,
    "building-front": null,
    "southeast-road": null,
    "bear-hangout": null,
  };
}

function result(state: GameState, messages: readonly string[] = []): CommandResult {
  return {
    state,
    messages,
    effects: [],
  };
}
