import { strict as assert } from "node:assert";
import { test } from "node:test";

import { roomDefinitions } from "../src/data.ts";
import type { RoomId } from "../src/game.ts";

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

function connect(graph: Map<RoomId, RoomId[]>, ...edges: readonly (readonly [RoomId, RoomId])[]) {
  for (const [from, to] of edges) {
    const destinations = graph.get(from);
    if (destinations === undefined) {
      throw new Error(`Unknown graph source "${from}".`);
    }
    destinations.push(to);
  }
}
