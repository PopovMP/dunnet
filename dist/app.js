"use strict";
(() => {
  // src/data/content/messages.json
  var messages_default = {
    cannotGo: "You can't go that way.",
    unknownDirection: "I don't recognize that direction.",
    unknownCommand: "I don't understand that. Choose an available action or Help for guidance.",
    nothingHere: "You don't see that here.",
    emptyInventory: "You are carrying nothing.",
    mustSupplyObject: "You must supply an object.",
    unknownObject: "I don't know what that is.",
    cannotTake: "You cannot take that.",
    taken: "Taken.",
    dropped: "Done.",
    notCarrying: "You don't have that.",
    loadTooHeavy: "Your load would be too heavy.",
    noShovel: "You have nothing with which to dig.",
    nothingToDig: "Digging here reveals nothing.",
    digSuccess: "I think you found something.",
    nothingForBear: "You have nothing with which to feed it.",
    cannotFeed: "You cannot feed that.",
    bearTakesFood: "The bear takes the food and runs away with it. He left something behind.",
    shakeNoEffect: "Shaking that seems to have no effect.",
    cannotShake: "You cannot shake that.",
    deathByCoconut: "A coconut falls from the palm and lands on your head. You are dead.",
    deathByBear: "The bear is very annoyed by your attempt to pass. You are dead.",
    dead: "You are dead. Choose Restart to try again.",
    restart: "You begin again at the dead end.",
    gateLocked: "You don't have a key that can open this gate.",
    gateOpened: "The brass key opens the gate. The way beyond it is outside the implemented rooms.",
    gateOpenDescription: "The brass key has unlocked the building gate.",
    scopeBoundary: "The open gate leads beyond the implemented rooms.",
    help: [
      "Choose an action below to move, inspect the room, manage your inventory, dig, check your score, or ask for help.",
      "The action list changes to reflect the current room and your inventory.",
    ],
    saveUnavailable: "Progress is saved automatically in this browser.",
    restoreUnavailable: "Progress is restored automatically when the game is opened.",
  };

  // src/data/ui-symbols.json
  var ui_symbols_default = [
    { id: "player", glyph: "@", label: "player" },
    { id: "location", glyph: "#", label: "discovered location" },
    { id: "connection", glyph: ". / \\", label: "discovered connection" },
  ];

  // src/data/world/initial-state.json
  var initial_state_default = {
    currentRoom: "dead-end",
    inventory: ["lamp"],
    roomObjects: {
      "dead-end": ["shovel"],
      "dirt-road": ["boulder"],
      fork: [],
      "northeast-road": [],
      "building-front": [],
      "southeast-road": ["food"],
      "bear-hangout": ["bear"],
    },
    diggables: {
      "dead-end": null,
      "dirt-road": null,
      fork: ["cpu"],
      "northeast-road": null,
      "building-front": null,
      "southeast-road": null,
      "bear-hangout": null,
    },
    turn: 0,
    score: 0,
    capacity: 11,
    buildingGateOpen: false,
  };

  // src/data/world/items.json
  var items_default = [
    {
      id: "shovel",
      legacyId: 0,
      name: "Shovel",
      glyph: "*",
      weight: 2,
      portable: true,
      aliases: ["shovel"],
      examination: "It is a normal shovel with a price tag attached that says $19.99.",
    },
    {
      id: "lamp",
      legacyId: 1,
      name: "Lamp",
      glyph: "!",
      weight: 1,
      portable: true,
      aliases: ["lamp"],
      examination: "The lamp is hand-crafted by Geppetto.",
    },
    {
      id: "cpu",
      legacyId: 2,
      name: "Computer board",
      glyph: "*",
      weight: 1,
      portable: true,
      aliases: ["cpu", "board", "card", "chip"],
      examination: "The CPU board has a VAX chip on it. It seems to have 2 megabytes of RAM onboard.",
    },
    {
      id: "food",
      legacyId: 3,
      name: "Food",
      glyph: "*",
      weight: 1,
      portable: true,
      aliases: ["food"],
      examination: "It looks like some kind of meat and smells pretty bad.",
    },
    {
      id: "key",
      legacyId: 4,
      name: "Brass key",
      glyph: "$",
      weight: 1,
      portable: true,
      aliases: ["key"],
      examination: "It is a shiny brass key.",
    },
    {
      id: "boulder",
      legacyId: -1,
      name: "Boulder",
      glyph: "#",
      weight: 0,
      portable: false,
      aliases: ["boulder"],
      examination: "It is a large boulder. It cannot be moved.",
    },
    {
      id: "trees",
      legacyId: -2,
      name: "Royal palms",
      glyph: "^",
      weight: 0,
      portable: false,
      aliases: ["tree", "trees", "palm", "palms"],
      examination: "The royal palms are tall and evenly spaced.",
    },
    {
      id: "coconuts",
      legacyId: -30,
      name: "Coconuts",
      glyph: "o",
      weight: 0,
      portable: false,
      aliases: ["coconut", "coconuts"],
      examination: "The coconuts are hanging high in the royal palms.",
    },
    {
      id: "bear",
      legacyId: -3,
      name: "Bear",
      glyph: "B",
      weight: 0,
      portable: false,
      aliases: ["bear"],
      examination: "It looks like a grizzly to me.",
    },
    {
      id: "soft-ground",
      legacyId: 255,
      name: "Soft ground",
      glyph: "~",
      weight: 0,
      portable: false,
      aliases: ["ground", "dirt", "earth"],
      examination: "The ground is unusually soft, as if something is buried here.",
    },
    {
      id: "gate",
      legacyId: -19,
      name: "Building gate",
      glyph: "=",
      weight: 0,
      portable: false,
      aliases: ["gate", "door"],
      examination: "It is a locked gate leading into the old building.",
    },
  ];

  // src/data/world/rooms.json
  var rooms_default = [
    {
      id: "dead-end",
      legacyId: 1,
      name: "Dead end",
      description:
        "You are at a dead end of a dirt road. The road goes to the east. In the distance, it appears to fork. Tall royal palms are spaced evenly along it.",
      region: "Opening roads",
      layout: { x: 0, y: 1 },
      exits: { east: "dirt-road" },
      conditionalExits: [],
      scenery: ["trees", "coconuts"],
    },
    {
      id: "dirt-road",
      legacyId: 2,
      name: "E/W Dirt road",
      description:
        "You are on the continuation of a dirt road. There are more trees on both sides of you. The road continues to the east and west.",
      region: "Opening roads",
      layout: { x: 1, y: 1 },
      exits: { east: "fork", west: "dead-end" },
      conditionalExits: [],
      scenery: ["trees", "coconuts"],
    },
    {
      id: "fork",
      legacyId: 3,
      name: "Fork",
      description:
        "You are at a fork of two passages, one to the northeast and one to the southeast. The ground here seems very soft. You can also go back west.",
      region: "Opening roads",
      layout: { x: 2, y: 1 },
      exits: {
        west: "dirt-road",
        northeast: "northeast-road",
        southeast: "southeast-road",
      },
      conditionalExits: [],
      scenery: ["soft-ground"],
    },
    {
      id: "northeast-road",
      legacyId: 4,
      name: "NE/SW road",
      description: "You are on a northeast/southwest road.",
      region: "Opening roads",
      layout: { x: 3, y: 0 },
      exits: { northeast: "building-front", southwest: "fork" },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "building-front",
      legacyId: 5,
      name: "Building front",
      description:
        "You are at the end of the road. There is a building in front of you to the northeast, and the road leads back to the southwest.",
      region: "Opening roads",
      layout: { x: 4, y: -1 },
      exits: { southwest: "northeast-road" },
      conditionalExits: ["northeast", "in"],
      scenery: ["gate"],
    },
    {
      id: "southeast-road",
      legacyId: 6,
      name: "SE/NW road",
      description: "You are on a southeast/northwest road.",
      region: "Opening roads",
      layout: { x: 3, y: 2 },
      exits: { southeast: "bear-hangout", northwest: "fork" },
      conditionalExits: [],
      scenery: [],
    },
    {
      id: "bear-hangout",
      legacyId: 7,
      name: "Bear hangout",
      description: "You are standing at the end of a road. A passage leads back to the northwest.",
      region: "Opening roads",
      layout: { x: 4, y: 3 },
      exits: { northwest: "southeast-road" },
      conditionalExits: ["southeast"],
      scenery: [],
    },
  ];

  // src/data.ts
  var roomIds = /* @__PURE__ */ new Set([
    "dead-end",
    "dirt-road",
    "fork",
    "northeast-road",
    "building-front",
    "southeast-road",
    "bear-hangout",
  ]);
  var itemIds = /* @__PURE__ */ new Set([
    "shovel",
    "lamp",
    "cpu",
    "food",
    "key",
    "boulder",
    "trees",
    "coconuts",
    "bear",
    "soft-ground",
    "gate",
  ]);
  var directions = /* @__PURE__ */ new Set([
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
  var symbolIds = /* @__PURE__ */ new Set(["player", "location", "connection"]);
  var oppositeDirections = {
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
  var roomDefinitions = rooms_default.map((room, index) => parseRoom(room, index));
  var itemDefinitions = items_default.map((item, index) => parseItem(item, index));
  var symbolDefinitions = ui_symbols_default.map((symbol, index) => parseSymbol(symbol, index));
  var gameMessages = messages_default;
  var initialGameState = parseInitialState(initial_state_default);
  validateResources();
  var roomsById = new Map(roomDefinitions.map((room) => [room.id, room]));
  var itemsById = new Map(itemDefinitions.map((item) => [item.id, item]));
  var itemsByAlias = new Map(itemDefinitions.flatMap((item) => item.aliases.map((alias) => [alias, item])));
  function validateResources() {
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
    const layoutPositions = /* @__PURE__ */ new Set();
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
        const reverseDirection = oppositeDirections[direction];
        const destinationRoom = roomDefinitions.find((candidate) => candidate.id === destination);
        if (destinationRoom?.exits[reverseDirection] !== room.id) {
          throw new Error(`Exit from "${room.id}" to "${destination}" is not reciprocal.`);
        }
      }
      assertUnique(room.conditionalExits, `conditional exit in "${room.id}"`);
      for (const direction of room.conditionalExits) {
        if (room.exits[direction] !== void 0) {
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
    for (const itemId of initialGameState.inventory) {
      if (!itemIds.has(itemId)) {
        throw new Error(`Initial inventory references unknown item "${itemId}".`);
      }
      if (itemDefinitionsById.get(itemId)?.portable !== true) {
        throw new Error(`Initial inventory includes non-portable item "${itemId}".`);
      }
    }
    const initialPlacements = [...initialGameState.inventory];
    for (const roomId of roomIds) {
      const itemsInRoom = initialGameState.roomObjects[roomId];
      const diggableItems = initialGameState.diggables[roomId];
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
    assertUnique(initialPlacements, "initial item placement");
  }
  function assertUnique(values, kind) {
    if (new Set(values).size !== values.length) {
      throw new Error(`Duplicate ${kind}.`);
    }
  }
  function assertCompleteIds(values, expected, kind) {
    for (const expectedId of expected) {
      if (!values.includes(expectedId)) {
        throw new Error(`Missing ${kind} "${expectedId}".`);
      }
    }
  }
  function parseRoom(value, index) {
    const path = `rooms[${String(index)}]`;
    const room = expectRecord(value, path);
    const layout = expectRecord(room["layout"], `${path}.layout`);
    const exits = expectRecord(room["exits"], `${path}.exits`);
    const parsedExits = {};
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
      layout: {
        x: expectNumber(layout["x"], `${path}.layout.x`),
        y: expectNumber(layout["y"], `${path}.layout.y`),
      },
      exits: parsedExits,
      conditionalExits: expectArray(room["conditionalExits"], `${path}.conditionalExits`).map(
        (direction, exitIndex) => {
          const parsedDirection = expectString(direction, `${path}.conditionalExits[${String(exitIndex)}]`);
          if (!isDirection(parsedDirection)) {
            throw new Error(`${path}.conditionalExits contains invalid direction.`);
          }
          return parsedDirection;
        },
      ),
      scenery: expectArray(room["scenery"], `${path}.scenery`).map((itemId, itemIndex) =>
        expectItemId(itemId, `${path}.scenery[${String(itemIndex)}]`),
      ),
    };
  }
  function parseItem(value, index) {
    const path = `items[${String(index)}]`;
    const item = expectRecord(value, path);
    return {
      id: expectItemId(item["id"], `${path}.id`),
      legacyId: expectNumber(item["legacyId"], `${path}.legacyId`),
      name: expectString(item["name"], `${path}.name`),
      glyph: expectString(item["glyph"], `${path}.glyph`),
      weight: expectNumber(item["weight"], `${path}.weight`),
      portable: expectBoolean(item["portable"], `${path}.portable`),
      aliases: expectArray(item["aliases"], `${path}.aliases`).map((alias, aliasIndex) =>
        expectString(alias, `${path}.aliases[${String(aliasIndex)}]`),
      ),
      examination: expectString(item["examination"], `${path}.examination`),
    };
  }
  function parseSymbol(value, index) {
    const path = `symbols[${String(index)}]`;
    const symbol = expectRecord(value, path);
    return {
      id: expectString(symbol["id"], `${path}.id`),
      glyph: expectString(symbol["glyph"], `${path}.glyph`),
      label: expectString(symbol["label"], `${path}.label`),
    };
  }
  function parseInitialState(value) {
    const state2 = expectRecord(value, "initial-state");
    return {
      currentRoom: expectRoomId(state2["currentRoom"], "initial-state.currentRoom"),
      inventory: expectArray(state2["inventory"], "initial-state.inventory").map((itemId, index) =>
        expectItemId(itemId, `initial-state.inventory[${String(index)}]`),
      ),
      roomObjects: parseInitialRoomItems(state2["roomObjects"], "initial-state.roomObjects"),
      diggables: parseDiggables(state2["diggables"], "initial-state.diggables"),
      turn: expectNumber(state2["turn"], "initial-state.turn"),
      score: expectNumber(state2["score"], "initial-state.score"),
      capacity: expectNumber(state2["capacity"], "initial-state.capacity"),
      buildingGateOpen: expectBoolean(state2["buildingGateOpen"], "initial-state.buildingGateOpen"),
    };
  }
  function parseInitialRoomItems(value, path) {
    const roomsWithItems = expectRecord(value, path);
    return {
      "dead-end": parseItemArray(roomsWithItems["dead-end"], `${path}.dead-end`),
      "dirt-road": parseItemArray(roomsWithItems["dirt-road"], `${path}.dirt-road`),
      fork: parseItemArray(roomsWithItems["fork"], `${path}.fork`),
      "northeast-road": parseItemArray(roomsWithItems["northeast-road"], `${path}.northeast-road`),
      "building-front": parseItemArray(roomsWithItems["building-front"], `${path}.building-front`),
      "southeast-road": parseItemArray(roomsWithItems["southeast-road"], `${path}.southeast-road`),
      "bear-hangout": parseItemArray(roomsWithItems["bear-hangout"], `${path}.bear-hangout`),
    };
  }
  function parseDiggables(value, path) {
    const diggables = expectRecord(value, path);
    const parse = (roomId) => {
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
    };
  }
  function parseItemArray(value, path) {
    return expectArray(value, path).map((itemId, index) => expectItemId(itemId, `${path}[${String(index)}]`));
  }
  function expectRecord(value, path) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new Error(`${path} must be an object.`);
    }
    return value;
  }
  function expectArray(value, path) {
    if (!Array.isArray(value)) {
      throw new Error(`${path} must be an array.`);
    }
    return value;
  }
  function expectString(value, path) {
    if (typeof value !== "string" || value.length === 0) {
      throw new Error(`${path} must be a non-empty string.`);
    }
    return value;
  }
  function expectNumber(value, path) {
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error(`${path} must be a finite number.`);
    }
    return value;
  }
  function expectBoolean(value, path) {
    if (typeof value !== "boolean") {
      throw new Error(`${path} must be a boolean.`);
    }
    return value;
  }
  function expectRoomId(value, path) {
    const roomId = expectString(value, path);
    if (!isRoomId(roomId)) {
      throw new Error(`${path} references unknown room "${roomId}".`);
    }
    return roomId;
  }
  function expectItemId(value, path) {
    const itemId = expectString(value, path);
    if (!isItemId(itemId)) {
      throw new Error(`${path} references unknown item "${itemId}".`);
    }
    return itemId;
  }
  function isRoomId(value) {
    return roomIds.has(value);
  }
  function isItemId(value) {
    return itemIds.has(value);
  }
  function isDirection(value) {
    return directions.has(value);
  }

  // src/game.ts
  var directions2 = [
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
  ];
  var directionAliases = {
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
  var fogPreviewArtRows = [
    "       +----------------------------------------+",
    "       |  ~   ~   ~   ~   ~   ~   ~   ~   ~   ~ |",
    "       |        ?   Fog hides this location   ? |",
    "       |  ~   ~   ~   ~   ~   ~   ~   ~   ~   ~ |",
    "       +----------------------------------------+",
  ];
  var directionLabels = {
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
  function createGameState() {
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
  function dispatchCommand(state2, input) {
    const command = normalizeCommand(input);
    if (command.length === 0) {
      return result(state2);
    }
    if (command === "restart" && state2.lifecycle === "dead") {
      return result(createGameState(), [gameMessages.restart]);
    }
    if (state2.lifecycle === "dead") {
      return result(state2, [gameMessages.dead]);
    }
    const nextState = {
      ...state2,
      turn: state2.turn + 1,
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
      return resolvedDirection === void 0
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
  function describeRoom(state2) {
    return getRoom(state2.currentRoom).description;
  }
  function createGameView(stateOrResult, messages2 = []) {
    const isResult = "state" in stateOrResult;
    const state2 = isResult ? stateOrResult.state : stateOrResult;
    const viewMessages = isResult ? stateOrResult.messages : messages2;
    const room = getRoom(state2.currentRoom);
    const carriedWeight2 = state2.inventory.reduce((total, itemId) => total + getItem(itemId).weight, 0);
    const actions2 = createActions(state2);
    const locationSegments = createLocationSegments(state2, actions2);
    const locationRows2 = locationSegments.map((row) => row.map((segment) => segment.text).join(""));
    const minimap = createMinimap(state2, locationRows2);
    return {
      currentRoom: {
        id: room.id,
        name: room.name,
        description: room.description,
      },
      activeRegion: room.region,
      locationRows: locationRows2,
      locationSegments,
      mapRows: minimap.rows,
      mapMarkers: minimap.markers,
      legend: symbolDefinitions.map(({ glyph, label }) => ({ glyph, label })),
      inventory: state2.inventory.map((itemId) => {
        const item = getItem(itemId);
        return {
          id: item.id,
          glyph: item.glyph,
          name: item.name,
          weight: item.weight,
          actions: actions2.filter((action) => action.category === "object" && action.targetId === item.id),
        };
      }),
      actions: actions2,
      status: {
        mode: "Dungeon",
        score: state2.score,
        maximumScore: 90,
        turn: state2.turn,
        carriedWeight: carriedWeight2,
        capacity: state2.capacity,
        dead: state2.lifecycle === "dead",
      },
      messages: [...viewMessages],
      prompt: null,
    };
  }
  function move(state2, direction) {
    const room = getRoom(state2.currentRoom);
    const nextRoom = room.exits[direction];
    if (nextRoom !== void 0) {
      return enterRoom(state2, nextRoom, direction);
    }
    if (!room.conditionalExits.includes(direction)) {
      return result(state2, [gameMessages.cannotGo]);
    }
    if (room.id === "building-front") {
      if (!state2.inventory.includes("key")) {
        return result(state2, [gameMessages.gateLocked]);
      }
      if (state2.buildingGateOpen) {
        return result(state2, [gameMessages.scopeBoundary]);
      }
      return result(
        {
          ...state2,
          buildingGateOpen: true,
        },
        [gameMessages.gateOpened],
      );
    }
    if (room.id === "bear-hangout") {
      return roomHasObject(state2, "bear")
        ? result(
            {
              ...state2,
              lifecycle: "dead",
            },
            [gameMessages.deathByBear],
          )
        : result(state2, [gameMessages.cannotGo]);
    }
    return result(state2, [gameMessages.cannotGo]);
  }
  function enterRoom(state2, roomId, direction) {
    const visitedRooms = state2.visitedRooms.includes(roomId) ? state2.visitedRooms : [...state2.visitedRooms, roomId];
    const nextState = {
      ...state2,
      currentRoom: roomId,
      previousRoom: state2.currentRoom,
      lastMovement: direction,
      visitedRooms,
      roomSnapshots: {
        ...state2.roomSnapshots,
        [state2.currentRoom]: createLocationLines(state2),
      },
    };
    return result(nextState, [getRoom(roomId).name, describeRoom(nextState)]);
  }
  function createLocationLines(state2) {
    return createLocationSegments(state2, createActions(state2)).map((row) =>
      row.map((segment) => segment.text).join(""),
    );
  }
  function take(state2, target) {
    if (target.length === 0) {
      return result(state2, [gameMessages.mustSupplyObject]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    const room = getRoom(state2.currentRoom);
    const itemIsHere = state2.roomObjects[state2.currentRoom].includes(item.id) || room.scenery.includes(item.id);
    if (!itemIsHere) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (!item.portable) {
      return result(state2, [gameMessages.cannotTake]);
    }
    if (carriedWeight(state2) + item.weight > state2.capacity) {
      return result(state2, [gameMessages.loadTooHeavy]);
    }
    return result(
      {
        ...state2,
        inventory: [...state2.inventory, item.id],
        roomObjects: withRoomObjects(
          state2.roomObjects,
          state2.currentRoom,
          state2.roomObjects[state2.currentRoom].filter((itemId) => itemId !== item.id),
        ),
      },
      [gameMessages.taken],
    );
  }
  function drop(state2, target) {
    if (target.length === 0) {
      return result(state2, [gameMessages.mustSupplyObject]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!state2.inventory.includes(item.id)) {
      return result(state2, [gameMessages.notCarrying]);
    }
    return dropCarriedItem(state2, item.id);
  }
  function dropCarriedItem(state2, itemId) {
    const withoutItem = state2.inventory.filter((inventoryId) => inventoryId !== itemId);
    const roomObjects = [...state2.roomObjects[state2.currentRoom], itemId];
    if (itemId === "food" && state2.currentRoom === "bear-hangout" && roomObjects.includes("bear")) {
      return result(
        {
          ...state2,
          inventory: withoutItem,
          roomObjects: withRoomObjects(
            state2.roomObjects,
            "bear-hangout",
            roomObjects.filter((roomItemId) => roomItemId !== "bear" && roomItemId !== "food").concat("key"),
          ),
        },
        [gameMessages.bearTakesFood],
      );
    }
    return result(
      {
        ...state2,
        inventory: withoutItem,
        roomObjects: withRoomObjects(state2.roomObjects, state2.currentRoom, roomObjects),
      },
      [gameMessages.dropped],
    );
  }
  function shake(state2, target) {
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (state2.inventory.includes(item.id)) {
      return result(state2, [gameMessages.shakeNoEffect]);
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (item.id === "trees") {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByCoconut],
      );
    }
    if (item.id === "bear") {
      return result(
        {
          ...state2,
          lifecycle: "dead",
        },
        [gameMessages.deathByBear],
      );
    }
    return result(state2, [gameMessages.cannotShake]);
  }
  function feed(state2, target) {
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (!visibleItems(state2).includes(item.id)) {
      return result(state2, [gameMessages.nothingHere]);
    }
    if (item.id !== "bear") {
      return result(state2, [gameMessages.cannotFeed]);
    }
    if (!state2.inventory.includes("food")) {
      return result(state2, [gameMessages.nothingForBear]);
    }
    return dropCarriedItem(state2, "food");
  }
  function dig(state2) {
    if (!state2.inventory.includes("shovel")) {
      return result(state2, [gameMessages.noShovel]);
    }
    const contents = state2.diggables[state2.currentRoom];
    if (contents === null) {
      return result(state2, [gameMessages.nothingToDig]);
    }
    return result(
      {
        ...state2,
        roomObjects: withRoomObjects(state2.roomObjects, state2.currentRoom, [
          ...state2.roomObjects[state2.currentRoom],
          ...contents,
        ]),
        diggables: {
          ...state2.diggables,
          [state2.currentRoom]: null,
        },
      },
      [gameMessages.digSuccess],
    );
  }
  function examine(state2, target) {
    if (target.length === 0) {
      return result(state2, [describeRoom(state2)]);
    }
    const item = itemsByAlias.get(target);
    if (item === void 0) {
      return result(state2, [gameMessages.unknownObject]);
    }
    if (item.id === "gate" && state2.buildingGateOpen) {
      return result(state2, [gameMessages.gateOpenDescription]);
    }
    return visibleItems(state2).includes(item.id)
      ? result(state2, [item.examination])
      : result(state2, [gameMessages.nothingHere]);
  }
  function createActions(state2) {
    if (state2.lifecycle === "dead") {
      return [utilityAction("Restart", "restart")];
    }
    const room = getRoom(state2.currentRoom);
    const movementActions = directions2.flatMap((direction) => {
      const destination = room.exits[direction];
      if (destination !== void 0) {
        return [movementAction(direction, destination)];
      }
      if (!room.conditionalExits.includes(direction)) {
        return [];
      }
      return [conditionalAction(state2, direction)];
    });
    const visibleRoomItems = [...room.scenery, ...state2.roomObjects[state2.currentRoom]];
    const roomActions = visibleRoomItems.flatMap((itemId) => {
      const item = getItem(itemId);
      const actions2 = [];
      if (item.portable) {
        const disabledReason =
          carriedWeight(state2) + item.weight > state2.capacity ? "Your load would be too heavy" : null;
        actions2.push(
          objectAction(`Take ${item.name.toLowerCase()}`, `take ${primaryAlias(item.id)}`, item.id, disabledReason),
        );
      }
      if (item.id === "bear") {
        actions2.push(
          objectAction("Feed bear", "feed bear", item.id, state2.inventory.includes("food") ? null : "Requires food"),
        );
      }
      actions2.push(objectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id));
      if (item.id === "trees" || item.id === "bear") {
        actions2.push(
          objectAction(`Shake ${item.name.toLowerCase()} (dangerous)`, `shake ${primaryAlias(item.id)}`, item.id),
        );
      }
      return actions2;
    });
    const inventoryActions = state2.inventory.flatMap((itemId) => {
      const item = getItem(itemId);
      return [
        objectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id),
        objectAction(`Drop ${item.name.toLowerCase()}`, `drop ${primaryAlias(item.id)}`, item.id),
      ];
    });
    const utilityActions = [];
    if (state2.diggables[state2.currentRoom] !== null) {
      utilityActions.push(utilityAction("Dig", "dig", state2.inventory.includes("shovel") ? null : "Requires shovel"));
    }
    utilityActions.push(utilityAction("Score", "score"), utilityAction("Help", "help"));
    return [...movementActions, ...roomActions, ...inventoryActions, ...utilityActions];
  }
  function movementAction(direction, destination) {
    return {
      label: directionLabels[direction],
      command: direction,
      spokenAction: `You head ${direction}.`,
      category: "movement",
      targetId: destination,
      disabledReason: null,
    };
  }
  function conditionalAction(state2, direction) {
    if (state2.currentRoom === "building-front") {
      return {
        label: state2.buildingGateOpen
          ? `${directionLabels[direction]} (beyond gate)`
          : `Unlock gate (${directionLabels[direction].toLowerCase()})`,
        command: direction,
        spokenAction: state2.buildingGateOpen
          ? direction === "in"
            ? "You head inside the old building."
            : `You head ${direction} toward the old building.`
          : direction === "in"
            ? "You try the key in the gate ahead."
            : `You try the key in the gate to the ${direction}.`,
        category: "movement",
        targetId: state2.currentRoom,
        disabledReason: state2.buildingGateOpen
          ? "Beyond the implemented rooms"
          : state2.inventory.includes("key")
            ? null
            : "Requires brass key",
      };
    }
    if (state2.currentRoom === "bear-hangout") {
      const bearPresent = roomHasObject(state2, "bear");
      return {
        label: bearPresent ? `${directionLabels[direction]} (dangerous)` : directionLabels[direction],
        command: direction,
        spokenAction: bearPresent ? `You head ${direction}. This is dangerous.` : `You head ${direction}.`,
        category: "movement",
        targetId: null,
        disabledReason: bearPresent ? null : gameMessages.cannotGo,
      };
    }
    return movementAction(direction, state2.currentRoom);
  }
  function objectAction(label, command, targetId, disabledReason = null) {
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
  function utilityAction(label, command, disabledReason = null) {
    const spokenActions = {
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
  function createLocationSegments(state2, actions2) {
    const room = getRoom(state2.currentRoom);
    const roomDirections = /* @__PURE__ */ new Set([...Object.keys(room.exits), ...room.conditionalExits]);
    const movementActions = /* @__PURE__ */ new Map();
    const movementPreviews = /* @__PURE__ */ new Map();
    for (const direction of roomDirections) {
      const action = actions2.find((candidate) => candidate.category === "movement" && candidate.command === direction);
      if (action !== void 0) {
        movementActions.set(direction, action);
      }
      const destination = room.exits[direction];
      movementPreviews.set(
        direction,
        destination !== void 0 && state2.visitedRooms.includes(destination)
          ? createExploredPreview(destination, state2.roomSnapshots[destination])
          : createFogPreview(),
      );
    }
    const roomItems = [...room.scenery, ...state2.roomObjects[state2.currentRoom]].map((itemId) => {
      const item = getItem(itemId);
      const itemActions = actions2.filter((action) => action.category === "object" && action.targetId === item.id);
      return {
        item,
        itemActions,
        display: `${item.glyph} ${item.name}`,
      };
    });
    const boxWidth = Math.max(42, ...roomItems.map(({ display }) => display.length + 6), room.name.length + 8);
    const innerWidth = boxWidth - 4;
    const border = `+${"-".repeat(boxWidth - 2)}+`;
    const contentRows = [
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
    const boxRows = [
      [textSegment(border)],
      ...contentRows.map(({ segments, textLength }) => [
        textSegment("| "),
        ...segments,
        textSegment(`${" ".repeat(Math.max(0, innerWidth - textLength))} |`),
      ]),
      [textSegment(border)],
    ];
    const sideRoadWidth = 7;
    const rows = [];
    rows.push(...createCompassRows("top", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth));
    boxRows.forEach((line, index) => {
      const isRoadRow = index === 1;
      const row = [];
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
    rows.push(
      ...createCompassRows("bottom", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth),
    );
    const specialDirections = ["up", "down", "in", "out"].filter((direction) => roomDirections.has(direction));
    if (specialDirections.length > 0) {
      const row = [];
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
  function createCompassRows(side, roomDirections, movementActions, movementPreviews, sideWidth, boxWidth) {
    const definitions =
      side === "top"
        ? [
            ["northwest", "NW", "\\"],
            ["north", "N", "|"],
            ["northeast", "NE", "/"],
          ]
        : [
            ["southwest", "SW", "/"],
            ["south", "S", "|"],
            ["southeast", "SE", "\\"],
          ];
    const available = definitions.filter(([direction]) => roomDirections.has(direction));
    if (available.length === 0) {
      return [];
    }
    const width = sideWidth * 2 + boxWidth;
    const positions = [sideWidth + 2, sideWidth + Math.floor(boxWidth / 2), sideWidth + boxWidth - 3];
    const labels = " ".repeat(width).split("");
    const roads = " ".repeat(width).split("");
    const labelRanges = [];
    definitions.forEach(([direction, label, road], index) => {
      if (!roomDirections.has(direction)) {
        return;
      }
      const position = positions[index];
      if (position === void 0) {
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
    const roadRow = [textSegment(roads.join(""))];
    return side === "top" ? [labelRow, roadRow] : [roadRow, labelRow];
  }
  function segmentTextWithActions(text, ranges, movementActions, movementPreviews) {
    const row = [];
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
  function directionalSegment(text, direction, movementActions, movementPreviews) {
    const action = movementActions.get(direction);
    const preview = movementPreviews.get(direction);
    return action === void 0 || preview === void 0 ? textSegment(text) : { kind: "movement", text, action, preview };
  }
  function textSegment(text) {
    return { kind: "text", text };
  }
  function itemSegment(text, itemId, name, actions2) {
    return { kind: "item", text, itemId, name, actions: actions2 };
  }
  function trimTrailingSpaces(row) {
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
  function createMinimap(state2, currentLocationRows) {
    const xSpacing = 4;
    const ySpacing = 2;
    const discoveredRooms = roomDefinitions.filter((room) => state2.visitedRooms.includes(room.id));
    const minX = Math.min(...discoveredRooms.map((room) => room.layout.x));
    const minY = Math.min(...discoveredRooms.map((room) => room.layout.y));
    const maxX = Math.max(...discoveredRooms.map((room) => room.layout.x));
    const maxY = Math.max(...discoveredRooms.map((room) => room.layout.y));
    const width = (maxX - minX) * xSpacing + 1;
    const height = (maxY - minY) * ySpacing + 1;
    const grid = Array.from({ length: height }, () => " ".repeat(width).split(""));
    const position = (room) => ({
      x: (room.layout.x - minX) * xSpacing,
      y: (room.layout.y - minY) * ySpacing,
    });
    const discoveredIds = new Set(state2.visitedRooms);
    for (const room of discoveredRooms) {
      for (const destinationId of Object.values(room.exits)) {
        if (!discoveredIds.has(destinationId)) {
          continue;
        }
        const destination = roomsById.get(destinationId);
        if (destination !== void 0) {
          drawConnection(grid, position(room), position(destination));
        }
      }
    }
    const markers = [];
    for (const room of discoveredRooms) {
      const point = position(room);
      const current = room.id === state2.currentRoom;
      const glyph = current ? "@" : "#";
      setMapCell(grid, point.x, point.y, glyph);
      const artRows = current ? currentLocationRows : state2.roomSnapshots[room.id];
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
  function createExploredPreview(roomId, artRows) {
    const room = getRoom(roomId);
    return {
      explored: true,
      roomId,
      name: room.name,
      artRows,
      tooltip:
        artRows === null
          ? `${room.name}

No departure view was recorded for this location.`
          : `${room.name}

${artRows.join("\n")}`,
    };
  }
  function createFogPreview() {
    return {
      explored: false,
      roomId: null,
      name: "Unexplored location",
      artRows: null,
      tooltip: `Unexplored location

${fogPreviewArtRows.join("\n")}`,
    };
  }
  function drawConnection(grid, source, destination) {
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
  function setMapCell(grid, x, y, glyph) {
    const row = grid[y];
    if (row === void 0 || !Number.isInteger(x) || !Number.isInteger(y) || row[x] === void 0) {
      throw new Error(`Invalid minimap coordinate (${String(x)}, ${String(y)}).`);
    }
    row[x] = glyph;
  }
  function visibleItems(state2) {
    const room = getRoom(state2.currentRoom);
    return [...state2.inventory, ...room.scenery, ...state2.roomObjects[state2.currentRoom]];
  }
  function roomHasObject(state2, itemId) {
    return state2.roomObjects[state2.currentRoom].includes(itemId);
  }
  function carriedWeight(state2) {
    return state2.inventory.reduce((total, itemId) => total + getItem(itemId).weight, 0);
  }
  function describeInventory(state2) {
    if (state2.inventory.length === 0) {
      return gameMessages.emptyInventory;
    }
    return `Inventory: ${state2.inventory
      .map((itemId) => {
        const item = getItem(itemId);
        return `${item.name} (${String(item.weight)} lb)`;
      })
      .join(", ")}`;
  }
  function resolveTarget(words) {
    return words.filter((word) => word !== "the" && word !== "to" && word !== "at").join(" ");
  }
  function normalizeCommand(input) {
    return input.trim().toLowerCase().replace(/\s+/g, " ");
  }
  function resolveDirection(command) {
    const direction = directionAliases[command];
    if (direction === void 0) {
      throw new Error(`Unknown direction alias "${command}".`);
    }
    return direction;
  }
  function getRoom(roomId) {
    const room = roomsById.get(roomId);
    if (room === void 0) {
      throw new Error(`Unknown room "${roomId}".`);
    }
    return room;
  }
  function getItem(itemId) {
    const item = itemsById.get(itemId);
    if (item === void 0) {
      throw new Error(`Unknown item "${itemId}".`);
    }
    return item;
  }
  function primaryAlias(itemId) {
    const alias = getItem(itemId).aliases[0];
    if (alias === void 0) {
      throw new Error(`Item "${itemId}" has no aliases.`);
    }
    return alias;
  }
  function withRoomObjects(roomObjects, roomId, objects) {
    return {
      ...roomObjects,
      [roomId]: objects,
    };
  }
  function cloneRoomObjects(roomObjects) {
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
  function cloneDiggables(diggables) {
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
  function createEmptyRoomSnapshots() {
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
  function result(state2, messages2 = []) {
    return {
      state: state2,
      messages: messages2,
      effects: [],
    };
  }

  // src/action-panel.ts
  function selectActionPanelActions(view) {
    const representedActions = /* @__PURE__ */ new Set();
    for (const row of view.locationSegments) {
      for (const segment of row) {
        if (segment.kind === "movement") {
          representedActions.add(segment.action);
        } else if (segment.kind === "item") {
          for (const action of segment.actions) {
            representedActions.add(action);
          }
        }
      }
    }
    for (const entry of view.inventory) {
      for (const action of entry.actions) {
        representedActions.add(action);
      }
    }
    return view.actions.filter((action) => !representedActions.has(action));
  }

  // src/action-button.ts
  function resolveActionButton(target) {
    if (!isClickTargetLike(target)) {
      return null;
    }
    const candidate = target.closest("button");
    return isActionButtonLike(candidate) ? candidate : null;
  }
  function isActionDisabled(button) {
    return button.getAttribute("aria-disabled") === "true";
  }
  function isClickTargetLike(value) {
    return typeof value === "object" && value !== null && "closest" in value && typeof value.closest === "function";
  }
  function isActionButtonLike(value) {
    return (
      typeof value === "object" && value !== null && "dataset" in value && typeof value.getAttribute === "function"
    );
  }

  // src/focus.ts
  function selectFocusAction(actions2, activatedCommand) {
    const availableActions = actions2.filter((action) => action.disabledReason === null);
    return availableActions.find((action) => action.command === activatedCommand) ?? availableActions[0] ?? null;
  }

  // src/speech.ts
  var directionWords = {
    N: "north",
    S: "south",
    E: "east",
    W: "west",
    NE: "northeast",
    SE: "southeast",
    NW: "northwest",
    SW: "southwest",
  };
  function createCommandNarration(action, previousState, result2) {
    return expandSpokenDirections(
      [action.spokenAction, narrateOutput(previousState, result2)].filter((part) => part.length > 0).join(" "),
    );
  }
  function expandSpokenDirections(text) {
    return text.replace(/\b(?:NE|SE|NW|SW|N|S|E|W)(?:\/(?:NE|SE|NW|SW|N|S|E|W))*\b/g, (abbreviations) =>
      abbreviations
        .split("/")
        .map((direction) => directionWords[direction] ?? direction)
        .join(" "),
    );
  }
  function narrateOutput(previousState, result2) {
    const messages2 = result2.messages;
    if (messages2.length === 0) {
      return "";
    }
    if (previousState.currentRoom !== result2.state.currentRoom && messages2.length > 1) {
      const roomName = stripSentencePunctuation(messages2[0] ?? "");
      return `You arrive at ${roomName}. ${messages2.slice(1).join(" ")}`;
    }
    if (messages2.length === 1 && messages2[0] === "Taken.") {
      return "It is now in your inventory.";
    }
    if (messages2.length === 1 && messages2[0] === "Done.") {
      return "You set it down beside you.";
    }
    return messages2.join(" ");
  }
  function stripSentencePunctuation(value) {
    return value.replace(/[.!?]+$/, "");
  }

  // src/persistence.ts
  var gameKey = "dunnet.game.v1";
  var speechKey = "dunnet.speech.v1";
  var saveVersion = 2;
  var previousSaveVersion = 1;
  var roomIds2 = new Set(roomDefinitions.map((room) => room.id));
  var itemIds2 = new Set(itemDefinitions.map((item) => item.id));
  var portableItemIds = new Set(itemDefinitions.filter((item) => item.portable).map((item) => item.id));
  var directions3 = /* @__PURE__ */ new Set([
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
  function saveGameState(storage2, state2) {
    storage2.setItem(
      gameKey,
      JSON.stringify({
        version: saveVersion,
        state: state2,
      }),
    );
  }
  function loadGameState(storage2) {
    const serialized = storage2.getItem(gameKey);
    if (serialized === null) {
      return null;
    }
    const envelope = expectRecord2(parseJson(serialized, "saved game"), "saved game");
    const version = envelope["version"];
    if (version === previousSaveVersion) {
      const previousState = expectRecord2(envelope["state"], "saved game state");
      return parseGameState({ ...previousState, roomSnapshots: emptyRoomSnapshots() }, "saved game state");
    }
    if (version !== saveVersion) {
      throw new Error(`Unsupported saved-game version "${String(version)}".`);
    }
    return parseGameState(envelope["state"], "saved game state");
  }
  function saveSpeechPreference(storage2, enabled) {
    storage2.setItem(speechKey, enabled ? "on" : "off");
  }
  function loadSpeechPreference(storage2) {
    const preference = storage2.getItem(speechKey);
    if (preference === null || preference === "off") {
      return false;
    }
    if (preference === "on") {
      return true;
    }
    throw new Error("The saved read-aloud preference is invalid.");
  }
  function parseGameState(value, path) {
    const record = expectRecord2(value, path);
    const currentRoom = expectRoomId2(record["currentRoom"], `${path}.currentRoom`);
    const visitedRooms = expectArray2(record["visitedRooms"], `${path}.visitedRooms`).map((roomId, index) =>
      expectRoomId2(roomId, `${path}.visitedRooms[${String(index)}]`),
    );
    if (!visitedRooms.includes(currentRoom)) {
      throw new Error(`${path}.visitedRooms must include the current room.`);
    }
    if (new Set(visitedRooms).size !== visitedRooms.length) {
      throw new Error(`${path}.visitedRooms must not contain duplicates.`);
    }
    const state2 = {
      currentRoom,
      previousRoom: expectNullableRoomId(record["previousRoom"], `${path}.previousRoom`),
      lastMovement: expectNullableDirection(record["lastMovement"], `${path}.lastMovement`),
      visitedRooms,
      inventory: parseItemArray2(record["inventory"], `${path}.inventory`),
      roomObjects: parseRoomObjects(record["roomObjects"], `${path}.roomObjects`),
      diggables: parseDiggables2(record["diggables"], `${path}.diggables`),
      roomSnapshots: parseRoomSnapshots(record["roomSnapshots"], `${path}.roomSnapshots`),
      turn: expectNonNegativeInteger(record["turn"], `${path}.turn`),
      score: expectScore(record["score"], `${path}.score`),
      capacity: expectPositiveInteger(record["capacity"], `${path}.capacity`),
      buildingGateOpen: expectBoolean2(record["buildingGateOpen"], `${path}.buildingGateOpen`),
      lifecycle: expectLifecycle(record["lifecycle"], `${path}.lifecycle`),
    };
    validateGameState(state2, path);
    return state2;
  }
  function validateGameState(state2, path) {
    if (state2.visitedRooms[0] !== "dead-end") {
      throw new Error(`${path}.visitedRooms must begin with the starting room.`);
    }
    if (state2.visitedRooms.length - 1 > state2.turn) {
      throw new Error(`${path}.turn is too low for the discovered rooms.`);
    }
    if (
      (state2.previousRoom === null) !== (state2.lastMovement === null) ||
      state2.previousRoom === state2.currentRoom
    ) {
      throw new Error(`${path} has an inconsistent previous movement.`);
    }
    if (state2.previousRoom !== null && !state2.visitedRooms.includes(state2.previousRoom)) {
      throw new Error(`${path}.previousRoom must be a visited room.`);
    }
    if (state2.previousRoom !== null && state2.lastMovement !== null) {
      const previousRoom = roomDefinitions.find((room) => room.id === state2.previousRoom);
      if (previousRoom?.exits[state2.lastMovement] !== state2.currentRoom) {
        throw new Error(`${path} has an inconsistent previous movement.`);
      }
    }
    for (const [roomId, snapshot] of Object.entries(state2.roomSnapshots)) {
      if (snapshot !== null && !state2.visitedRooms.includes(roomId)) {
        throw new Error(`${path}.roomSnapshots must only contain visited rooms.`);
      }
    }
    for (const itemId of state2.inventory) {
      if (!portableItemIds.has(itemId)) {
        throw new Error(`${path}.inventory contains non-portable item "${itemId}".`);
      }
    }
    for (const items of Object.values(state2.diggables)) {
      for (const itemId of items ?? []) {
        if (!portableItemIds.has(itemId)) {
          throw new Error(`${path}.diggables contains non-portable item "${itemId}".`);
        }
      }
    }
    for (const [roomId, items] of Object.entries(state2.roomObjects)) {
      const room = roomDefinitions.find((definition) => definition.id === roomId);
      for (const itemId of items) {
        if (room?.scenery.includes(itemId)) {
          throw new Error(`${path}.roomObjects duplicates scenery "${itemId}" in "${roomId}".`);
        }
      }
    }
    const placements = [
      ...state2.inventory,
      ...Object.values(state2.roomObjects).flat(),
      ...Object.values(state2.diggables).flatMap((items) => items ?? []),
    ];
    if (new Set(placements).size !== placements.length) {
      throw new Error(`${path} places the same item more than once.`);
    }
    const weights = new Map(itemDefinitions.map((item) => [item.id, item.weight]));
    const carriedWeight2 = state2.inventory.reduce((total, itemId) => {
      const weight = weights.get(itemId);
      if (weight === void 0) {
        throw new Error(`${path}.inventory references unknown item "${itemId}".`);
      }
      return total + weight;
    }, 0);
    if (carriedWeight2 > state2.capacity) {
      throw new Error(`${path}.inventory exceeds its carrying capacity.`);
    }
  }
  function parseRoomObjects(value, path) {
    const roomObjects = expectRecord2(value, path);
    return createRoomRecord((roomId) => parseItemArray2(roomObjects[roomId], `${path}.${roomId}`));
  }
  function parseDiggables2(value, path) {
    const diggables = expectRecord2(value, path);
    return createRoomRecord((roomId) => {
      const items = diggables[roomId];
      return items === null ? null : parseItemArray2(items, `${path}.${roomId}`);
    });
  }
  function parseRoomSnapshots(value, path) {
    const roomSnapshots = expectRecord2(value, path);
    return createRoomRecord((roomId) => {
      const snapshot = roomSnapshots[roomId];
      if (snapshot === null) {
        return null;
      }
      const rows = expectArray2(snapshot, `${path}.${roomId}`);
      if (rows.length === 0) {
        throw new Error(`${path}.${roomId} must contain at least one row.`);
      }
      return rows.map((row, index) => expectString2(row, `${path}.${roomId}[${String(index)}]`));
    });
  }
  function emptyRoomSnapshots() {
    return createRoomRecord(() => null);
  }
  function createRoomRecord(parseRoom2) {
    return {
      "dead-end": parseRoom2("dead-end"),
      "dirt-road": parseRoom2("dirt-road"),
      fork: parseRoom2("fork"),
      "northeast-road": parseRoom2("northeast-road"),
      "building-front": parseRoom2("building-front"),
      "southeast-road": parseRoom2("southeast-road"),
      "bear-hangout": parseRoom2("bear-hangout"),
    };
  }
  function parseItemArray2(value, path) {
    return expectArray2(value, path).map((itemId, index) => expectItemId2(itemId, `${path}[${String(index)}]`));
  }
  function parseJson(serialized, label) {
    try {
      return JSON.parse(serialized);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new Error(`The ${label} is not valid JSON: ${detail}`);
    }
  }
  function expectRecord2(value, path) {
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new Error(`${path} must be an object.`);
    }
    return value;
  }
  function expectArray2(value, path) {
    if (!Array.isArray(value)) {
      throw new Error(`${path} must be an array.`);
    }
    return value;
  }
  function expectString2(value, path) {
    if (typeof value !== "string") {
      throw new Error(`${path} must be a string.`);
    }
    return value;
  }
  function expectRoomId2(value, path) {
    if (typeof value !== "string" || !roomIds2.has(value)) {
      throw new Error(`${path} references an unknown room.`);
    }
    return value;
  }
  function expectNullableRoomId(value, path) {
    return value === null ? null : expectRoomId2(value, path);
  }
  function expectItemId2(value, path) {
    if (typeof value !== "string" || !itemIds2.has(value)) {
      throw new Error(`${path} references an unknown item.`);
    }
    return value;
  }
  function expectNullableDirection(value, path) {
    if (value === null) {
      return null;
    }
    if (typeof value !== "string" || !directions3.has(value)) {
      throw new Error(`${path} references an unknown direction.`);
    }
    return value;
  }
  function expectNonNegativeInteger(value, path) {
    if (!Number.isInteger(value) || value < 0) {
      throw new Error(`${path} must be a non-negative integer.`);
    }
    return value;
  }
  function expectPositiveInteger(value, path) {
    if (!Number.isInteger(value) || value <= 0) {
      throw new Error(`${path} must be a positive integer.`);
    }
    return value;
  }
  function expectScore(value, path) {
    const score = expectNonNegativeInteger(value, path);
    if (score > 90) {
      throw new Error(`${path} must not exceed 90.`);
    }
    return score;
  }
  function expectBoolean2(value, path) {
    if (typeof value !== "boolean") {
      throw new Error(`${path} must be a boolean.`);
    }
    return value;
  }
  function expectLifecycle(value, path) {
    if (value !== "playing" && value !== "dead") {
      throw new Error(`${path} must be "playing" or "dead".`);
    }
    return value;
  }

  // src/main.ts
  var statusRoom = requireElement("#status-room");
  var statusMode = requireElement("#status-mode");
  var statusTurn = requireElement("#status-turn");
  var statusScore = requireElement("#status-score");
  var map = requireElement("#map");
  var mapRows = requireElement("#map-rows");
  var locationMap = requireElement("#location-map");
  var locationRows = requireElement("#location-rows");
  var locationName = requireElement("#location-name");
  var mapRegion = requireElement("#map-region");
  var mapDescription = requireElement("#map-description");
  var roomDescription = requireElement("#room-description");
  var legend = requireElement("#legend");
  var inventory = requireElement("#inventory");
  var capacity = requireElement("#capacity");
  var actions = requireElement("#actions");
  var messages = requireElement("#messages");
  var speechToggleElement = document.querySelector("#speech-toggle");
  var restartLink = document.querySelector("#restart-link");
  if (!(speechToggleElement instanceof HTMLInputElement) || !(restartLink instanceof HTMLAnchorElement)) {
    throw new Error("The Dunnet interface could not be initialized.");
  }
  var speechToggle = speechToggleElement;
  var storage = null;
  var state = createGameState();
  var initialMessages = ["Your lamp is ready."];
  var speechEnabled = false;
  var openItemMenu = null;
  var openLocationTooltip = null;
  try {
    storage = window.localStorage;
  } catch (error) {
    initialMessages.push(`Local storage is unavailable. ${errorMessage(error)}`);
  }
  if (storage !== null) {
    try {
      const savedState = loadGameState(storage);
      if (savedState !== null) {
        state = savedState;
        initialMessages = [`Your previous game has been restored at ${createGameView(state).currentRoom.name}.`];
      }
    } catch (error) {
      initialMessages.push(`Local progress could not be restored. ${errorMessage(error)}`);
    }
    try {
      speechEnabled = loadSpeechPreference(storage);
    } catch (error) {
      initialMessages.push(`The read-aloud preference could not be restored. ${errorMessage(error)}`);
    }
  }
  speechToggle.checked = speechEnabled;
  render(createGameView(state, initialMessages));
  var speechAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  if (!speechAvailable) {
    speechToggle.disabled = true;
    speechToggle.parentElement?.setAttribute("title", "Text-to-speech is unavailable.");
  }
  if (speechAvailable && speechEnabled) {
    speak(createGameView(state).currentRoom.description);
  }
  speechToggle.addEventListener("change", () => {
    if (!speechToggle.checked) {
      window.speechSynthesis.cancel();
      persistSpeechPreference();
      return;
    }
    persistSpeechPreference();
    speak(createGameView(state).currentRoom.description);
  });
  restartLink.addEventListener("click", (event) => {
    event.preventDefault();
    if (
      !window.confirm(
        "Restart Dunnet from the Dead End? Your current progress will be lost, but the read-aloud preference will be kept.",
      )
    ) {
      return;
    }
    state = createGameState();
    const restartMessages = [
      "The adventure has restarted. You begin again at the Dead End.",
      createGameView(state).currentRoom.description,
    ];
    const saveError = persistGameState();
    if (saveError !== null) {
      restartMessages.push(saveError);
    }
    render(createGameView(state, restartMessages));
    speak(restartMessages.join(" "));
    actions.querySelector("button:not([aria-disabled='true'])")?.focus();
  });
  actions.addEventListener("click", (event) => {
    const button = resolveActionButton(event.target);
    if (button === null || isActionDisabled(button)) {
      return;
    }
    dispatchFromButton(button);
  });
  locationRows.addEventListener("click", (event) => {
    const button = resolveActionButton(event.target);
    if (button === null || button.dataset["itemId"] !== void 0 || isActionDisabled(button)) {
      return;
    }
    dispatchFromButton(button);
  });
  document.addEventListener("click", (event) => {
    if (openItemMenu === null) {
      return;
    }
    const target = event.target;
    if (target instanceof Node && (openItemMenu.menu.contains(target) || openItemMenu.anchor.contains(target))) {
      return;
    }
    closeItemMenu();
  });
  document.addEventListener("keydown", (event) => {
    if (openItemMenu === null) {
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      const anchor = openItemMenu.anchor;
      closeItemMenu();
      anchor.focus();
      return;
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") {
      return;
    }
    const menuItems = Array.from(openItemMenu.menu.querySelectorAll("button[data-command]"));
    if (menuItems.length === 0) {
      return;
    }
    event.preventDefault();
    const activeIndex =
      document.activeElement instanceof HTMLButtonElement ? menuItems.indexOf(document.activeElement) : -1;
    if (event.key === "Home") {
      menuItems[0]?.focus();
    } else if (event.key === "End") {
      menuItems[menuItems.length - 1]?.focus();
    } else if (event.key === "ArrowDown") {
      menuItems[(activeIndex + 1) % menuItems.length]?.focus();
    } else {
      menuItems[(activeIndex - 1 + menuItems.length) % menuItems.length]?.focus();
    }
  });
  window.addEventListener("resize", () => {
    closeItemMenu();
    closeLocationTooltip();
  });
  document.addEventListener(
    "scroll",
    (event) => {
      closeLocationTooltip();
      if (openItemMenu !== null && event.target instanceof Node && openItemMenu.menu.contains(event.target)) {
        return;
      }
      closeItemMenu();
    },
    true,
  );
  function dispatch(command, spokenAction) {
    const previousState = state;
    const action = createGameView(state).actions.find((viewAction) => viewAction.command === command);
    const result2 = dispatchCommand(state, command);
    state = result2.state;
    const saveError = persistGameState();
    const completedResult =
      saveError === null
        ? result2
        : {
            ...result2,
            messages: [...result2.messages, saveError],
          };
    const view = createGameView(completedResult);
    render(view);
    speak(
      createCommandNarration(
        action ?? {
          label: command,
          command,
          spokenAction,
          category: "utility",
          targetId: null,
          disabledReason: null,
        },
        previousState,
        completedResult,
      ),
    );
    const focusAction = selectFocusAction(view.actions, command);
    const enabledButtons = [
      ...Array.from(locationRows.querySelectorAll("button[data-command]:not([aria-disabled='true'])")),
      ...Array.from(actions.querySelectorAll("button[data-command]:not([aria-disabled='true'])")),
    ];
    const matchingButton = enabledButtons.find((button) => button.dataset["command"] === focusAction?.command);
    if (matchingButton !== void 0) {
      matchingButton.focus();
      return;
    }
    const targetId = focusAction?.targetId;
    const itemButton =
      targetId === null || targetId === void 0
        ? void 0
        : [
            ...Array.from(locationRows.querySelectorAll("button[data-item-id]")),
            ...Array.from(inventory.querySelectorAll("button[data-item-id]")),
          ].find((button) => button.dataset["itemId"] === targetId);
    (itemButton ?? enabledButtons[0])?.focus();
  }
  function render(view) {
    statusRoom.textContent = view.status.dead ? `${view.currentRoom.name} (dead)` : view.currentRoom.name;
    statusMode.textContent = view.status.mode;
    statusTurn.textContent = String(view.status.turn).padStart(3, "0");
    statusScore.textContent = `${String(view.status.score)} / ${String(view.status.maximumScore)}`;
    mapRegion.textContent = view.activeRegion;
    renderMinimap(view);
    locationName.textContent = view.currentRoom.name;
    renderLocation(view);
    locationMap.setAttribute(
      "aria-label",
      `Current location: ${view.currentRoom.name}. ${view.currentRoom.description}`,
    );
    map.setAttribute(
      "aria-label",
      `Discovered-location minimap. Current location: ${view.currentRoom.name}. Hover or focus a location marker to preview the layout from when you left it.`,
    );
    mapDescription.textContent = [
      `Current location: ${view.currentRoom.name}.`,
      `Region: ${view.activeRegion}.`,
      view.currentRoom.description,
    ].join(" ");
    roomDescription.textContent = view.currentRoom.description;
    renderLegend(view);
    renderInventory(view);
    renderActions(view);
    renderMessages(view);
  }
  function renderLegend(view) {
    const entries = view.legend.map((entry) => {
      const item = document.createElement("span");
      const glyph = document.createElement("b");
      glyph.textContent = entry.glyph;
      item.append(glyph, document.createTextNode(` ${entry.label}`));
      return item;
    });
    legend.replaceChildren(...entries);
  }
  function renderMinimap(view) {
    closeLocationTooltip();
    const markers = new Map(view.mapMarkers.map((marker) => [markerKey(marker.row, marker.column), marker]));
    const rows = view.mapRows.map((row, rowIndex) => {
      const line = document.createElement("span");
      line.className = "minimap-line";
      let plainText = "";
      const flushPlainText = () => {
        if (plainText.length > 0) {
          line.append(document.createTextNode(plainText));
          plainText = "";
        }
      };
      for (let column = 0; column < row.length; column += 1) {
        const marker = markers.get(markerKey(rowIndex, column));
        if (marker === void 0) {
          plainText += row.charAt(column);
          continue;
        }
        flushPlainText();
        line.append(createMinimapMarker(marker));
      }
      flushPlainText();
      return line;
    });
    mapRows.replaceChildren(...rows);
  }
  function createMinimapMarker(marker) {
    const element = document.createElement("span");
    element.className = "minimap-marker";
    element.dataset["roomId"] = marker.roomId;
    element.dataset["current"] = String(marker.current);
    element.tabIndex = 0;
    element.setAttribute("role", "img");
    element.setAttribute(
      "aria-label",
      marker.current
        ? `${marker.name}, current location. Hover or focus to preview this location.`
        : `${marker.name}, visited location. Hover or focus to preview the layout from when you left it.`,
    );
    element.textContent = marker.glyph;
    attachLocationPreview(element, marker);
    return element;
  }
  function markerKey(row, column) {
    return `${String(row)}:${String(column)}`;
  }
  function attachLocationPreview(anchor, preview) {
    anchor.addEventListener("mouseenter", () => {
      showLocationTooltip(anchor, preview);
    });
    anchor.addEventListener("mouseleave", () => {
      if (document.activeElement !== anchor) {
        closeLocationTooltip(anchor);
      }
    });
    anchor.addEventListener("focus", () => {
      showLocationTooltip(anchor, preview);
    });
    anchor.addEventListener("blur", () => {
      closeLocationTooltip(anchor);
    });
  }
  function showLocationTooltip(anchor, preview) {
    if (openLocationTooltip?.anchor === anchor) {
      return;
    }
    closeLocationTooltip();
    const tooltip = document.createElement("div");
    tooltip.className = preview.explored ? "location-tooltip" : "location-tooltip location-tooltip-fog";
    tooltip.id = "location-tooltip";
    tooltip.setAttribute("role", "tooltip");
    const art = document.createElement("pre");
    art.textContent = preview.tooltip;
    tooltip.append(art);
    document.body.append(tooltip);
    anchor.setAttribute("aria-describedby", tooltip.id);
    openLocationTooltip = { anchor, tooltip };
    positionLocationTooltip();
  }
  function positionLocationTooltip() {
    if (openLocationTooltip === null) {
      return;
    }
    const margin = 8;
    const anchorRect = openLocationTooltip.anchor.getBoundingClientRect();
    const tooltipRect = openLocationTooltip.tooltip.getBoundingClientRect();
    const left = Math.max(margin, Math.min(anchorRect.left, window.innerWidth - tooltipRect.width - margin));
    let top = anchorRect.bottom + 6;
    if (top + tooltipRect.height > window.innerHeight - margin) {
      top = Math.max(margin, anchorRect.top - tooltipRect.height - 6);
    }
    openLocationTooltip.tooltip.style.left = `${String(left)}px`;
    openLocationTooltip.tooltip.style.top = `${String(top)}px`;
  }
  function closeLocationTooltip(anchor) {
    if (openLocationTooltip === null || (anchor !== void 0 && openLocationTooltip.anchor !== anchor)) {
      return;
    }
    openLocationTooltip.anchor.removeAttribute("aria-describedby");
    openLocationTooltip.tooltip.remove();
    openLocationTooltip = null;
  }
  function renderInventory(view) {
    capacity.textContent = `Capacity: ${String(view.status.carriedWeight)} / ${String(view.status.capacity)} lb`;
    if (view.inventory.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-inventory";
      empty.textContent = "Empty";
      inventory.replaceChildren(empty);
      return;
    }
    const entries = view.inventory.map((item) => {
      const entry = document.createElement("li");
      const name = document.createElement("span");
      const weight = document.createElement("small");
      name.textContent = `${item.glyph} ${item.name}`;
      weight.textContent = `[${String(item.weight)} lb]`;
      if (item.actions.length === 0) {
        const staticEntry = document.createElement("span");
        staticEntry.className = "inventory-item-static";
        staticEntry.append(name, weight);
        entry.append(staticEntry);
        return entry;
      }
      const button = document.createElement("button");
      button.type = "button";
      button.className = "inventory-item-button";
      button.dataset["itemId"] = item.id;
      button.setAttribute("aria-haspopup", "menu");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", `${item.name}, ${String(item.weight)} lb. Choose an action.`);
      button.append(name, weight);
      button.addEventListener("click", () => {
        openItemMenuFor(button, item);
      });
      entry.append(button);
      return entry;
    });
    inventory.replaceChildren(...entries);
  }
  function renderActions(view) {
    const panelActions = selectActionPanelActions(view);
    const categories = ["movement", "object", "utility"];
    const categoryLabels = {
      movement: "Movement",
      object: "Items",
      utility: "Utilities",
    };
    const groups = categories.flatMap((category) => {
      const categoryActions = panelActions.filter((action) => action.category === category);
      if (categoryActions.length === 0) {
        return [];
      }
      const group = document.createElement("div");
      group.className = "action-group";
      const heading = document.createElement("h3");
      heading.textContent = categoryLabels[category];
      const buttons = document.createElement("div");
      buttons.className = "action-buttons";
      for (const action of categoryActions) {
        const button = document.createElement("button");
        setupActionButton(button, action, action.label);
        const label = document.createElement("span");
        label.textContent = action.label;
        button.append(label);
        if (action.disabledReason !== null) {
          const reason = document.createElement("small");
          reason.className = "action-reason";
          reason.textContent = action.disabledReason;
          button.append(reason);
        }
        buttons.append(button);
      }
      group.append(heading, buttons);
      return [group];
    });
    actions.replaceChildren(...groups);
  }
  function renderMessages(view) {
    const paragraphs = view.messages.map((message) => {
      const paragraph = document.createElement("p");
      paragraph.textContent = message;
      return paragraph;
    });
    if (paragraphs.length === 0) {
      const empty = document.createElement("p");
      empty.className = "muted-message";
      empty.textContent = "No new message.";
      paragraphs.push(empty);
    }
    messages.replaceChildren(...paragraphs);
  }
  function renderLocation(view) {
    closeItemMenu();
    const rows = view.locationSegments.map((row) => {
      const line = document.createElement("span");
      line.className = "location-line";
      for (const segment of row) {
        if (segment.kind === "text") {
          line.append(document.createTextNode(segment.text));
        } else if (segment.kind === "movement") {
          const button = document.createElement("button");
          button.className = "map-token movement-token";
          button.textContent = segment.text;
          setupActionButton(button, segment.action, segment.action.label);
          attachLocationPreview(button, segment.preview);
          line.append(button);
        } else {
          const button = document.createElement("button");
          button.className = "map-token item-token";
          button.textContent = segment.text;
          button.dataset["itemId"] = segment.itemId;
          button.setAttribute("aria-haspopup", "menu");
          button.setAttribute("aria-expanded", "false");
          button.setAttribute("aria-label", `${segment.name}. Choose an action.`);
          button.addEventListener("click", () => {
            openItemMenuFor(button, segment);
          });
          line.append(button);
        }
      }
      return line;
    });
    locationRows.replaceChildren(...rows);
  }
  function setupActionButton(button, action, accessibleName) {
    button.type = "button";
    button.dataset["command"] = action.command;
    button.dataset["spokenAction"] = action.spokenAction;
    if (action.disabledReason !== null) {
      button.setAttribute("aria-disabled", "true");
      button.title = action.disabledReason;
    }
    button.setAttribute(
      "aria-label",
      `${accessibleName}. Command: ${action.command}${action.disabledReason === null ? "" : `. ${action.disabledReason}`}`,
    );
  }
  function dispatchFromButton(button) {
    const command = button.dataset["command"];
    const spokenAction = button.dataset["spokenAction"];
    if (command !== void 0 && spokenAction !== void 0) {
      dispatch(command, spokenAction);
    }
  }
  function openItemMenuFor(anchor, item) {
    if (openItemMenu?.anchor === anchor) {
      closeItemMenu();
      return;
    }
    closeItemMenu();
    const menu = document.createElement("div");
    menu.className = "item-action-menu";
    menu.setAttribute("role", "menu");
    menu.setAttribute("aria-label", `Actions for ${item.name}`);
    const title = document.createElement("p");
    title.className = "item-action-title";
    title.textContent = item.name;
    menu.append(title);
    for (const action of item.actions) {
      const button = document.createElement("button");
      button.className = "item-action-button";
      button.setAttribute("role", "menuitem");
      setupActionButton(button, action, action.label);
      const label = document.createElement("span");
      label.textContent = action.label;
      button.append(label);
      if (action.disabledReason !== null) {
        const reason = document.createElement("small");
        reason.className = "action-reason";
        reason.textContent = action.disabledReason;
        button.append(reason);
      }
      button.addEventListener("click", () => {
        if (action.disabledReason !== null) {
          return;
        }
        closeItemMenu();
        dispatch(action.command, action.spokenAction);
      });
      menu.append(button);
    }
    document.body.append(menu);
    anchor.setAttribute("aria-expanded", "true");
    openItemMenu = { anchor, menu };
    positionItemMenu();
    menu.querySelector("button[data-command]")?.focus();
  }
  function positionItemMenu() {
    if (openItemMenu === null) {
      return;
    }
    const margin = 8;
    const anchorRect = openItemMenu.anchor.getBoundingClientRect();
    const menuRect = openItemMenu.menu.getBoundingClientRect();
    const left = Math.max(margin, Math.min(anchorRect.left, window.innerWidth - menuRect.width - margin));
    let top = anchorRect.bottom + 6;
    if (top + menuRect.height > window.innerHeight - margin) {
      top = Math.max(margin, anchorRect.top - menuRect.height - 6);
    }
    openItemMenu.menu.style.left = `${String(left)}px`;
    openItemMenu.menu.style.top = `${String(top)}px`;
  }
  function closeItemMenu() {
    if (openItemMenu === null) {
      return;
    }
    openItemMenu.menu.remove();
    openItemMenu.anchor.setAttribute("aria-expanded", "false");
    openItemMenu = null;
  }
  function speak(text) {
    if (!speechAvailable || !speechToggle.checked || text.length === 0) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }
  function persistGameState() {
    if (storage === null) {
      return "Local progress is unavailable, so this change cannot be remembered.";
    }
    try {
      saveGameState(storage, state);
      return null;
    } catch (error) {
      return `Local progress could not be saved. ${errorMessage(error)}`;
    }
  }
  function persistSpeechPreference() {
    if (storage === null) {
      render(createGameView(state, ["The read-aloud preference cannot be remembered."]));
      return;
    }
    try {
      saveSpeechPreference(storage, speechToggle.checked);
    } catch (error) {
      render(createGameView(state, [`The read-aloud preference could not be saved. ${errorMessage(error)}`]));
    }
  }
  function errorMessage(error) {
    return error instanceof Error ? error.message : String(error);
  }
  function requireElement(selector) {
    const element = document.querySelector(selector);
    if (!(element instanceof HTMLElement)) {
      throw new Error(`Missing interface element: ${selector}`);
    }
    return element;
  }
})();
