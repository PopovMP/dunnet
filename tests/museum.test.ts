import { strict as assert } from "node:assert";
import { test } from "node:test";

import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { GameState, ItemId, RoomId } from "../src/game.ts";

interface LocationExpectation {
  readonly roomId: RoomId;
  readonly items: readonly ItemId[];
  readonly movement: readonly string[];
  readonly roomActions: readonly string[];
}

const expectations: readonly LocationExpectation[] = [
  {
    roomId: "museum-lobby",
    items: ["skeleton", "bone"],
    movement: ["south", "east"],
    roomActions: ["examine skeleton", "take bone", "examine bone"],
  },
  {
    roomId: "geological-display",
    items: [],
    movement: ["north", "east", "west"],
    roomActions: [],
  },
  {
    roomId: "marine-life-area",
    items: ["fish", "tanks", "jar", "ruby"],
    movement: ["south", "east"],
    roomActions: ["examine fish", "examine tanks", "take jar", "examine jar", "take ruby", "examine ruby"],
  },
  {
    roomId: "maintenance-room",
    items: ["switch", "nitric"],
    movement: ["north", "west"],
    roomActions: ["examine switch", "press switch", "take acid", "examine acid"],
  },
  {
    roomId: "classroom",
    items: ["blackboard", "glycerine"],
    movement: ["south", "east", "west"],
    roomActions: ["examine blackboard", "take glycerine", "examine glycerine"],
  },
  {
    roomId: "vermont-station",
    items: ["train"],
    movement: ["in"],
    roomActions: ["examine subway"],
  },
  {
    roomId: "museum-station",
    items: [],
    movement: ["north"],
    roomActions: [],
  },
  {
    roomId: "north-south-tunnel",
    items: [],
    movement: ["north", "south"],
    roomActions: [],
  },
  {
    roomId: "north-end-tunnel",
    items: ["disposal"],
    movement: ["south", "up", "down"],
    roomActions: ["examine disposal"],
  },
  {
    roomId: "top-subway-stairs",
    items: [],
    movement: ["west", "down"],
    roomActions: [],
  },
  {
    roomId: "bottom-subway-stairs",
    items: ["amethyst"],
    movement: ["northeast", "up"],
    roomActions: ["take amethyst", "examine amethyst"],
  },
  {
    roomId: "endgame-computer-room",
    items: ["computer"],
    movement: ["southwest"],
    roomActions: ["examine computer"],
  },
];

void test("every museum and subway location has exact items and actions", () => {
  for (const expectation of expectations) {
    const view = createGameView(stateAt(expectation.roomId));
    assert.deepEqual(
      view.locationSegments
        .flat()
        .filter((segment) => segment.kind === "item")
        .map((segment) => segment.itemId),
      expectation.items,
      expectation.roomId,
    );
    assert.deepEqual(
      view.actions.filter((action) => action.targetScope === "movement").map((action) => action.command),
      expectation.movement,
      expectation.roomId,
    );
    assert.deepEqual(
      view.actions.filter((action) => action.targetScope === "room").map((action) => action.command),
      expectation.roomActions,
      expectation.roomId,
    );
  }
});

void test("the jar contains eligible items, counts their weight, and returns them", () => {
  const state: GameState = {
    ...stateAt("maintenance-room", ["lamp", "jar", "nitric"]),
    roomObjects: {
      ...stateAt("maintenance-room").roomObjects,
      "maintenance-room": [],
      "marine-life-area": ["ruby"],
    },
  };
  const put = dispatchCommand(state, "put nitric in jar");
  const view = createGameView(put);
  const removed = dispatchCommand(put.state, "take nitric");

  assert.deepEqual(put.state.jarContents, ["nitric"]);
  assert.equal(view.status.carriedWeight, 2);
  assert.equal(view.inventory.find((entry) => entry.id === "jar")?.contents[0]?.name, "Nitric acid");
  assert.deepEqual(removed.state.jarContents, []);
  assert.ok(removed.state.inventory.includes("nitric"));
});

void test("dropping an armed jar at Fourth and Vermont opens a subway route", () => {
  const state: GameState = {
    ...stateAt("fourth-vermont", ["lamp", "jar"]),
    jarContents: ["nitric", "glycerine"],
  };
  const exploded = dispatchCommand(state, "drop jar");

  assert.equal(exploded.state.holeOpen, true);
  assert.equal(exploded.state.currentRoom, "vermont-station");
  assert.match(exploded.messages.join(" "), /explodes/i);
});

void test("the black light reveals the bone clue and the train moves to the museum", () => {
  const switched = dispatchCommand(stateAt("maintenance-room"), "press switch");
  const marine: GameState = {
    ...stateAt("marine-life-area", ["lamp", "bone"]),
    blackLight: true,
    roomObjects: {
      ...stateAt("marine-life-area").roomObjects,
      "museum-lobby": [],
    },
  };
  const clue = dispatchCommand(marine, "examine bone");

  assert.equal(switched.state.blackLight, true);
  assert.match(clue.messages[0] ?? "", /Fourth Street and Vermont/i);
  assert.equal(dispatchCommand(stateAt("vermont-station"), "in").state.currentRoom, "museum-station");
});

void test("subway disposal deposits treasures for points", () => {
  const state: GameState = {
    ...stateAt("north-end-tunnel", ["lamp", "ruby"]),
    roomObjects: {
      ...stateAt("north-end-tunnel").roomObjects,
      "marine-life-area": ["jar"],
    },
  };
  const disposed = dispatchCommand(state, "put ruby in disposal");

  assert.equal(disposed.state.score, 10);
  assert.deepEqual(disposed.state.roomObjects["treasure-room"], ["ruby"]);
});

void test("the Unix endgame login opens only at ninety regular points", () => {
  const notReady = {
    ...stateAt("computer-room"),
    mode: "unix" as const,
    loggedIn: true,
  };
  assert.match(dispatchCommand(notReady, "rlogin endgame").messages[0] ?? "", /not achieved/i);

  const treasures = ["diamond", "silver", "emerald", "gold", "platinum", "ruby", "coins", "egg", "amethyst"] as const;
  const ready: GameState = {
    ...notReady,
    score: 90,
    roomObjects: {
      ...notReady.roomObjects,
      "treasure-room": [...treasures],
    },
  };
  const entered = dispatchCommand(ready, "rlogin endgame");
  assert.equal(entered.state.endgame, true);
  assert.equal(entered.state.currentRoom, "treasure-room");
});

function stateAt(roomId: RoomId, inventory: readonly ItemId[] = ["lamp"]): GameState {
  const state = createGameState();
  return {
    ...state,
    currentRoom: roomId,
    visitedRooms: state.visitedRooms.includes(roomId) ? state.visitedRooms : [...state.visitedRooms, roomId],
    inventory: [...inventory],
  };
}
