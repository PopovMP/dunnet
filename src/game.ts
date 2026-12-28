import {
  clueDefinitions,
  gameMessages,
  initialGameState,
  itemCategoryDefinitions,
  itemsByAlias,
  itemsById,
  questionDefinitions,
  regionAtmosphereByRegion,
  roomDefinitions,
  roomsById,
  unixCommandDefinitions,
} from "./data.ts";
import type { ClueRuleId } from "./data.ts";
import { recentMessageLimit } from "./types.ts";
import type {
  CommandResult,
  Direction,
  GameState,
  GameView,
  ItemCategory,
  ItemId,
  LocationItemSegment,
  LocationPreview,
  LocationRow,
  LocationSegment,
  MapMarker,
  RoomId,
  ViewHighlight,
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
const unixCommandIds = unixCommandDefinitions.map((command) => command.id);
const transferableUnixCommandIds = unixCommandIds.filter((command) => command !== "exit" && command !== "help");
type TreasureDestination = "chute" | "disposal" | "mail";
const eggTownRooms: readonly RoomId[] = [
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
];
const jarItemIds: readonly ItemId[] = ["paper", "diamond", "emerald", "license", "coins", "egg", "nitric", "glycerine"];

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
  board: "in",
  on: "in",
  out: "out",
  exit: "out",
  leave: "out",
  off: "out",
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

export function createGameState(random: () => number = () => 0.501): GameState {
  const randomValue = random();
  const eggRandomValue = random();
  if (!Number.isFinite(randomValue) || randomValue < 0 || randomValue >= 1) {
    throw new Error("The random source must return a finite number from 0 (inclusive) to 1 (exclusive).");
  }
  if (!Number.isFinite(eggRandomValue) || eggRandomValue < 0 || eggRandomValue >= 1) {
    throw new Error("The random source must return a finite number from 0 (inclusive) to 1 (exclusive).");
  }
  const eggRoom = eggTownRooms[Math.floor(eggRandomValue * eggTownRooms.length)];
  if (eggRoom === undefined) {
    throw new Error("Could not choose an egg room.");
  }
  let roomObjects = cloneRoomObjects(initialGameState.roomObjects);
  for (const room of roomDefinitions) {
    if (roomObjects[room.id].includes("egg")) {
      roomObjects = withRoomObjects(roomObjects, room.id, removeOne(roomObjects[room.id], "egg"));
    }
  }
  roomObjects = withRoomObjects(roomObjects, eggRoom, [...roomObjects[eggRoom], "egg"]);
  const questionOrder = questionDefinitions
    .filter((question) => question.id !== "fallback-question")
    .map((question) => question.id);
  for (let index = questionOrder.length - 1; index > 0; index -= 1) {
    const shuffleValue = random();
    if (!Number.isFinite(shuffleValue) || shuffleValue < 0 || shuffleValue >= 1) {
      throw new Error("The random source must return a finite number from 0 (inclusive) to 1 (exclusive).");
    }
    const swapIndex = Math.floor(shuffleValue * (index + 1));
    const current = questionOrder[index];
    const swapped = questionOrder[swapIndex];
    if (current !== undefined && swapped !== undefined) {
      questionOrder[index] = swapped;
      questionOrder[swapIndex] = current;
    }
  }
  return {
    currentRoom: initialGameState.currentRoom,
    previousRoom: null,
    lastMovement: null,
    visitedRooms: [initialGameState.currentRoom],
    inventory: [...initialGameState.inventory],
    roomObjects,
    diggables: cloneDiggables(initialGameState.diggables),
    roomSnapshots: createEmptyRoomSnapshots(),
    turn: initialGameState.turn,
    score: initialGameState.score,
    capacity: initialGameState.capacity,
    buildingGateOpen: initialGameState.buildingGateOpen,
    mazeWeightOnButton: initialGameState.mazeWeightOnButton,
    computerRepaired: initialGameState.computerRepaired,
    saunaLevel: initialGameState.saunaLevel,
    keyLevel: initialGameState.keyLevel,
    needsUrination: initialGameState.needsUrination,
    combination: 100 + Math.floor(randomValue * 900),
    pendingPrompt: null,
    ethernetConnected: initialGameState.ethernetConnected,
    mode: initialGameState.mode,
    loggedIn: initialGameState.loggedIn,
    unixDirectory: initialGameState.unixDirectory,
    uncompressed: initialGameState.uncompressed,
    sentUnixCommands: [...initialGameState.sentUnixCommands],
    ftpTransferType: initialGameState.ftpTransferType,
    ftpIdentity: initialGameState.ftpIdentity,
    floppyInserted: initialGameState.floppyInserted,
    combinationKnown: initialGameState.combinationKnown,
    inBus: initialGameState.inBus,
    mailRestricted: initialGameState.mailRestricted,
    holeOpen: initialGameState.holeOpen,
    blackLight: initialGameState.blackLight,
    jarContents: [...initialGameState.jarContents],
    endgame: initialGameState.endgame,
    questionOrder,
    currentQuestionId: initialGameState.currentQuestionId,
    messageHistory: [],
    discoveredClues: [],
    lifecycle: "playing",
  };
}

export function dispatchCommand(state: GameState, input: string, random: () => number = () => 0.501): CommandResult {
  return recordCommandOutput(state, dispatchCommandTransition(state, input, random));
}

function dispatchCommandTransition(state: GameState, input: string, random: () => number): CommandResult {
  const command = normalizeCommand(input);
  if (command.length === 0) {
    return result(state);
  }

  if (command === "restart" && state.lifecycle !== "playing") {
    return result(createGameState(random), [gameMessages.restart]);
  }

  if (state.lifecycle === "dead") {
    return result(state, [gameMessages.dead]);
  }
  if (state.lifecycle === "won") {
    return result(state, [gameMessages.won]);
  }

  const nextState: GameState = {
    ...state,
    turn: state.turn + 1,
  };

  if (state.pendingPrompt !== null) {
    return handlePrompt(nextState, command);
  }
  if (state.mode === "unix") {
    return handleUnixCommand(nextState, command);
  }
  if (state.mode === "ftp") {
    return handleFtpCommand(nextState, command);
  }
  if (state.mode === "dos") {
    return handleDosCommand(nextState, command);
  }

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
    return state.endgame
      ? result(nextState, [`Your endgame score is ${String(endgameScore(nextState))} out of a possible 110 points.`])
      : result(nextState, [`Your score is ${String(regularScore(nextState))} out of a possible 90 points.`]);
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
    return target === "all" ? takeAll(nextState) : take(nextState, target);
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
  if (verb === "press" || verb === "push" || verb === "switch" || verb === "flick") {
    return press(nextState, target);
  }
  if (verb === "climb") {
    return climb(nextState, target);
  }
  if (verb === "drive") {
    return result(nextState, [state.inBus ? gameMessages.drivingInstruction : gameMessages.notOnVehicle]);
  }
  if (verb === "swim") {
    return swim(nextState);
  }
  if (verb === "sleep" || verb === "lie") {
    return sleep(nextState);
  }
  if (verb === "urinate" || verb === "piss") {
    return urinate(nextState);
  }
  if (verb === "flush") {
    return flush(nextState);
  }
  if (verb === "eat") {
    return eat(nextState, target);
  }
  if (verb === "turn") {
    return turn(nextState, target, argumentWords.at(-1) ?? "");
  }
  if (verb === "break" || verb === "chop" || verb === "cut") {
    return breakObject(nextState, target);
  }
  if (verb === "put" || verb === "insert") {
    return put(nextState, argumentWords);
  }
  if (verb === "type") {
    return typeAtComputer(nextState);
  }
  if (verb === "reset") {
    return resetPc(nextState);
  }

  return result(nextState, [gameMessages.unknownCommand]);
}

function handlePrompt(state: GameState, command: string): CommandResult {
  const prompt = state.pendingPrompt;
  if (prompt === null) {
    throw new Error("Prompt handling requires a pending prompt.");
  }
  if (prompt.kind === "unix-login") {
    if (command === "cancel login") {
      return result(
        {
          ...state,
          pendingPrompt: null,
          mode: "dungeon",
        },
        [gameMessages.loginCancelled],
      );
    }
    if (prompt.field === "username") {
      const username = command.startsWith("login username ") ? command.slice("login username ".length) : "";
      if (username.length === 0) {
        return result(state, [gameMessages.promptActionRequired]);
      }
      return result(
        {
          ...state,
          pendingPrompt: { kind: "unix-login", field: "password", username },
        },
        [],
      );
    }
    const password = command.startsWith("login password ") ? command.slice("login password ".length) : "";
    if (password.length === 0) {
      return result(state, [gameMessages.promptActionRequired]);
    }
    if (prompt.username === "toukmond" && password === "robert") {
      return result(
        {
          ...state,
          pendingPrompt: null,
          loggedIn: true,
          mode: "unix",
          unixDirectory: { kind: "home" },
        },
        [gameMessages.unixWelcome],
      );
    }
    return result(
      {
        ...state,
        pendingPrompt: { kind: "unix-login", field: "username", username: null },
      },
      [gameMessages.loginIncorrect],
    );
  }
  if (prompt.kind === "ftp-login") {
    if (command === "cancel login") {
      return result(
        {
          ...state,
          pendingPrompt: null,
          mode: "unix",
        },
        [gameMessages.loginCancelled],
      );
    }
    if (prompt.field === "username") {
      const username = command.startsWith("ftp username ") ? command.slice("ftp username ".length) : "";
      if (username.length === 0) {
        return result(state, [gameMessages.promptActionRequired]);
      }
      if (username === "toukmond") {
        return result(state, [gameMessages.ftpToukmondDenied]);
      }
      return result(
        {
          ...state,
          pendingPrompt: { kind: "ftp-login", field: "password", username },
        },
        [],
      );
    }
    const identity = command.startsWith("ftp password ") ? command.slice("ftp password ".length) : "";
    if (identity.length === 0) {
      return result(state, [gameMessages.promptActionRequired]);
    }
    if (prompt.username !== "anonymous") {
      return result(
        {
          ...state,
          pendingPrompt: { kind: "ftp-login", field: "username", username: null },
        },
        [gameMessages.ftpLoginFailed],
      );
    }
    return result(
      {
        ...state,
        pendingPrompt: null,
        mode: "ftp",
        ftpIdentity: identity,
      },
      [gameMessages.ftpConnected],
    );
  }
  if (prompt.kind === "rlogin") {
    const password = command.startsWith("rlogin password ") ? command.slice("rlogin password ".length) : "";
    if (password.length === 0) {
      return command === "cancel login"
        ? result({ ...state, pendingPrompt: null }, [gameMessages.loginCancelled])
        : result(state, [gameMessages.promptActionRequired]);
    }
    if (password !== "worms") {
      return result({ ...state, pendingPrompt: null }, [gameMessages.loginIncorrect]);
    }
    return completeGammaRlogin(state);
  }
  if (prompt.kind === "question") {
    const match = /^answer (\d+)$/.exec(command);
    const question = getQuestion(prompt.questionId);
    const answerIndex = match === null ? -1 : Number(match[1]);
    const chosen = question.choices[answerIndex];
    if (chosen === undefined) {
      return result(state, [gameMessages.promptActionRequired]);
    }
    const accepted =
      prompt.questionId === "ftp-password" && state.ftpIdentity !== null ? [state.ftpIdentity] : question.answers;
    if (!accepted.includes(chosen.toLowerCase())) {
      return result(state, [gameMessages.incorrectAnswer]);
    }
    const direction: Direction = state.lastMovement === "south" ? "south" : "north";
    const destination = questionDestination(state.currentRoom, direction);
    const answered = enterRoom(
      {
        ...state,
        pendingPrompt: null,
        currentQuestionId: null,
      },
      destination,
      direction,
    );
    return {
      ...answered,
      messages: [gameMessages.correctAnswer, ...answered.messages],
    };
  }
  if (command.startsWith("digit ")) {
    const digit = command.slice("digit ".length);
    if (!/^\d$/.test(digit) || prompt.entered.length >= 3) {
      return result(state, [gameMessages.invalidCombinationDigit]);
    }
    return result(
      {
        ...state,
        pendingPrompt: {
          ...prompt,
          entered: `${prompt.entered}${digit}`,
        },
      },
      [],
    );
  }
  if (command === "clear combination") {
    return result(
      {
        ...state,
        pendingPrompt: { ...prompt, entered: "" },
      },
      [],
    );
  }
  if (command === "cancel combination") {
    return result({ ...state, pendingPrompt: null }, [gameMessages.combinationCancelled]);
  }
  if (command !== "submit combination") {
    return result(state, [gameMessages.promptActionRequired]);
  }
  if (prompt.entered.length !== 3) {
    return result(state, [gameMessages.combinationIncomplete]);
  }
  const withoutPrompt = { ...state, pendingPrompt: null };
  if (Number(prompt.entered) !== state.combination) {
    return result(withoutPrompt, [gameMessages.incorrectCombination]);
  }
  const entered = enterRoom(withoutPrompt, "gamma-computing-center", "west");
  return {
    ...entered,
    messages: [gameMessages.combinationOpened, ...entered.messages],
  };
}

export function runCommand(state: GameState, input: string): CommandResult {
  return dispatchCommand(state, input);
}

export function describeRoom(state: GameState): string {
  if (!isRoomIlluminated(state)) {
    return gameMessages.pitchDark;
  }

  const roomDescription = getRoom(state.currentRoom).description;
  if (state.currentRoom === "computer-room") {
    return `${roomDescription} ${state.computerRepaired ? gameMessages.computerRunning : gameMessages.computerStopped}`;
  }
  if (state.currentRoom === "sauna") {
    return `${roomDescription} ${saunaDescription(state.saunaLevel)}`;
  }
  if (state.currentRoom === "red-room") {
    return state.roomObjects["red-room"].includes("towel")
      ? roomDescription
      : `${roomDescription} ${gameMessages.holeRevealedDescription}`;
  }
  if (state.currentRoom === "bathroom" && state.roomObjects["urinal-room"].length > 0) {
    return `${roomDescription} ${gameMessages.urinalContentsPrefix}${state.roomObjects["urinal-room"]
      .map((itemId) => getItem(itemId).name)
      .join(", ")}.`;
  }
  if (state.currentRoom === "marine-life-area" && state.blackLight) {
    return `${roomDescription} ${gameMessages.blackLightDescription}`;
  }
  return state.inBus ? `${roomDescription} ${gameMessages.onBusDescription}` : roomDescription;
}

export function createGameView(result: CommandResult): GameView;
export function createGameView(state: GameState, messages?: readonly string[]): GameView;
export function createGameView(stateOrResult: GameState | CommandResult, messages: readonly string[] = []): GameView {
  const isResult = "state" in stateOrResult;
  const state = isResult ? stateOrResult.state : stateOrResult;
  const latestMessages = isResult ? stateOrResult.messages : messages;
  const viewMessages = isResult
    ? state.messageHistory
    : [...state.messageHistory, ...latestMessages].slice(-recentMessageLimit);
  const room = getRoom(state.currentRoom);
  const totalCarriedWeight = carriedWeight(state);
  const actions = createActions(state);
  const displayedMovementActions = displayMovementActions(state, actions);
  const locationSegments = createLocationSegments(state, actions);
  const locationRows = locationSegments.map((row) => row.map((segment) => segment.text).join(""));
  const minimap = createMinimap(state, locationRows);
  const atmosphere = regionAtmosphereByRegion.get(room.region);
  if (atmosphere === undefined) {
    throw new Error(`Region "${room.region}" is missing an atmosphere.`);
  }
  const blockedExits = displayedMovementActions.flatMap((action) =>
    action.category === "movement" && action.disabledReason !== null
      ? [{ label: action.label, reason: action.disabledReason }]
      : [],
  );
  const score = state.endgame ? endgameScore(state) : regularScore(state);
  const maximumScore = state.endgame ? 110 : 90;
  const scoredTreasures = scoredTreasureItems(state);

  return {
    currentRoom: {
      id: room.id,
      name: room.name,
      description: describeRoom(state),
    },
    activeRegion: room.region,
    atmosphere,
    locationHint: locationHintFor(state),
    blockedExits,
    locationRows,
    locationSegments,
    mapRows: minimap.rows,
    mapMarkers: minimap.markers,
    inventory: state.inventory.map((itemId) => {
      const item = getItem(itemId);
      return {
        id: item.id,
        glyph: item.glyph,
        name: item.name,
        weight: item.weight,
        category: item.category,
        categoryLabel: getItemCategory(item.category).label,
        contents:
          item.id === "jar"
            ? state.jarContents.map((itemId) => {
                const contained = getItem(itemId);
                return {
                  id: contained.id,
                  glyph: contained.glyph,
                  name: contained.name,
                  weight: contained.weight,
                };
              })
            : [],
        actions: actions.filter(
          (action) => action.category === "object" && action.targetScope === "inventory" && action.targetId === item.id,
        ),
      };
    }),
    actions,
    journal: state.discoveredClues.map((clueId) => {
      const clue = clueDefinitions.find((candidate) => candidate.id === clueId);
      if (clue === undefined) {
        throw new Error(`Unknown discovered clue "${clueId}".`);
      }
      return {
        id: clue.id,
        title: clue.title,
        text: formatClueText(clue.text, state),
      };
    }),
    status: {
      mode: state.mode === "unix" ? "Unix" : state.mode === "ftp" ? "FTP" : state.mode === "dos" ? "DOS" : "Dungeon",
      score,
      maximumScore,
      turn: state.turn,
      carriedWeight: totalCarriedWeight,
      capacity: state.capacity,
      dead: state.lifecycle === "dead",
      won: state.lifecycle === "won",
      treasuresScored: scoredTreasures.length,
      maximumTreasures: state.endgame ? 11 : 9,
    },
    highlights: isResult ? (stateOrResult.highlights ?? []) : state.lifecycle === "won" ? ["victory"] : [],
    victory:
      state.lifecycle === "won"
        ? {
            score,
            maximumScore: 110,
            treasures: scoredTreasures.map((item) => item.name),
            wizardPassword: gameMessages.wizardPassword,
          }
        : null,
    messages: [...viewMessages],
    latestMessages: [...latestMessages],
    prompt:
      state.pendingPrompt === null
        ? null
        : {
            kind: state.pendingPrompt.kind,
            title:
              state.pendingPrompt.kind === "combination"
                ? "Locked computing-center door"
                : state.pendingPrompt.kind === "unix-login"
                  ? "Pokey UNIX login"
                  : state.pendingPrompt.kind === "ftp-login"
                    ? "Gamma FTP login"
                    : state.pendingPrompt.kind === "question"
                      ? "Endgame question"
                      : "Gamma remote login",
            description:
              state.pendingPrompt.kind === "combination"
                ? "Enter the three-digit combination using the buttons below."
                : state.pendingPrompt.kind === "question"
                  ? getQuestion(state.pendingPrompt.questionId).question
                  : state.pendingPrompt.kind === "rlogin"
                    ? "Choose the remote password."
                    : state.pendingPrompt.field === "username"
                      ? "Choose a user name."
                      : "Choose a password or identity.",
            entered: state.pendingPrompt.kind === "combination" ? state.pendingPrompt.entered : "",
            progress: promptProgress(state),
          },
  };
}

function move(state: GameState, direction: Direction): CommandResult {
  if (!isRoomIlluminated(state)) {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      [gameMessages.deathByGrue],
    );
  }

  const room = getRoom(state.currentRoom);
  const nextRoom = room.exits[direction];
  if (nextRoom !== undefined) {
    if (nextRoom === state.currentRoom) {
      return result(state, [gameMessages.mazeLoop]);
    }
    if (state.inBus && !isTownRoom(nextRoom)) {
      return result(state, [gameMessages.busCannotGo]);
    }
    if (nextRoom === "fourth-vermont" && state.holeOpen) {
      if (state.inBus) {
        return result(
          {
            ...state,
            lifecycle: "dead",
          },
          [gameMessages.deathByBusHole],
        );
      }
      const fall = enterRoom(state, "vermont-station", direction);
      return {
        ...fall,
        messages: [gameMessages.fellThroughHole, ...fall.messages],
      };
    }
    if (state.inBus) {
      state = moveBus(state, nextRoom);
    }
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
      return enterRoom(state, "old-building-hallway", direction);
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
  if (room.id === "old-building-hallway" && direction === "north") {
    if (state.keyLevel > 0 && state.inventory.includes("key")) {
      return enterRoom(state, "meadow", direction);
    }
    return result(state, [gameMessages.meadowDoorLocked]);
  }
  if (room.id === "weight-room" && direction === "down") {
    return enterRoom(state, "maze-button-room", direction);
  }
  if (room.id === "maze-button-room") {
    if (direction === "northwest") {
      return state.mazeWeightOnButton
        ? enterRoom(state, "maze-northwest", direction)
        : result(state, [gameMessages.cannotGo]);
    }
    if (direction === "up") {
      return state.mazeWeightOnButton
        ? result(state, [gameMessages.cannotGo])
        : enterRoom(state, "weight-room", direction);
    }
  }
  if (room.id === "reception-area" && direction === "south") {
    if (state.saunaLevel === 3) {
      return result(
        {
          ...state,
          lifecycle: "dead",
        },
        [gameMessages.healthClubExplosion],
      );
    }
    return enterRoom(state, "health-club-front", direction);
  }
  if (
    (room.id === "lakefront-north" && (direction === "south" || direction === "in")) ||
    (room.id === "lakefront-south" && (direction === "north" || direction === "in"))
  ) {
    return swim(state);
  }
  if (room.id === "cave-entrance" && (direction === "south" || direction === "in")) {
    return {
      ...enterRoom(state, "misty-room", direction),
      messages: [
        gameMessages.caveCollapse,
        getRoom("misty-room").name,
        describeRoom({ ...state, currentRoom: "misty-room" }),
      ],
    };
  }
  if (room.id === "north-end-cave-passage" && direction === "west") {
    return result(
      {
        ...state,
        pendingPrompt: { kind: "combination", entered: "" },
      },
      [gameMessages.combinationPrompt],
    );
  }
  if (room.id === "red-room" && direction === "down") {
    if (roomHasObject(state, "towel")) {
      return result(state, [gameMessages.towelBlocksHole]);
    }
    return enterRoom(state, "long-hallway-middle", direction);
  }
  if (room.id === "treasure-room" && direction === "north") {
    return state.endgame
      ? enterRoom(state, "endgame-hallway-one", direction)
      : result(state, [gameMessages.endgameLocked]);
  }
  if (room.id === "main-maple" && direction === "northwest") {
    if (!state.inBus) {
      return result(state, [gameMessages.gateWontOpen]);
    }
    return enterRoom(moveBus(state, "museum-entrance"), "museum-entrance", direction);
  }
  if (room.id === "fifth-oaktree" && direction === "east") {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      state.inBus ? [gameMessages.deathByBusCliff] : [gameMessages.deathByCliff],
    );
  }
  if (isTownRoom(room.id) && direction === "in") {
    if (!roomHasObject(state, "bus")) {
      return result(state, [gameMessages.noBusHere]);
    }
    if (state.inBus) {
      return result(state, [gameMessages.alreadyInBus]);
    }
    if (!state.inventory.includes("license")) {
      return result(state, [gameMessages.noBusLicense]);
    }
    return result(
      {
        ...state,
        inBus: true,
        mailRestricted: true,
      },
      [gameMessages.boardedBus],
    );
  }
  if (isTownRoom(room.id) && direction === "out") {
    if (!state.inBus) {
      return result(state, [gameMessages.alreadyOffBus]);
    }
    return result({ ...state, inBus: false }, [gameMessages.leftBus]);
  }
  if (room.id === "classroom" && direction === "east") {
    return result(state, [gameMessages.classroomLocked]);
  }
  if (room.id === "vermont-station" && direction === "in") {
    return enterRoom(state, "museum-station", direction);
  }

  return result(state, [gameMessages.cannotGo]);
}

function enterRoom(state: GameState, roomId: RoomId, direction: Direction): CommandResult {
  const firstVisit = !state.visitedRooms.includes(roomId);
  const visitedRooms = firstVisit ? [...state.visitedRooms, roomId] : state.visitedRooms;
  const won = roomId === "winners-room" && endgameScore(state) === 110;
  let nextState: GameState = {
    ...state,
    currentRoom: roomId,
    previousRoom: state.currentRoom,
    lastMovement: direction,
    visitedRooms,
    roomSnapshots: {
      ...state.roomSnapshots,
      [state.currentRoom]: createLocationLines(state),
    },
    lifecycle: won ? "won" : state.lifecycle,
  };
  if (isQuestionRoom(roomId)) {
    const questionId = state.questionOrder[0] ?? "fallback-question";
    const questionOrder = state.questionOrder.length === 0 ? state.questionOrder : state.questionOrder.slice(1);
    nextState = {
      ...nextState,
      questionOrder,
      currentQuestionId: questionId,
      pendingPrompt: { kind: "question", questionId },
    };
    const messages = [
      getRoom(roomId).name,
      ...(firstVisit ? [gameMessages.firstVisit] : []),
      getQuestion(questionId).question,
    ];
    return result(nextState, messages);
  }
  let messages: string[] = [getRoom(roomId).name, describeRoom(nextState)];
  if (firstVisit) {
    messages.push(gameMessages.firstVisit);
  }
  if (roomId === "sauna" && nextState.saunaLevel === 3) {
    const melted = meltSaunaItems(nextState);
    nextState = melted.state;
    messages = [...messages, ...melted.messages];
  }
  if (won) {
    messages.push(gameMessages.won);
  }
  return result(nextState, messages);
}

function createLocationLines(state: GameState): readonly string[] {
  return createLocationSegments(state, createActions(state)).map((row) => row.map((segment) => segment.text).join(""));
}

function take(state: GameState, target: string): CommandResult {
  if (state.inBus) {
    return result(state, [gameMessages.cannotTakeOnBus]);
  }
  if (target.length === 0) {
    return result(state, [gameMessages.mustSupplyObject]);
  }

  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (state.inventory.includes("jar") && state.jarContents.includes(item.id)) {
    return result(
      {
        ...state,
        inventory: [...state.inventory, item.id],
        jarContents: removeOne(state.jarContents, item.id),
      },
      [gameMessages.jarRemoved],
    );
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

  const takeMessage = gameMessages.taken.replace("{item}", item.name.toLowerCase());
  const messages =
    item.id === "towel" && state.currentRoom === "red-room"
      ? [takeMessage, gameMessages.towelRevealsHole]
      : [takeMessage];
  const nextState: GameState = {
    ...state,
    inventory: [...state.inventory, item.id],
    mazeWeightOnButton: item.id === "weight" ? false : state.mazeWeightOnButton,
    roomObjects: withRoomObjects(
      state.roomObjects,
      state.currentRoom,
      removeOne(state.roomObjects[state.currentRoom], item.id),
    ),
  };
  return result(
    {
      ...nextState,
      score: regularScore(nextState),
    },
    messages,
  );
}

function takeAll(state: GameState): CommandResult {
  if (state.inBus) {
    return result(state, [gameMessages.cannotTakeOnBus]);
  }
  let current = state;
  const messages: string[] = [];
  for (const itemId of state.roomObjects[state.currentRoom]) {
    const item = getItem(itemId);
    if (!item.portable) {
      continue;
    }
    const taken = take(current, primaryAlias(itemId));
    current = taken.state;
    messages.push(...taken.messages);
  }
  return result(current, messages.length > 0 ? messages : [gameMessages.nothingToTake]);
}

function drop(state: GameState, target: string): CommandResult {
  if (state.inBus) {
    return result(state, [gameMessages.cannotDropOnBus]);
  }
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

function dropCarriedItem(state: GameState, itemId: ItemId, weightOnMazeButton = false): CommandResult {
  const withoutItem = removeOne(state.inventory, itemId);
  const roomObjects = [...state.roomObjects[state.currentRoom], itemId];
  if (itemId === "jar" && state.jarContents.includes("nitric") && state.jarContents.includes("glycerine")) {
    const exploded: GameState = {
      ...state,
      inventory: withoutItem,
      jarContents: [],
      roomObjects: withRoomObjects(state.roomObjects, state.currentRoom, removeOne(roomObjects, "jar")),
      holeOpen: state.holeOpen || state.currentRoom === "fourth-vermont",
    };
    if (state.currentRoom === "fourth-vermont") {
      const fall = enterRoom(exploded, "vermont-station", "down");
      return {
        ...fall,
        messages: [gameMessages.jarExploded, gameMessages.fellThroughHole, ...fall.messages],
      };
    }
    return result(exploded, [gameMessages.jarExploded]);
  }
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

  let droppedRoomObjects = withRoomObjects(state.roomObjects, state.currentRoom, roomObjects);
  let jarContents = state.jarContents;
  const spillsJarContents = itemId === "jar" && jarContents.length > 0;
  const messages = spillsJarContents
    ? []
    : [gameMessages.dropped.replace("{item}", getItem(itemId).name.toLowerCase())];
  if (itemId === "weight" && weightOnMazeButton) {
    messages.push(gameMessages.mazePassageOpened);
  }
  if (spillsJarContents) {
    const detached = detachJarContents(state, droppedRoomObjects, state.currentRoom);
    droppedRoomObjects = detached.roomObjects;
    jarContents = detached.jarContents;
    messages.push(gameMessages.jarContentsSpilled);
  }
  const droppedState: GameState = {
    ...state,
    inventory: withoutItem,
    mazeWeightOnButton: itemId === "weight" ? weightOnMazeButton : state.mazeWeightOnButton,
    roomObjects: droppedRoomObjects,
    jarContents,
  };
  return result(
    {
      ...droppedState,
      score: regularScore(droppedState),
    },
    messages,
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

function press(state: GameState, target: string): CommandResult {
  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!visibleItems(state).includes(item.id)) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (item.id === "button") {
    return result(state, [gameMessages.mazeButtonPressed]);
  }
  if (item.id === "switch") {
    const blackLight = !state.blackLight;
    return result(
      {
        ...state,
        blackLight,
      },
      [blackLight ? gameMessages.blackLightOn : gameMessages.blackLightOff],
    );
  }
  return result(state, [gameMessages.cannotPress]);
}

function swim(state: GameState): CommandResult {
  if (state.currentRoom !== "lakefront-north" && state.currentRoom !== "lakefront-south") {
    return result(state, [gameMessages.noWater]);
  }
  if (!state.inventory.includes("life-preserver")) {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      [gameMessages.deathByDrowning],
    );
  }
  return enterRoom(state, state.currentRoom === "lakefront-north" ? "lakefront-south" : "lakefront-north", "in");
}

function climb(state: GameState, target: string): CommandResult {
  const item = target.length === 0 ? itemsByAlias.get("tree") : itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!visibleItems(state).includes(item.id)) {
    return result(state, [item.id === "trees" ? gameMessages.nothingToClimb : gameMessages.nothingHere]);
  }
  return item.id === "trees" ? result(state, [gameMessages.climbTree]) : result(state, [gameMessages.cannotClimb]);
}

function sleep(state: GameState): CommandResult {
  if (state.currentRoom !== "bedroom") {
    return result(state, [gameMessages.cannotSleepHere]);
  }
  return result(
    {
      ...state,
      needsUrination: true,
    },
    [gameMessages.caveDream],
  );
}

function urinate(state: GameState): CommandResult {
  if (state.currentRoom !== "bathroom") {
    return result(state, [gameMessages.cannotUrinateHere]);
  }
  if (!state.needsUrination) {
    return result(state, [gameMessages.noUrinationNeeded]);
  }
  return result(
    {
      ...state,
      needsUrination: false,
      roomObjects: withRoomObjects(state.roomObjects, "urinal-room", [...state.roomObjects["urinal-room"], "urine"]),
    },
    [gameMessages.urinationComplete],
  );
}

function flush(state: GameState): CommandResult {
  if (state.currentRoom !== "bathroom") {
    return result(state, [gameMessages.nothingToFlush]);
  }
  const contents = state.roomObjects["urinal-room"];
  const roomObjects: GameState["roomObjects"] = {
    ...withRoomObjects(state.roomObjects, "urinal-room", []),
    "treasure-room": [...state.roomObjects["treasure-room"], ...contents],
  };
  const nextState: GameState = {
    ...state,
    roomObjects,
    score: regularScore({ ...state, roomObjects }),
  };
  const messages = [gameMessages.flushed];
  if (contents.includes("urine")) {
    messages.push(gameMessages.scoreResetByUrine);
  } else if (nextState.score > state.score) {
    messages.push(`Your score is now ${String(nextState.score)} out of 90.`);
  }
  return result(nextState, messages);
}

function eat(state: GameState, target: string): CommandResult {
  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!state.inventory.includes(item.id)) {
    return result(state, [gameMessages.notCarrying]);
  }
  if (item.id !== "food") {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      [gameMessages.deathByChoking],
    );
  }
  return result(
    {
      ...state,
      inventory: removeOne(state.inventory, "food"),
    },
    [gameMessages.foodEaten],
  );
}

function turn(state: GameState, target: string, direction: string): CommandResult {
  const dial = itemsByAlias.get(target.replace(/\s+(?:clockwise|counterclockwise)$/, ""));
  if (dial === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!visibleItems(state).includes(dial.id)) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (dial.id !== "dial") {
    return result(state, [gameMessages.cannotTurn]);
  }
  if (direction !== "clockwise" && direction !== "counterclockwise") {
    return result(state, [gameMessages.turnDirectionRequired]);
  }
  if (direction === "counterclockwise" && state.saunaLevel === 0) {
    return result(state, [gameMessages.dialAtMinimum]);
  }

  const saunaLevel = state.saunaLevel + (direction === "clockwise" ? 1 : -1);
  const nextState: GameState = {
    ...state,
    saunaLevel,
    lifecycle: saunaLevel === 4 ? "dead" : state.lifecycle,
  };
  return applySaunaEffects(nextState, saunaLevel);
}

function applySaunaEffects(state: GameState, saunaLevel: number): CommandResult {
  if (saunaLevel !== 3) {
    return result(state, [saunaHeatMessage(saunaLevel)]);
  }
  const melted = meltSaunaItems(state);
  return result(melted.state, [saunaHeatMessage(saunaLevel), ...melted.messages]);
}

function meltSaunaItems(state: GameState): { readonly state: GameState; readonly messages: readonly string[] } {
  let nextState = state;
  const messages: string[] = [];
  if (state.inventory.includes("rms")) {
    nextState = {
      ...nextState,
      inventory: [...removeOne(nextState.inventory, "rms"), "diamond"],
    };
    messages.push(gameMessages.rmsMelted);
  } else if (state.roomObjects[state.currentRoom].includes("rms")) {
    nextState = {
      ...nextState,
      roomObjects: withRoomObjects(nextState.roomObjects, state.currentRoom, [
        ...removeOne(nextState.roomObjects[state.currentRoom], "rms"),
        "diamond",
      ]),
    };
    messages.push(gameMessages.rmsMelted);
  }
  if (state.inventory.includes("floppy")) {
    nextState = {
      ...nextState,
      inventory: removeOne(nextState.inventory, "floppy"),
    };
    messages.push(gameMessages.floppyMelted);
  } else if (state.roomObjects[state.currentRoom].includes("floppy")) {
    nextState = {
      ...nextState,
      roomObjects: withRoomObjects(
        nextState.roomObjects,
        state.currentRoom,
        removeOne(nextState.roomObjects[state.currentRoom], "floppy"),
      ),
    };
    messages.push(gameMessages.floppyMelted);
  }
  return { state: nextState, messages };
}

function put(state: GameState, argumentWords: readonly string[]): CommandResult {
  const connectorIndex = argumentWords.findIndex((word) => ["in", "into", "on", "onto"].includes(word));
  if (connectorIndex < 1 || connectorIndex === argumentWords.length - 1) {
    return result(state, [gameMessages.putIndirectRequired]);
  }
  const object = itemsByAlias.get(resolveTarget(argumentWords.slice(0, connectorIndex)));
  if (object === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (!state.inventory.includes(object.id)) {
    return result(state, [gameMessages.notCarrying]);
  }
  const destinationName = resolveTarget(argumentWords.slice(connectorIndex + 1));
  const destination = itemsByAlias.get(destinationName);
  if (destination === undefined) {
    return result(state, [gameMessages.unknownIndirectObject]);
  }
  const destinationId: ItemId =
    destination.id === "computer" && state.currentRoom === "pc-area" ? "pc" : destination.id;
  if (!visibleItems(state).includes(destinationId)) {
    return result(state, [gameMessages.indirectObjectMissing]);
  }
  if (destinationId === "mail" && state.currentRoom === "post-office") {
    if (state.mailRestricted) {
      return result(state, [gameMessages.mailLocked]);
    }
    return depositTreasure(state, object.id, "mail");
  }
  if (
    object.id === "cpu" &&
    destinationId === "computer" &&
    state.currentRoom === "computer-room" &&
    !state.computerRepaired
  ) {
    return result(
      {
        ...state,
        inventory: removeOne(state.inventory, "cpu"),
        computerRepaired: true,
      },
      [gameMessages.computerRepaired],
    );
  }
  if (object.id === "weight" && destinationId === "button" && state.currentRoom === "maze-button-room") {
    return dropCarriedItem(state, "weight", true);
  }
  if (destinationId === "chute" && state.currentRoom === "cave-entrance") {
    return depositTreasure(state, object.id, "chute");
  }
  if (destinationId === "disposal" && state.currentRoom === "north-end-tunnel") {
    return depositTreasure(state, object.id, "disposal");
  }
  if (destinationId === "urinal" && state.currentRoom === "bathroom") {
    let roomObjects = withRoomObjects(state.roomObjects, "urinal-room", [
      ...state.roomObjects["urinal-room"],
      object.id,
    ]);
    let jarContents = state.jarContents;
    if (object.id === "jar" && jarContents.length > 0) {
      const detached = detachJarContents(state, roomObjects, "urinal-room");
      roomObjects = detached.roomObjects;
      jarContents = detached.jarContents;
    }
    return result(
      {
        ...state,
        inventory: removeOne(state.inventory, object.id),
        roomObjects,
        jarContents,
      },
      [gameMessages.objectInUrinal],
    );
  }
  if (destinationId === "box" && state.currentRoom === "stair-landing") {
    if (object.id !== "key") {
      return result(state, [gameMessages.cannotUpgradeWithObject]);
    }
    return result(
      {
        ...state,
        inventory: removeOne(state.inventory, "key"),
        keyLevel: state.keyLevel + 1,
        roomObjects: {
          ...withRoomObjects(state.roomObjects, "stair-landing", removeOne(state.roomObjects["stair-landing"], "box")),
          "computer-room": [...state.roomObjects["computer-room"], "key"],
        },
      },
      [gameMessages.keyUpgraded],
    );
  }
  if (destinationId === "pc" && state.currentRoom === "pc-area") {
    if (object.id !== "floppy") {
      return result(state, [gameMessages.pcRejectsObject]);
    }
    return result(
      {
        ...state,
        inventory: removeOne(state.inventory, "floppy"),
        floppyInserted: true,
      },
      [gameMessages.floppyInserted],
    );
  }
  if (destinationId === "jar" && state.inventory.includes("jar")) {
    if (!jarItemIds.includes(object.id)) {
      return result(state, [gameMessages.jarDoesNotFit]);
    }
    return result(
      {
        ...state,
        inventory: removeOne(state.inventory, object.id),
        jarContents: [...state.jarContents, object.id],
      },
      [gameMessages.jarItemAdded],
    );
  }
  return result(state, [gameMessages.cannotCombine]);
}

function depositTreasure(state: GameState, itemId: ItemId, destination: TreasureDestination): CommandResult {
  let roomObjects = withRoomObjects(state.roomObjects, "treasure-room", [
    ...state.roomObjects["treasure-room"],
    itemId,
  ]);
  let jarContents = state.jarContents;
  if (itemId === "jar" && jarContents.length > 0) {
    const detached = detachJarContents(state, roomObjects, "treasure-room");
    roomObjects = detached.roomObjects;
    jarContents = detached.jarContents;
  }
  const nextState: GameState = {
    ...state,
    inventory: removeOne(state.inventory, itemId),
    roomObjects,
    jarContents,
  };
  const scoredState: GameState = {
    ...nextState,
    score: regularScore(nextState),
  };
  const depositMessage =
    destination === "disposal"
      ? gameMessages.treasureDisposed
      : destination === "mail"
        ? gameMessages.treasureMailed
        : gameMessages.treasureDeposited;
  return result(
    scoredState,
    scoredState.score > state.score
      ? [`${depositMessage} Your score is now ${String(scoredState.score)} out of 90.`]
      : [depositMessage],
  );
}

function unixCommandVerb(command: string): string | null {
  const verb = command.split(" ")[0] ?? "";
  if (verb === "quit") {
    return "exit";
  }
  return unixCommandIds.includes(verb) ? verb : null;
}

function isUnixCommandTransferred(state: GameState, command: string): boolean {
  const verb = unixCommandVerb(command);
  return verb !== null && verb !== "exit" && verb !== "help" && state.sentUnixCommands.includes(verb);
}

function typeAtComputer(state: GameState): CommandResult {
  if (state.currentRoom !== "computer-room") {
    return result(state, [gameMessages.nothingToTypeOn]);
  }
  if (!state.computerRepaired) {
    return result(state, [gameMessages.computerHasNoCpu]);
  }
  return result(
    {
      ...state,
      mode: "unix",
      pendingPrompt: state.loggedIn ? null : { kind: "unix-login", field: "username", username: null },
    },
    state.loggedIn ? [gameMessages.unixPrompt] : [gameMessages.unixLogin],
  );
}

function handleUnixCommand(state: GameState, command: string): CommandResult {
  if (isUnixCommandTransferred(state, command)) {
    return result(state, [gameMessages.commandTransferred]);
  }
  if (command === "exit" || command === "quit") {
    return result(
      {
        ...state,
        mode: "dungeon",
        pendingPrompt: null,
      },
      [gameMessages.unixExit],
    );
  }
  if (command === "pwd") {
    return result(state, [unixPath(state.unixDirectory)]);
  }
  if (command === "ls") {
    return result(state, [unixListing(state)]);
  }
  if (command === "help") {
    return result(state, [gameMessages.unixHelp]);
  }
  if (command.startsWith("cd ")) {
    const directory = command.slice("cd ".length);
    if (directory === "root") {
      return result({ ...state, unixDirectory: { kind: "root" } }, [unixPath({ kind: "root" })]);
    }
    if (directory === "usr") {
      return result({ ...state, unixDirectory: { kind: "usr" } }, [unixPath({ kind: "usr" })]);
    }
    if (directory === "home") {
      return result({ ...state, unixDirectory: { kind: "home" } }, [unixPath({ kind: "home" })]);
    }
    if (directory === "rooms") {
      return result({ ...state, unixDirectory: { kind: "rooms" } }, [unixPath({ kind: "rooms" })]);
    }
    const roomId = directory.slice("room ".length);
    if (
      directory.startsWith("room ") &&
      state.visitedRooms.includes(roomId as RoomId) &&
      roomsById.has(roomId as RoomId)
    ) {
      return result(
        {
          ...state,
          unixDirectory: { kind: "room", roomId: roomId as RoomId },
        },
        [unixPath({ kind: "room", roomId: roomId as RoomId })],
      );
    }
    return result(state, [gameMessages.noSuchDirectory]);
  }
  if (command === "cat description") {
    return state.unixDirectory.kind === "room"
      ? result(state, [getRoom(state.unixDirectory.roomId).description])
      : result(state, [gameMessages.fileNotFound]);
  }
  if (command === "cat paper.o" || command === "cat paper.o.z") {
    return state.unixDirectory.kind === "home"
      ? result(state, [state.uncompressed ? gameMessages.paperAscii : gameMessages.asciiFilesOnly])
      : result(state, [gameMessages.fileNotFound]);
  }
  if (command === "uncompress paper.o" || command === "uncompress paper.o.z") {
    if (state.unixDirectory.kind !== "home" || state.uncompressed) {
      return result(state, [gameMessages.uncompressFailed]);
    }
    return result(
      {
        ...state,
        uncompressed: true,
        inventory: [...state.inventory, "paper"],
      },
      [gameMessages.paperRecovered],
    );
  }
  if (command === "ftp gamma") {
    if (!state.ethernetConnected) {
      return result(state, [gameMessages.hostNotResponding]);
    }
    return result(
      {
        ...state,
        mode: "ftp",
        pendingPrompt: { kind: "ftp-login", field: "username", username: null },
      },
      [gameMessages.ftpGreeting],
    );
  }
  if (command === "rlogin gamma") {
    if (!state.ethernetConnected) {
      return result(state, [gameMessages.hostNotResponding]);
    }
    return result(
      {
        ...state,
        pendingPrompt: { kind: "rlogin" },
      },
      [gameMessages.rloginPrompt],
    );
  }
  if (command === "rlogin endgame") {
    if (regularScore(state) < 90) {
      return result(state, [gameMessages.notEnoughPoints]);
    }
    const entered = enterRoom(
      {
        ...state,
        mode: "dungeon",
        pendingPrompt: null,
        endgame: true,
        roomObjects: withRoomObjects(state.roomObjects, "endgame-treasure-room", ["bill"]),
      },
      "treasure-room",
      "in",
    );
    return {
      ...entered,
      messages: [gameMessages.endgameWelcome, ...entered.messages],
    };
  }
  return state.sentUnixCommands.includes(command)
    ? result(state, [gameMessages.commandTransferred])
    : result(state, [gameMessages.unixCommandNotFound]);
}

function completeGammaRlogin(state: GameState): CommandResult {
  const transferredItems = [...state.inventory, ...(state.inventory.includes("jar") ? state.jarContents : [])];
  const transferred = enterRoom(
    {
      ...state,
      mode: "dungeon",
      pendingPrompt: null,
      inventory: [],
      jarContents: [],
      roomObjects: withRoomObjects(state.roomObjects, "computer-room", [
        ...state.roomObjects["computer-room"],
        ...transferredItems,
      ]),
    },
    "receiving-room",
    "in",
  );
  return {
    ...transferred,
    messages: [gameMessages.rloginGamma, ...transferred.messages],
  };
}

function handleFtpCommand(state: GameState, command: string): CommandResult {
  if (command === "quit" || command === "exit") {
    return result(
      {
        ...state,
        mode: "unix",
      },
      [gameMessages.ftpExit],
    );
  }
  if (command === "binary" || command === "type binary") {
    return result({ ...state, ftpTransferType: "binary" }, [gameMessages.ftpBinary]);
  }
  if (command === "ascii" || command === "type ascii") {
    return result({ ...state, ftpTransferType: "ascii" }, [gameMessages.ftpAscii]);
  }
  if (command === "help") {
    return result(state, [gameMessages.ftpHelp]);
  }
  if (command.startsWith("send command ")) {
    const commandName = command.slice("send command ".length);
    if (
      !transferableUnixCommandIds.some((candidate) => candidate === commandName) ||
      state.sentUnixCommands.includes(commandName)
    ) {
      return result(state, [gameMessages.fileNotFound]);
    }
    return result(
      {
        ...state,
        sentUnixCommands: [...state.sentUnixCommands, commandName],
      },
      [gameMessages.transferComplete],
    );
  }
  if (command.startsWith("send ")) {
    const item = itemsByAlias.get(command.slice("send ".length));
    if (item === undefined || !state.inventory.includes(item.id)) {
      return result(state, [gameMessages.fileNotFound]);
    }
    const additions: ItemId[] = [];
    if (state.ftpTransferType === "binary") {
      additions.push(item.id);
      if (item.id === "jar") {
        additions.push(...state.jarContents);
      }
    } else if (!state.roomObjects["receiving-room"].includes("protoplasm")) {
      additions.push("protoplasm");
    }
    return result(
      {
        ...state,
        inventory: removeOne(state.inventory, item.id),
        jarContents: item.id === "jar" ? [] : state.jarContents,
        roomObjects: withRoomObjects(state.roomObjects, "receiving-room", [
          ...state.roomObjects["receiving-room"],
          ...additions,
        ]),
      },
      [gameMessages.transferComplete],
    );
  }
  return result(state, [gameMessages.ftpCommandNotFound]);
}

function handleDosCommand(state: GameState, command: string): CommandResult {
  if (command === "exit" || command === "quit") {
    return result({ ...state, mode: "dungeon" }, [gameMessages.dosExit]);
  }
  if (command === "dir" || command === "dir \\") {
    return result(state, [gameMessages.dosDirectory]);
  }
  if (command === "type foo.txt") {
    return result(
      {
        ...state,
        combinationKnown: true,
      },
      [gameMessages.dosCombination.replace("{combination}", String(state.combination))],
    );
  }
  if (command === "type command.com") {
    return result(state, [gameMessages.dosBinary]);
  }
  if (command.startsWith("type ")) {
    return result(state, [gameMessages.dosFileNotFound.replace("{file}", command.slice(5).toUpperCase())]);
  }
  if (command === "type") {
    return result(state, [gameMessages.dosFileRequired]);
  }
  return result(state, [gameMessages.dosCommandNotFound]);
}

function resetPc(state: GameState): CommandResult {
  if (state.currentRoom !== "pc-area") {
    return result(state, [gameMessages.operationNotApplicable]);
  }
  if (!state.floppyInserted) {
    return result(state, [gameMessages.pcNoDisk]);
  }
  return result(
    {
      ...state,
      mode: "dos",
    },
    [gameMessages.dosBoot, gameMessages.dosDirectory],
  );
}

function unixPath(directory: GameState["unixDirectory"]): string {
  if (directory.kind === "root") {
    return "/";
  }
  if (directory.kind === "usr") {
    return "/usr";
  }
  if (directory.kind === "home") {
    return "/usr/toukmond";
  }
  if (directory.kind === "rooms") {
    return "/rooms";
  }
  return `/rooms/${getRoom(directory.roomId).id}`;
}

function unixListing(state: GameState): string {
  if (state.unixDirectory.kind === "root") {
    return "drwxr-xr-x usr\ndrwxr-xr-x rooms";
  }
  if (state.unixDirectory.kind === "usr") {
    return "drwxr-xr-x toukmond";
  }
  if (state.unixDirectory.kind === "rooms") {
    return state.visitedRooms.map((roomId) => getRoom(roomId).id).join("\n");
  }
  if (state.unixDirectory.kind === "room") {
    return [
      "description",
      ...state.roomObjects[state.unixDirectory.roomId]
        .filter((itemId) => getItem(itemId).portable)
        .map((itemId) => getItem(itemId).unixFile ?? `${primaryAlias(itemId)}.o`),
    ].join("\n");
  }
  const commands = unixCommandIds.filter((command) => !state.sentUnixCommands.includes(command));
  return [
    ...commands.map((command) => `-rwxr-xr-x ${command}`),
    state.uncompressed ? "" : "-rwxr-xr-x paper.o.Z",
    ...state.inventory.map((itemId) => `-rw-r--r-- ${getItem(itemId).unixFile ?? `${primaryAlias(itemId)}.o`}`),
  ]
    .filter((line) => line.length > 0)
    .join("\n");
}

function breakObject(state: GameState, target: string): CommandResult {
  if (!state.inventory.includes("axe")) {
    return result(state, [gameMessages.noAxe]);
  }
  const item = itemsByAlias.get(target);
  if (item === undefined) {
    return result(state, [gameMessages.unknownObject]);
  }
  if (state.inventory.includes(item.id)) {
    return result(
      {
        ...state,
        lifecycle: "dead",
      },
      [gameMessages.deathByAxe],
    );
  }
  if (!visibleItems(state).includes(item.id)) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (item.id === "cable" && state.currentRoom === "gamma-computing-center") {
    const retainedInventory = state.inventory.includes("key") ? (["key"] as ItemId[]) : [];
    const gammaItems = state.inventory.filter((itemId) => itemId !== "key");
    let gammaObjects = withRoomObjects(state.roomObjects, "gamma-computing-center", [
      ...state.roomObjects["gamma-computing-center"],
      ...gammaItems,
    ]);
    let jarContents = state.jarContents;
    if (state.inventory.includes("jar") && jarContents.length > 0) {
      const detached = detachJarContents(state, gammaObjects, "gamma-computing-center");
      gammaObjects = detached.roomObjects;
      jarContents = detached.jarContents;
    }
    const transition = enterRoom(
      {
        ...state,
        inventory: retainedInventory,
        jarContents,
        ethernetConnected: false,
        roomObjects: gammaObjects,
      },
      "computer-room",
      "east",
    );
    return {
      ...transition,
      messages: [gameMessages.cableBroken, ...transition.messages],
    };
  }
  if (item.portable) {
    const brokenState: GameState = {
      ...state,
      roomObjects: withRoomObjects(
        state.roomObjects,
        state.currentRoom,
        removeOne(state.roomObjects[state.currentRoom], item.id),
      ),
    };
    return result(
      {
        ...brokenState,
        score: regularScore(brokenState),
      },
      [gameMessages.objectBroken],
    );
  }
  return result(
    {
      ...state,
      inventory: removeOne(state.inventory, "axe"),
    },
    [gameMessages.axeShattered],
  );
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
  const effectiveItem = item.id === "computer" && state.currentRoom === "pc-area" ? getItem("pc") : item;
  if (!visibleItems(state).includes(effectiveItem.id)) {
    return result(state, [gameMessages.nothingHere]);
  }
  if (effectiveItem.id === "gate") {
    if (state.currentRoom === "building-front") {
      return result(state, [
        state.buildingGateOpen ? gameMessages.gateOpenDescription : gameMessages.buildingGateDescription,
      ]);
    }
    if (state.currentRoom === "main-maple") {
      return result(state, [gameMessages.museumGateDescription]);
    }
  }
  if (effectiveItem.id === "computer") {
    if (state.currentRoom === "computer-room") {
      return result(state, [
        state.computerRepaired ? gameMessages.computerRunningExamination : effectiveItem.examination,
      ]);
    }
    return result(state, [
      state.currentRoom === "gamma-computing-center"
        ? gameMessages.gammaComputerExamination
        : gameMessages.endgameComputerExamination,
    ]);
  }
  if (effectiveItem.id === "bone" && state.currentRoom === "marine-life-area" && state.blackLight) {
    return result(state, [gameMessages.boneClue]);
  }
  if (effectiveItem.id === "soft-ground" && state.diggables[state.currentRoom] === null) {
    return result(state, [gameMessages.softGroundDug]);
  }
  return result(state, [effectiveItem.examination]);
}

function createActions(state: GameState): readonly ViewAction[] {
  if (state.lifecycle !== "playing") {
    return [utilityAction("Restart", "restart")];
  }
  if (state.pendingPrompt !== null) {
    return createPromptActions(state);
  }
  if (state.mode === "unix") {
    return createUnixActions(state);
  }
  if (state.mode === "ftp") {
    return createFtpActions(state);
  }
  if (state.mode === "dos") {
    return createDosActions();
  }

  const room = getRoom(state.currentRoom);
  const movementActions = directions.flatMap((direction): ViewAction[] => {
    const destination = room.exits[direction];
    if (destination !== undefined) {
      return [movementAction(state, direction, destination)];
    }
    if (!room.conditionalExits.includes(direction)) {
      return [];
    }
    return [conditionalAction(state, direction)];
  });
  const visibleRoomItems = isRoomIlluminated(state) ? [...room.scenery, ...state.roomObjects[state.currentRoom]] : [];
  const roomActions = visibleRoomItems.flatMap((itemId): ViewAction[] => {
    const item = getItem(itemId);
    const actions: ViewAction[] = [];
    if (item.portable) {
      const disabledReason = state.inBus
        ? "Cannot take items while driving"
        : carriedWeight(state) + item.weight > state.capacity
          ? "Your load would be too heavy"
          : null;
      actions.push(
        roomObjectAction(`Take ${item.name.toLowerCase()}`, `take ${primaryAlias(item.id)}`, item.id, disabledReason),
      );
    }
    if (item.id === "bear") {
      actions.push(
        roomObjectAction("Feed bear", "feed bear", item.id, state.inventory.includes("food") ? null : "Requires food"),
      );
    }
    actions.push(roomObjectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id));
    if (item.id === "trees" || item.id === "bear") {
      actions.push(
        roomObjectAction(`Shake ${item.name.toLowerCase()} (dangerous)`, `shake ${primaryAlias(item.id)}`, item.id),
      );
    }
    if (item.id === "trees") {
      actions.push(roomObjectAction("Climb royal palms", "climb tree", item.id));
    }
    if (item.id === "computer" && state.currentRoom === "computer-room") {
      if (!state.computerRepaired) {
        actions.push(
          roomObjectAction(
            "Install computer board",
            "put cpu in computer",
            item.id,
            state.inventory.includes("cpu") ? null : "Requires computer board",
          ),
        );
      }
      actions.push(
        roomObjectAction(
          "Type at console",
          "type",
          item.id,
          state.computerRepaired ? null : "Requires installed computer board",
        ),
      );
    }
    if (item.id === "dial") {
      actions.push(
        roomObjectAction(
          state.saunaLevel === 3 ? "Turn dial clockwise (dangerous)" : "Turn dial clockwise",
          "turn dial clockwise",
          item.id,
        ),
      );
      actions.push(
        roomObjectAction(
          "Turn dial counterclockwise",
          "turn dial counterclockwise",
          item.id,
          state.saunaLevel === 0 ? "Already at normal temperature" : null,
        ),
      );
    }
    if (item.id === "button") {
      actions.push(roomObjectAction("Press maze button", "press button", item.id));
      actions.push(
        roomObjectAction(
          "Put weight on button",
          "put weight on button",
          item.id,
          state.inventory.includes("weight") ? null : "Requires 10-pound weight",
        ),
      );
    }
    if (item.id === "switch") {
      actions.push(roomObjectAction("Toggle black light", "press switch", item.id));
    }
    if (item.id === "lake") {
      actions.push(
        roomObjectAction(
          "Swim across lake",
          "swim",
          item.id,
          state.inventory.includes("life-preserver") ? null : "Requires life preserver",
        ),
      );
    }
    if (item.id === "bed") {
      actions.push(roomObjectAction("Sleep", "sleep", item.id));
    }
    if (item.id === "urinal") {
      actions.push(
        roomObjectAction("Urinate", "urinate", item.id, state.needsUrination ? null : "You do not need to urinate"),
      );
      actions.push(roomObjectAction("Flush urinal", "flush", item.id));
    }
    if (item.id === "box") {
      actions.push(
        roomObjectAction(
          "Put key in upgrade box",
          "put key in box",
          item.id,
          state.inventory.includes("key") ? null : "Requires brass key",
        ),
      );
    }
    if (item.id === "cable") {
      actions.push(
        roomObjectAction(
          "Break ethernet cable",
          "break cable",
          item.id,
          state.inventory.includes("axe") ? null : "Requires axe",
        ),
      );
    }
    if (item.id === "pc") {
      actions.push(
        roomObjectAction(
          "Insert floppy disk",
          "put floppy in pc",
          item.id,
          state.floppyInserted
            ? "Floppy disk already inserted"
            : state.inventory.includes("floppy")
              ? null
              : "Requires floppy disk",
        ),
      );
      actions.push(
        roomObjectAction("Reset PC", "reset", item.id, state.floppyInserted ? null : "Insert the floppy disk first"),
      );
    }
    return actions;
  });
  const inventoryActions = state.inventory.flatMap((itemId): ViewAction[] => {
    const item = getItem(itemId);
    const actions = [
      inventoryObjectAction(`Examine ${item.name.toLowerCase()}`, `examine ${primaryAlias(item.id)}`, item.id),
      inventoryObjectAction(
        `Drop ${item.name.toLowerCase()}`,
        `drop ${primaryAlias(item.id)}`,
        item.id,
        state.inBus ? "Cannot drop items while driving" : null,
      ),
    ];
    if (item.id === "food") {
      actions.push(inventoryObjectAction("Eat food", "eat food", item.id));
    }
    if (state.inventory.includes("jar") && item.id !== "jar" && jarItemIds.includes(item.id)) {
      actions.push(
        inventoryObjectAction(`Put ${item.name.toLowerCase()} in jar`, `put ${primaryAlias(item.id)} in jar`, item.id),
      );
    }
    if (item.id === "jar") {
      for (const containedId of state.jarContents) {
        const contained = getItem(containedId);
        actions.push(
          inventoryObjectAction(
            `Take ${contained.name.toLowerCase()} from jar`,
            `take ${primaryAlias(containedId)}`,
            "jar",
          ),
        );
      }
    }
    if (room.scenery.includes("chute")) {
      actions.push(
        inventoryObjectAction(
          `Put ${item.name.toLowerCase()} in chute`,
          `put ${primaryAlias(item.id)} in chute`,
          item.id,
        ),
      );
    }
    if (room.scenery.includes("urinal")) {
      actions.push(
        inventoryObjectAction(
          `Put ${item.name.toLowerCase()} in urinal`,
          `put ${primaryAlias(item.id)} in urinal`,
          item.id,
        ),
      );
    }
    if (room.scenery.includes("mail")) {
      actions.push(
        inventoryObjectAction(
          `Mail ${item.name.toLowerCase()}`,
          `put ${primaryAlias(item.id)} in drop`,
          item.id,
          state.mailRestricted ? "Mail service is unavailable after boarding the bus" : null,
        ),
      );
    }
    if (room.scenery.includes("disposal")) {
      actions.push(
        inventoryObjectAction(
          `Put ${item.name.toLowerCase()} in disposal`,
          `put ${primaryAlias(item.id)} in disposal`,
          item.id,
        ),
      );
    }
    return actions;
  });
  const utilityActions: ViewAction[] = [];
  if (state.diggables[state.currentRoom] !== null) {
    utilityActions.push(utilityAction("Dig", "dig", state.inventory.includes("shovel") ? null : "Requires shovel"));
  }
  if (state.roomObjects[state.currentRoom].filter((itemId) => getItem(itemId).portable).length > 1) {
    utilityActions.push(
      utilityAction("Take all portable items", "take all", state.inBus ? "Cannot take items while driving" : null),
    );
  }
  utilityActions.push(utilityAction("Score", "score"), utilityAction("Help", "help"));

  return [...movementActions, ...roomActions, ...inventoryActions, ...utilityActions];
}

function createPromptActions(state: GameState): readonly ViewAction[] {
  const prompt = state.pendingPrompt;
  if (prompt === null) {
    throw new Error("Cannot create prompt actions without a pending prompt.");
  }
  if (prompt.kind === "unix-login") {
    const values = prompt.field === "username" ? ["toukmond", "anonymous", "guest"] : ["robert", "worms", "guest"];
    return [
      ...values.map((value) => promptAction(value, `login ${prompt.field} ${value}`)),
      promptAction("Cancel", "cancel login"),
    ];
  }
  if (prompt.kind === "ftp-login") {
    const values = prompt.field === "username" ? ["anonymous", "toukmond", "guest"] : ["foo", "reader", "guest"];
    return [
      ...values.map((value) => promptAction(value, `ftp ${prompt.field} ${value}`)),
      promptAction("Cancel", "cancel login"),
    ];
  }
  if (prompt.kind === "rlogin") {
    return [
      ...["worms", "robert", "guest"].map((value) => promptAction(value, `rlogin password ${value}`)),
      promptAction("Cancel", "cancel login"),
    ];
  }
  if (prompt.kind === "question") {
    return getQuestion(prompt.questionId).choices.map((choice, index) =>
      promptAction(choice, `answer ${String(index)}`),
    );
  }
  const enteredLength = prompt.entered.length;
  const digitActions = Array.from({ length: 10 }, (_, digit) =>
    promptAction(
      `Digit ${String(digit)}`,
      `digit ${String(digit)}`,
      enteredLength >= 3 ? "Combination already has three digits" : null,
    ),
  );
  return [
    ...digitActions,
    promptAction("Unlock door", "submit combination", enteredLength === 3 ? null : "Enter all three digits"),
    promptAction("Clear combination", "clear combination"),
    promptAction("Cancel combination", "cancel combination"),
  ];
}

function createUnixActions(state: GameState): readonly ViewAction[] {
  const actions: ViewAction[] = [
    promptAction("List files", "ls"),
    promptAction("Show path", "pwd"),
    promptAction("Root directory", "cd root"),
    promptAction("User directory", "cd usr"),
    promptAction("Home directory", "cd home"),
    promptAction("Rooms directory", "cd rooms"),
    promptAction("FTP to Gamma", "ftp gamma", state.ethernetConnected ? null : "Network unavailable"),
    promptAction("Remote login to Gamma", "rlogin gamma", state.ethernetConnected ? null : "Network unavailable"),
    promptAction("Remote login to endgame", "rlogin endgame", regularScore(state) === 90 ? null : "Requires 90 points"),
    promptAction("Help", "help"),
    promptAction("Exit console", "exit"),
  ];
  if (state.unixDirectory.kind === "home") {
    actions.splice(
      1,
      0,
      promptAction("Uncompress paper", "uncompress paper.o.z", state.uncompressed ? "Already uncompressed" : null),
      promptAction("Read paper", "cat paper.o", state.uncompressed ? null : "Uncompress paper first"),
    );
  }
  if (state.unixDirectory.kind === "rooms") {
    for (const roomId of state.visitedRooms) {
      actions.push(promptAction(`Open ${getRoom(roomId).name}`, `cd room ${roomId}`));
    }
  }
  if (state.unixDirectory.kind === "room") {
    actions.push(promptAction("Read room description", "cat description"));
  }
  return actions
    .filter((action) => !isUnixCommandTransferred(state, action.command))
    .map((action) => ({ ...action, category: "utility" as const }));
}

function createFtpActions(state: GameState): readonly ViewAction[] {
  const actions: ViewAction[] = [
    promptAction("ASCII transfer", "ascii"),
    promptAction("Binary transfer", "binary"),
    promptAction("FTP help", "help"),
    promptAction("Quit FTP", "quit"),
  ];
  for (const itemId of state.inventory) {
    const item = getItem(itemId);
    actions.push(promptAction(`Send ${item.name}`, `send ${primaryAlias(itemId)}`));
  }
  for (const command of transferableUnixCommandIds) {
    if (!state.sentUnixCommands.includes(command)) {
      actions.push(promptAction(`Send command ${command}`, `send command ${command}`));
    }
  }
  return actions.map((action) => ({ ...action, category: "utility" as const }));
}

function createDosActions(): readonly ViewAction[] {
  return [
    promptAction("List disk", "dir"),
    promptAction("Read foo.txt", "type foo.txt"),
    promptAction("Read command.com", "type command.com"),
    promptAction("Exit DOS", "exit"),
  ].map((action) => ({ ...action, category: "utility" as const }));
}

function movementAction(state: GameState, direction: Direction, destination: RoomId): ViewAction {
  const dangerous = !isRoomIlluminated(state);
  const driving = state.inBus;
  const busBlocked = state.inBus && !isTownRoom(destination);
  return {
    label: dangerous
      ? `${directionLabels[direction]} (dangerous)`
      : driving
        ? `Drive ${directionLabels[direction].toLowerCase()}`
        : directionLabels[direction],
    command: direction,
    spokenAction: `${driving ? "You drive" : "You head"} ${direction}.${dangerous ? " This is dangerous." : ""}`,
    category: "movement",
    targetScope: "movement",
    targetId: destination,
    disabledReason: busBlocked ? "The bus cannot leave the town" : null,
  };
}

function conditionalAction(state: GameState, direction: Direction): ViewAction {
  if (state.currentRoom === "treasure-room") {
    return state.endgame
      ? movementAction(state, direction, "endgame-hallway-one")
      : {
          label: "North endgame door",
          command: direction,
          spokenAction: "You try the north endgame door.",
          category: "movement",
          targetScope: "movement",
          targetId: "endgame-hallway-one",
          disabledReason: "Requires 90-point endgame access",
        };
  }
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
      targetScope: "movement",
      targetId: "old-building-hallway",
      disabledReason: state.inventory.includes("key") ? null : "Requires brass key",
    };
  }
  if (state.currentRoom === "main-maple" && direction === "northwest") {
    return {
      label: "Northwest through the museum gate",
      command: direction,
      spokenAction: "You approach the gate to the museum.",
      category: "movement",
      targetScope: "movement",
      targetId: "museum-entrance",
      disabledReason: state.inBus ? null : "The gate opens only for the bus",
    };
  }
  if (state.currentRoom === "fifth-oaktree" && direction === "east") {
    return {
      label: "East over the cliff (dangerous)",
      command: direction,
      spokenAction: "You drive or walk toward the cliff. This is dangerous.",
      category: "movement",
      targetScope: "movement",
      targetId: null,
      disabledReason: null,
    };
  }
  if (state.currentRoom === "classroom" && direction === "east") {
    return {
      label: "East exit (locked)",
      command: direction,
      spokenAction: "You try the classroom exit.",
      category: "movement",
      targetScope: "movement",
      targetId: null,
      disabledReason: "The door is locked",
    };
  }
  if (state.currentRoom === "vermont-station" && direction === "in") {
    return {
      label: "Board subway train",
      command: direction,
      spokenAction: "You board the train.",
      category: "movement",
      targetScope: "movement",
      targetId: "museum-station",
      disabledReason: null,
    };
  }
  if (isTownRoom(state.currentRoom) && direction === "in") {
    const busHere = roomHasObject(state, "bus");
    return {
      label: state.inBus ? "Board bus (already aboard)" : "Board bus",
      command: direction,
      spokenAction: "You board the bus and take the driver's seat.",
      category: "movement",
      targetScope: "movement",
      targetId: state.currentRoom,
      disabledReason: state.inBus
        ? "Already aboard"
        : !busHere
          ? "No bus here"
          : state.inventory.includes("license")
            ? null
            : "Requires bus license",
    };
  }
  if (isTownRoom(state.currentRoom) && direction === "out") {
    return {
      label: "Leave bus",
      command: direction,
      spokenAction: "You step off the bus.",
      category: "movement",
      targetScope: "movement",
      targetId: state.currentRoom,
      disabledReason: state.inBus ? null : "Already off the bus",
    };
  }

  if (state.currentRoom === "bear-hangout") {
    const bearPresent = roomHasObject(state, "bear");
    return {
      label: bearPresent ? `${directionLabels[direction]} (dangerous)` : directionLabels[direction],
      command: direction,
      spokenAction: bearPresent ? `You head ${direction}. This is dangerous.` : `You head ${direction}.`,
      category: "movement",
      targetScope: "movement",
      targetId: null,
      disabledReason: bearPresent ? null : gameMessages.cannotGo,
    };
  }
  if (state.currentRoom === "old-building-hallway" && direction === "north") {
    const canEnter = state.keyLevel > 0 && state.inventory.includes("key");
    return {
      label: "North door",
      command: direction,
      spokenAction: "You try the north door.",
      category: "movement",
      targetScope: "movement",
      targetId: "meadow",
      disabledReason: canEnter ? null : "Requires upgraded brass key",
    };
  }
  if (state.currentRoom === "weight-room" && direction === "down") {
    return movementAction(state, direction, "maze-button-room");
  }
  if (state.currentRoom === "maze-button-room") {
    if (direction === "northwest") {
      return {
        label: "Northwest passage",
        command: direction,
        spokenAction: "You enter the northwest passage.",
        category: "movement",
        targetScope: "movement",
        targetId: "maze-northwest",
        disabledReason: state.mazeWeightOnButton ? null : "Requires weight on button",
      };
    }
    if (direction === "up") {
      return {
        label: "Up the ladder",
        command: direction,
        spokenAction: "You climb back up the ladder.",
        category: "movement",
        targetScope: "movement",
        targetId: "weight-room",
        disabledReason: state.mazeWeightOnButton ? "Weight is holding the passage open" : null,
      };
    }
  }
  if (state.currentRoom === "reception-area" && direction === "south") {
    const fatal = state.saunaLevel === 3;
    return {
      label: fatal ? `${directionLabels[direction]} (dangerous)` : directionLabels[direction],
      command: direction,
      spokenAction: fatal
        ? "You leave the health and fitness center. The overheating building is about to explode. This is dangerous."
        : "You leave the health and fitness center.",
      category: "movement",
      targetScope: "movement",
      targetId: "health-club-front",
      disabledReason: null,
    };
  }
  if (
    (state.currentRoom === "lakefront-north" && (direction === "south" || direction === "in")) ||
    (state.currentRoom === "lakefront-south" && (direction === "north" || direction === "in"))
  ) {
    return {
      label: direction === "in" ? "Swim to the opposite shore" : `${directionLabels[direction]} across the lake`,
      command: direction,
      spokenAction: "You swim toward the opposite shore.",
      category: "movement",
      targetScope: "movement",
      targetId: state.currentRoom === "lakefront-north" ? "lakefront-south" : "lakefront-north",
      disabledReason: state.inventory.includes("life-preserver") ? null : "Requires life preserver",
    };
  }
  if (state.currentRoom === "cave-entrance" && (direction === "south" || direction === "in")) {
    return {
      label: direction === "in" ? "Enter the cave" : "South into the cave",
      command: direction,
      spokenAction: "You enter the cave. The passage behind you will collapse.",
      category: "movement",
      targetScope: "movement",
      targetId: "misty-room",
      disabledReason: null,
    };
  }
  if (state.currentRoom === "north-end-cave-passage" && direction === "west") {
    return {
      label: "Locked west door",
      command: direction,
      spokenAction: "You approach the locked computing-center door.",
      category: "movement",
      targetScope: "movement",
      targetId: "gamma-computing-center",
      disabledReason: null,
    };
  }
  if (state.currentRoom === "red-room" && direction === "down") {
    if (roomHasObject(state, "towel")) {
      return {
        label: "Down through the hole",
        command: direction,
        spokenAction: "You try to move through the hidden hole.",
        category: "movement",
        targetScope: "movement",
        targetId: "long-hallway-middle",
        disabledReason: "Take the towel to reveal the passage",
      };
    }
    return movementAction(state, direction, "long-hallway-middle");
  }

  return movementAction(state, direction, state.currentRoom);
}

function roomObjectAction(
  label: string,
  command: string,
  targetId: ItemId,
  disabledReason: string | null = null,
): ViewAction {
  return objectAction(label, command, targetId, "room", disabledReason);
}

function inventoryObjectAction(
  label: string,
  command: string,
  targetId: ItemId,
  disabledReason: string | null = null,
): ViewAction {
  return objectAction(label, command, targetId, "inventory", disabledReason);
}

function objectAction(
  label: string,
  command: string,
  targetId: ItemId,
  targetScope: "room" | "inventory",
  disabledReason: string | null,
): ViewAction {
  const itemName = getItem(targetId).name.toLowerCase();
  const dangerWarning = label.includes("(dangerous)") ? " This is dangerous." : "";

  return {
    label,
    command,
    spokenAction: createObjectSpokenAction(label, command, itemName, dangerWarning),
    category: "object",
    targetScope,
    targetId,
    disabledReason,
  };
}

function createObjectSpokenAction(label: string, command: string, itemName: string, dangerWarning: string): string {
  const specialSpokenActions: Readonly<Record<string, string>> = {
    "put cpu in computer": "You install the computer board in the VAX computer.",
    "turn dial clockwise": `You turn the sauna dial clockwise.${dangerWarning}`,
    "turn dial counterclockwise": "You turn the sauna dial counterclockwise.",
    type: "You type at the VAX console.",
    swim: "You swim across the lake.",
    sleep: "You lie down on the bed and sleep.",
    urinate: "You use the urinal.",
    flush: "You flush the urinal.",
    "put floppy in pc": "You insert the floppy disk into the PC.",
    reset: "You reset the PC.",
    "put weight on button": "You put the weight on the maze button.",
    "put key in box": "You place the brass key in the upgrade box.",
  };
  const specialSpokenAction = specialSpokenActions[command];
  if (specialSpokenAction !== undefined) {
    return specialSpokenAction;
  }
  if (command.endsWith(" in chute")) {
    return `You put the ${itemName} in the treasure chute.`;
  }
  if (command.endsWith(" in urinal")) {
    return `You put the ${itemName} in the urinal.`;
  }
  if (command.endsWith(" in jar")) {
    return `You put the ${itemName} in the jar.`;
  }
  if (command.endsWith(" in disposal")) {
    return `You put the ${itemName} in the garbage disposal.`;
  }
  if (command.endsWith(" in drop")) {
    return `You mail the ${itemName} at the post office.`;
  }
  if (label.includes("from jar")) {
    return `You ${label.toLowerCase()}.`;
  }
  const verb = label.split(" ", 1)[0]?.toLowerCase() ?? "inspect";
  return `You ${verb} the ${itemName}.${dangerWarning}`;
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
    targetScope: "utility",
    targetId: null,
    disabledReason,
  };
}

function promptAction(label: string, command: string, disabledReason: string | null = null): ViewAction {
  return {
    label,
    command,
    spokenAction: label.startsWith("Digit")
      ? `You enter ${label.slice("Digit ".length)}.`
      : `You choose ${label.toLowerCase()}.`,
    category: "prompt",
    targetScope: "utility",
    targetId: null,
    disabledReason,
  };
}

function createLocationSegments(state: GameState, actions: readonly ViewAction[]): readonly LocationRow[] {
  const room = getRoom(state.currentRoom);
  const displayedMovementActions = displayMovementActions(state, actions);
  const roomDirections = new Set<Direction>(
    directions.filter((direction) => displayedMovementActions.some((action) => action.command === direction)),
  );
  const movementActions = new Map<Direction, ViewAction>();
  const movementPreviews = new Map<Direction, LocationPreview>();
  for (const direction of roomDirections) {
    const action = actions.find((candidate) => candidate.category === "movement" && candidate.command === direction);
    if (action !== undefined) {
      movementActions.set(direction, action);
    }
    const actionDestination = roomDefinitions.find((candidate) => candidate.id === action?.targetId)?.id;
    const destination = room.exits[direction] ?? (actionDestination === room.id ? undefined : actionDestination);
    movementPreviews.set(
      direction,
      destination !== undefined && state.visitedRooms.includes(destination)
        ? createExploredPreview(destination, state.roomSnapshots[destination])
        : createFogPreview(),
    );
  }

  const roomItems = (isRoomIlluminated(state) ? [...room.scenery, ...state.roomObjects[state.currentRoom]] : []).map(
    (itemId) => {
      const item = getItem(itemId);
      const itemActions = actions.filter(
        (action) => action.category === "object" && action.targetScope === "room" && action.targetId === item.id,
      );
      return {
        item,
        itemActions,
        display: `${item.glyph} ${item.name}`,
      };
    },
  );
  const busNotice = "You are driving the bus.";
  const pitchDarkNotice = "[Pitch dark - movement is deadly]";
  const boxWidth = Math.max(
    42,
    ...roomItems.map(({ display }) => display.length + 6),
    ...(state.inBus ? [busNotice.length + 4] : []),
    room.name.length + 8,
  );
  const innerWidth = boxWidth - 4;
  const border = `+${"-".repeat(boxWidth - 2)}+`;
  const contentRows: readonly { readonly segments: readonly LocationSegment[]; readonly textLength: number }[] = [
    {
      segments: [textSegment(`@ ${room.name.toUpperCase()}`)],
      textLength: room.name.length + 2,
    },
    { segments: [textSegment("")], textLength: 0 },
    ...(isRoomIlluminated(state)
      ? []
      : [
          {
            segments: [textSegment(pitchDarkNotice)],
            textLength: pitchDarkNotice.length,
          },
        ]),
    ...(state.inBus ? [{ segments: [textSegment(busNotice)], textLength: busNotice.length }] : []),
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

  const sideRoadWidth = 4;
  const rows: LocationRow[] = [];
  rows.push(...createCompassRows("top", roomDirections, movementActions, movementPreviews, sideRoadWidth, boxWidth));
  boxRows.forEach((line, index) => {
    const isRoadRow = index === 1;
    const row: LocationSegment[] = [];
    if (isRoadRow && roomDirections.has("west")) {
      row.push(directionalSegment("W", "west", movementActions, movementPreviews), textSegment(" - "));
    } else {
      row.push(textSegment(" ".repeat(sideRoadWidth)));
    }
    row.push(...line);
    if (isRoadRow && roomDirections.has("east")) {
      row.push(textSegment(" - "), directionalSegment("E", "east", movementActions, movementPreviews));
    } else {
      row.push(textSegment(" ".repeat(sideRoadWidth)));
    }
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

function displayMovementActions(state: GameState, actions: readonly ViewAction[]): readonly ViewAction[] {
  const room = getRoom(state.currentRoom);
  const movementActions = actions.filter((action) => action.category === "movement");
  if (room.region === "Maze" || isTownRoom(room.id)) {
    return movementActions;
  }

  const preferredByDestination = new Map<string, ViewAction>();
  for (const action of movementActions) {
    if (action.targetId === null) {
      continue;
    }
    const current = preferredByDestination.get(action.targetId);
    if (current === undefined || movementDisplayPriority(room, action) < movementDisplayPriority(room, current)) {
      preferredByDestination.set(action.targetId, action);
    }
  }
  return movementActions.filter(
    (action) => action.targetId === null || preferredByDestination.get(action.targetId) === action,
  );
}

function movementDisplayPriority(room: ReturnType<typeof getRoom>, action: ViewAction): number {
  const destination = roomDefinitions.find((candidate) => candidate.id === action.targetId);
  if (destination !== undefined && destination.id !== room.id) {
    const horizontal = Math.sign(destination.layout.x - room.layout.x);
    const vertical = Math.sign(destination.layout.y - room.layout.y);
    const layoutDirection =
      vertical < 0
        ? horizontal < 0
          ? "northwest"
          : horizontal > 0
            ? "northeast"
            : "north"
        : vertical > 0
          ? horizontal < 0
            ? "southwest"
            : horizontal > 0
              ? "southeast"
              : "south"
          : horizontal < 0
            ? "west"
            : horizontal > 0
              ? "east"
              : null;
    if (layoutDirection === action.command) {
      return 0;
    }
  }
  return action.command === "in" || action.command === "out" ? 2 : 1;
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
    const labelPosition =
      direction === "northwest" || direction === "southwest"
        ? position - 2
        : direction === "northeast" || direction === "southeast"
          ? position + 2
          : position;
    for (let offset = 0; offset < label.length; offset += 1) {
      const character = label.charAt(offset);
      if (labelPosition + offset >= 0 && labelPosition + offset < labels.length) {
        labels[labelPosition + offset] = character;
      }
    }
    roads[position] = road;
    labelRanges.push({ start: labelPosition, end: labelPosition + label.length, direction });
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
  return { kind: "item", text, itemId, name, actions, category: getItem(itemId).category };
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

const minimapNearbyRoomLimit = 6;

function createMinimap(state: GameState, currentLocationRows: readonly string[]): MinimapProjection {
  const xSpacing = 2;
  const ySpacing = 2;
  const discoveredRooms = roomDefinitions.filter((room) => state.visitedRooms.includes(room.id));
  const currentRoom = getRoom(state.currentRoom);
  const discoveredIds = new Set(discoveredRooms.map((room) => room.id));
  const directNeighborIds = new Set<RoomId>();
  for (const roomId of Object.values(currentRoom.exits)) {
    if (roomId !== currentRoom.id && discoveredIds.has(roomId)) {
      directNeighborIds.add(roomId);
    }
  }
  for (const room of discoveredRooms) {
    if (room.id !== currentRoom.id && Object.values(room.exits).includes(currentRoom.id)) {
      directNeighborIds.add(room.id);
    }
  }
  const byDistanceFromCurrent = (
    left: (typeof discoveredRooms)[number],
    right: (typeof discoveredRooms)[number],
  ): number => {
    const distanceDifference = layoutDistance(currentRoom, left) - layoutDistance(currentRoom, right);
    return distanceDifference === 0 ? left.legacyId - right.legacyId : distanceDifference;
  };
  const nearbyRooms = discoveredRooms
    .filter((room) => room.id !== currentRoom.id)
    .sort((left, right) => {
      const leftIsNeighbor = directNeighborIds.has(left.id) ? 0 : 1;
      const rightIsNeighbor = directNeighborIds.has(right.id) ? 0 : 1;
      return leftIsNeighbor - rightIsNeighbor || byDistanceFromCurrent(left, right);
    });
  const visibleRooms = [currentRoom, ...nearbyRooms].slice(0, minimapNearbyRoomLimit + 1);
  const visibleIds = new Set(visibleRooms.map((room) => room.id));
  const minX = Math.min(...visibleRooms.map((room) => room.layout.x));
  const minY = Math.min(...visibleRooms.map((room) => room.layout.y));
  const maxX = Math.max(...visibleRooms.map((room) => room.layout.x));
  const maxY = Math.max(...visibleRooms.map((room) => room.layout.y));
  const width = (maxX - minX) * xSpacing + 1;
  const height = (maxY - minY) * ySpacing + 1;
  const grid = Array.from({ length: height }, () => " ".repeat(width).split(""));
  const position = (room: (typeof visibleRooms)[number]) => ({
    x: (room.layout.x - minX) * xSpacing,
    y: (room.layout.y - minY) * ySpacing,
  });

  for (const room of visibleRooms) {
    for (const destinationId of Object.values(room.exits)) {
      if (!visibleIds.has(destinationId)) {
        continue;
      }

      const destination = roomsById.get(destinationId);
      if (destination !== undefined) {
        drawConnection(grid, position(room), position(destination));
      }
    }
  }

  const markers: MapMarker[] = [];
  for (const room of visibleRooms) {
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

function layoutDistance(
  source: { readonly layout: { readonly x: number; readonly y: number } },
  destination: { readonly layout: { readonly x: number; readonly y: number } },
): number {
  const deltaX = source.layout.x - destination.layout.x;
  const deltaY = source.layout.y - destination.layout.y;
  return Math.hypot(deltaX, deltaY);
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
    setMapCell(grid, left.x + deltaX / 2, left.y, "-");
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

function isRoomIlluminated(state: GameState): boolean {
  const room = getRoom(state.currentRoom);
  return room.naturallyLit || state.inventory.includes("lamp") || state.roomObjects[state.currentRoom].includes("lamp");
}

function roomHasObject(state: GameState, itemId: ItemId): boolean {
  return state.roomObjects[state.currentRoom].includes(itemId);
}

function isTownRoom(roomId: RoomId): boolean {
  const legacyId = getRoom(roomId).legacyId;
  return legacyId >= 58 && legacyId <= 83;
}

function moveBus(state: GameState, destination: RoomId): GameState {
  const withoutBus = removeOne(state.roomObjects[state.currentRoom], "bus");
  return {
    ...state,
    roomObjects: {
      ...withRoomObjects(state.roomObjects, state.currentRoom, withoutBus),
      [destination]: [...state.roomObjects[destination], "bus"],
    },
  };
}

function carriedWeight(state: GameState): number {
  const inventoryWeight = state.inventory.reduce((total, itemId) => total + getItem(itemId).weight, 0);
  return state.inventory.includes("jar")
    ? inventoryWeight + state.jarContents.reduce((total, itemId) => total + getItem(itemId).weight, 0)
    : inventoryWeight;
}

function regularScore(state: GameState): number {
  if (state.roomObjects["treasure-room"].includes("urine")) {
    return 0;
  }
  return state.roomObjects["treasure-room"].reduce((total, itemId) => total + getItem(itemId).points, 0);
}

function endgameScore(state: GameState): number {
  return state.roomObjects["endgame-treasure-room"].reduce((total, itemId) => total + getItem(itemId).points, 0);
}

function removeOne<T>(values: readonly T[], value: T): readonly T[] {
  const index = values.indexOf(value);
  return index < 0 ? [...values] : [...values.slice(0, index), ...values.slice(index + 1)];
}

function saunaDescription(level: number): string {
  const descriptions = [
    gameMessages.saunaNormal,
    gameMessages.saunaLukewarmDescription,
    gameMessages.saunaHotDescription,
    gameMessages.saunaVeryHotDescription,
    gameMessages.saunaBurning,
  ];
  const description = descriptions[level];
  if (description === undefined) {
    throw new Error(`Invalid sauna level "${String(level)}".`);
  }
  return description;
}

function saunaHeatMessage(level: number): string {
  if (level === 0) {
    return gameMessages.saunaReturnedToNormal;
  }
  if (level === 1) {
    return gameMessages.saunaLukewarm;
  }
  if (level === 2) {
    return gameMessages.saunaHot;
  }
  if (level === 3) {
    return gameMessages.saunaVeryHot;
  }
  if (level === 4) {
    return gameMessages.deathBySauna;
  }
  throw new Error(`Invalid sauna level "${String(level)}".`);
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

function isQuestionRoom(roomId: RoomId): roomId is "question-room-one" | "question-room-two" | "question-room-three" {
  return roomId === "question-room-one" || roomId === "question-room-two" || roomId === "question-room-three";
}

function getQuestion(questionId: string) {
  const question = questionDefinitions.find((candidate) => candidate.id === questionId);
  if (question === undefined) {
    throw new Error(`Unknown endgame question "${questionId}".`);
  }
  return question;
}

function questionDestination(roomId: RoomId, direction: "north" | "south"): RoomId {
  const destinations: Readonly<
    Record<"question-room-one" | "question-room-two" | "question-room-three", Record<"north" | "south", RoomId>>
  > = {
    "question-room-one": {
      north: "endgame-hallway-two",
      south: "endgame-hallway-one",
    },
    "question-room-two": {
      north: "endgame-hallway-three",
      south: "endgame-hallway-two",
    },
    "question-room-three": {
      north: "endgame-treasure-room",
      south: "endgame-hallway-three",
    },
  };
  if (!isQuestionRoom(roomId)) {
    throw new Error(`Room "${roomId}" is not a question room.`);
  }
  return destinations[roomId][direction];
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

function detachJarContents(
  state: GameState,
  roomObjects: GameState["roomObjects"],
  destinationRoom: RoomId,
): { readonly roomObjects: GameState["roomObjects"]; readonly jarContents: readonly ItemId[] } {
  if (state.jarContents.length === 0) {
    return { roomObjects, jarContents: state.jarContents };
  }
  return {
    roomObjects: withRoomObjects(roomObjects, destinationRoom, [...roomObjects[destinationRoom], ...state.jarContents]),
    jarContents: [],
  };
}

function cloneRoomObjects(roomObjects: GameState["roomObjects"]): GameState["roomObjects"] {
  return mapRoomRecord(roomObjects, (items) => [...items]);
}

function cloneDiggables(diggables: GameState["diggables"]): GameState["diggables"] {
  return mapRoomRecord(diggables, (items) => (items === null ? null : [...items]));
}

function createEmptyRoomSnapshots(): GameState["roomSnapshots"] {
  return createRoomRecord(() => null);
}

function createRoomRecord<T>(createValue: () => T): Readonly<Record<RoomId, T>> {
  const record: Partial<Record<RoomId, T>> = {};
  for (const room of roomDefinitions) {
    record[room.id] = createValue();
  }
  return record as Readonly<Record<RoomId, T>>;
}

function mapRoomRecord<T, U>(
  record: Readonly<Record<RoomId, T>>,
  mapValue: (value: T) => U,
): Readonly<Record<RoomId, U>> {
  const mapped: Partial<Record<RoomId, U>> = {};
  for (const room of roomDefinitions) {
    mapped[room.id] = mapValue(record[room.id]);
  }
  return mapped as Readonly<Record<RoomId, U>>;
}

function result(state: GameState, messages: readonly string[] = []): CommandResult {
  return {
    state,
    messages,
    effects: [],
  };
}

function recordCommandOutput(previousState: GameState, commandResult: CommandResult): CommandResult {
  const clearsHistory = commandResult.effects.length > 0;
  const messageHistory = clearsHistory
    ? []
    : [...commandResult.state.messageHistory, ...commandResult.messages].slice(-recentMessageLimit);
  const discoveredClues = [...commandResult.state.discoveredClues];

  for (const clue of clueDefinitions) {
    if (discoveredClues.includes(clue.id)) {
      continue;
    }
    const discovered = clue.triggers.some((trigger) =>
      trigger.kind === "room"
        ? commandResult.state.currentRoom === trigger.roomId && isRoomIlluminated(commandResult.state)
        : trigger.kind === "message"
          ? commandResult.messages.includes(trigger.text)
          : clueRuleMatches(trigger.ruleId, commandResult.state),
    );
    if (discovered) {
      discoveredClues.push(clue.id);
    }
  }
  const highlights: ViewHighlight[] = [];
  if (commandResult.state.visitedRooms.length > previousState.visitedRooms.length) {
    highlights.push("first-visit");
  }
  if (
    commandResult.state.endgame === previousState.endgame &&
    displayedScore(commandResult.state) > displayedScore(previousState)
  ) {
    highlights.push("score-increase");
  }
  if (previousState.lifecycle !== "won" && commandResult.state.lifecycle === "won") {
    highlights.push("victory");
  }

  return {
    ...commandResult,
    state: {
      ...commandResult.state,
      messageHistory,
      discoveredClues,
    },
    highlights,
  };
}

function clueRuleMatches(ruleId: ClueRuleId, state: GameState): boolean {
  switch (ruleId) {
    case "combination-known":
      return state.combinationKnown;
    case "logged-in":
      return state.loggedIn;
    case "ftp-connected":
      return state.ftpIdentity !== null;
    case "fork-dug":
      return state.diggables.fork === null;
    case "horseshoe-dug":
      return state.diggables["horseshoe-boulder-room"] === null;
    case "treasure-locations-visited": {
      const locations = [
        "treasure-room",
        "cave-entrance",
        "post-office",
        "north-end-tunnel",
      ] satisfies readonly RoomId[];
      return locations.every((roomId) => state.visitedRooms.includes(roomId));
    }
    case "town-explored":
      return roomDefinitions
        .filter((room) => room.region === "Town" && room.id !== "post-office")
        .every((room) => state.visitedRooms.includes(room.id));
    default:
      throw new Error(`Unknown clue rule "${String(ruleId)}".`);
  }
}

function formatClueText(text: string, state: GameState): string {
  return text
    .replace("{combination}", String(state.combination))
    .replace("{ftpIdentity}", state.ftpIdentity ?? "unknown");
}

function displayedScore(state: GameState): number {
  return state.endgame ? endgameScore(state) : regularScore(state);
}

function scoredTreasureItems(state: GameState): readonly ReturnType<typeof getItem>[] {
  if (!state.endgame && state.roomObjects["treasure-room"].includes("urine")) {
    return [];
  }
  const treasureRoom = state.endgame ? "endgame-treasure-room" : "treasure-room";
  return state.roomObjects[treasureRoom].flatMap((itemId) => {
    const item = getItem(itemId);
    return item.points > 0 ? [item] : [];
  });
}

function locationHintFor(state: GameState): string {
  if (state.lifecycle !== "playing") {
    return gameMessages.locationHintEnded;
  }
  if (state.pendingPrompt !== null) {
    return gameMessages.locationHintPrompt;
  }
  if (state.mode !== "dungeon") {
    return gameMessages.locationHintMode;
  }
  return gameMessages.locationHint;
}

function promptProgress(state: GameState): string {
  const prompt = state.pendingPrompt;
  if (prompt === null) {
    throw new Error("Cannot describe progress without a pending prompt.");
  }
  if (prompt.kind === "combination") {
    return `${String(prompt.entered.length)} of 3 digits entered`;
  }
  if (prompt.kind === "question") {
    const roomNumbers: Partial<Record<RoomId, number>> = {
      "question-room-one": 1,
      "question-room-two": 2,
      "question-room-three": 3,
    };
    return `Question ${String(roomNumbers[state.currentRoom] ?? 1)} of 3`;
  }
  if (prompt.kind === "unix-login" || prompt.kind === "ftp-login") {
    return `Step ${prompt.field === "username" ? "1" : "2"} of 2`;
  }
  return "Password choice";
}

function getItemCategory(category: ItemCategory): (typeof itemCategoryDefinitions)[number] {
  const definition = itemCategoryDefinitions.find((candidate) => candidate.id === category);
  if (definition === undefined) {
    throw new Error(`Unknown item category "${category}".`);
  }
  return definition;
}
