import { strict as assert } from "node:assert";
import { test } from "node:test";

import { roomDefinitions } from "../src/data.ts";
import { createGameState, createGameView } from "../src/game.ts";
import type { RoomId } from "../src/game.ts";
import type { Direction } from "../src/types.ts";

void test("all 105 legacy rooms are present exactly once", () => {
  const legacyIds = roomDefinitions.map((room) => room.legacyId).sort((left, right) => left - right);
  assert.deepEqual(
    legacyIds,
    Array.from({ length: 105 }, (_, index) => index),
  );
});

void test("every player-reachable room belongs to the complete route graph", () => {
  const graph = new Map<RoomId, RoomId[]>();
  for (const room of roomDefinitions) {
    graph.set(room.id, [...Object.values(room.exits)]);
  }
  connect(
    graph,
    ["treasure-room", "endgame-hallway-one"],
    ["building-front", "old-building-hallway"],
    ["old-building-hallway", "meadow"],
    ["weight-room", "maze-button-room"],
    ["maze-button-room", "maze-northwest"],
    ["maze-button-room", "weight-room"],
    ["reception-area", "health-club-front"],
    ["lakefront-north", "lakefront-south"],
    ["lakefront-south", "lakefront-north"],
    ["cave-entrance", "misty-room"],
    ["north-end-cave-passage", "gamma-computing-center"],
    ["red-room", "long-hallway-middle"],
    ["computer-room", "receiving-room"],
    ["computer-room", "treasure-room"],
    ["main-maple", "museum-entrance"],
    ["classroom", "top-subway-stairs"],
    ["fourth-vermont", "vermont-station"],
    ["vermont-station", "museum-station"],
    ["endgame-hallway-one", "question-room-one"],
    ["question-room-one", "endgame-hallway-two"],
    ["endgame-hallway-two", "question-room-two"],
    ["question-room-two", "endgame-hallway-three"],
    ["endgame-hallway-three", "question-room-three"],
    ["question-room-three", "endgame-treasure-room"],
    ["endgame-treasure-room", "winners-room"],
  );

  const reachable = new Set<RoomId>();
  const queue: RoomId[] = ["dead-end"];
  while (queue.length > 0) {
    const roomId = queue.shift();
    if (roomId === undefined || reachable.has(roomId)) {
      continue;
    }
    reachable.add(roomId);
    queue.push(...(graph.get(roomId) ?? []));
  }

  const unreachable = roomDefinitions
    .map((room) => room.id)
    .filter((roomId) => roomId !== "urinal-room" && !reachable.has(roomId));
  assert.deepEqual(unreachable, []);
});

void test("every displayed compass exit matches its destination layout", () => {
  const offsets: Readonly<Record<Direction, readonly [number, number]>> = {
    north: [0, -1],
    south: [0, 1],
    east: [1, 0],
    west: [-1, 0],
    northeast: [1, -1],
    southeast: [1, 1],
    northwest: [-1, -1],
    southwest: [-1, 1],
    up: [0, 0],
    down: [0, 0],
    in: [0, 0],
    out: [0, 0],
  };
  const base = createGameState();

  for (const room of roomDefinitions) {
    if (room.region === "Maze") {
      continue;
    }
    const view = createGameView({
      ...base,
      currentRoom: room.id,
      visitedRooms: roomDefinitions.map((candidate) => candidate.id),
    });
    for (const segment of view.locationSegments.flat()) {
      if (segment.kind !== "movement" || segment.action.targetId === null) {
        continue;
      }
      const direction = segment.action.command as Direction;
      if (["up", "down", "in", "out"].includes(direction)) {
        continue;
      }
      const destination = roomDefinitions.find((candidate) => candidate.id === segment.action.targetId);
      if (destination === undefined || destination.region === "Maze") {
        continue;
      }
      const expected = offsets[direction];
      const actual = [
        Math.sign(destination.layout.x - room.layout.x),
        Math.sign(destination.layout.y - room.layout.y),
      ] as const;

      assert.deepEqual(actual, expected, `${room.id} displays ${direction} toward ${destination.id}`);
    }
  }
});

void test("non-maze rooms do not display duplicate destination links", () => {
  const base = createGameState();
  for (const room of roomDefinitions) {
    if (room.region === "Maze" || room.region === "Town") {
      continue;
    }
    const view = createGameView({
      ...base,
      currentRoom: room.id,
      visitedRooms: roomDefinitions.map((candidate) => candidate.id),
    });
    const destinations = view.locationSegments
      .flat()
      .flatMap((segment) =>
        segment.kind === "movement" && segment.action.targetId !== null ? [segment.action.targetId] : [],
      );

    assert.equal(new Set(destinations).size, destinations.length, `${room.id} displays duplicate destination links`);
  }
});

void test("every displayed room destination previews explored or fog consistently", () => {
  const base = createGameState();
  const allRoomIds = roomDefinitions.map((candidate) => candidate.id);

  for (const room of roomDefinitions) {
    const visitedView = createGameView({
      ...base,
      currentRoom: room.id,
      visitedRooms: allRoomIds,
    });
    const fogView = createGameView({
      ...base,
      currentRoom: room.id,
      visitedRooms: ["dead-end", room.id].filter(
        (roomId, index, values): roomId is RoomId => values.indexOf(roomId) === index,
      ),
    });
    const fogSegments = fogView.locationSegments.flat();

    for (const segment of visitedView.locationSegments.flat()) {
      if (segment.kind !== "movement") {
        continue;
      }
      const destination = roomDefinitions.find((candidate) => candidate.id === segment.action.targetId);
      if (destination === undefined || destination.id === room.id) {
        continue;
      }

      assert.equal(segment.preview.explored, true, `${room.id} ${segment.action.command}`);
      assert.equal(segment.preview.roomId, destination.id, `${room.id} ${segment.action.command}`);

      const fogSegment = fogSegments.find(
        (candidate) => candidate.kind === "movement" && candidate.action.command === segment.action.command,
      );
      assert.ok(fogSegment?.kind === "movement", `${room.id} ${segment.action.command}`);
      if (destination.id === "dead-end") {
        assert.equal(fogSegment.preview.explored, true, `${room.id} ${segment.action.command}`);
        assert.equal(fogSegment.preview.roomId, "dead-end", `${room.id} ${segment.action.command}`);
      } else {
        assert.equal(fogSegment.preview.explored, false, `${room.id} ${segment.action.command}`);
        assert.equal(fogSegment.preview.roomId, null, `${room.id} ${segment.action.command}`);
      }
    }
  }
});

function connect(graph: Map<RoomId, RoomId[]>, ...edges: readonly (readonly [RoomId, RoomId])[]) {
  for (const [from, to] of edges) {
    const destinations = graph.get(from);
    if (destinations === undefined) {
      throw new Error(`Unknown graph source "${from}".`);
    }
    destinations.push(to);
  }
}
