import { strict as assert } from "node:assert";
import { test } from "node:test";

import { selectActionPanelActions } from "../src/action-panel.ts";
import { gameMessages, roomDefinitions } from "../src/data.ts";
import { selectFocusAction } from "../src/focus.ts";
import { createGameState, createGameView, describeRoom, dispatchCommand, runCommand } from "../src/game.ts";
import { createCommandNarration, expandSpokenDirections } from "../src/speech.ts";
import type { CommandResult, GameState, RoomId } from "../src/game.ts";

void test("creates the opening slice with a persistent lamp inventory", () => {
  const state = createGameState();
  const view = createGameView(state);

  assert.equal(state.currentRoom, "dead-end");
  assert.deepEqual(state.inventory, ["lamp"]);
  assert.deepEqual(state.roomObjects["dead-end"], ["shovel"]);
  assert.deepEqual(state.roomObjects["dirt-road"], ["boulder"]);
  assert.deepEqual(state.roomObjects["southeast-road"], ["food"]);
  assert.deepEqual(state.roomObjects["bear-hangout"], ["bear"]);
  assert.equal(view.status.turn, 0);
  assert.equal(view.status.carriedWeight, 1);
  assert.match(describeRoom(state), /dead end of a dirt road/i);
});

void test("moves without mutating the prior state", () => {
  const state = createGameState();
  const result = dispatchCommand(state, "east");

  assert.equal(state.currentRoom, "dead-end");
  assert.equal(result.state.currentRoom, "dirt-road");
  assert.equal(result.state.previousRoom, "dead-end");
  assert.equal(result.state.lastMovement, "east");
  assert.equal(result.state.turn, 1);
  assert.deepEqual(result.state.visitedRooms, ["dead-end", "dirt-road"]);
  assert.deepEqual(result.state.inventory, ["lamp"]);
  assert.equal(result.messages[0], "E/W Dirt road");
});

void test("supports both roads and diagonal directions from the fork", () => {
  const northeast = runCommands(createGameState(), "east", "east", "ne", "ne");
  const southeast = runCommands(createGameState(), "e", "e", "southeast", "se");

  assert.equal(northeast.state.currentRoom, "building-front");
  assert.equal(southeast.state.currentRoom, "bear-hangout");
  assert.equal(runCommands(southeast.state, "nw").state.currentRoom, "southeast-road");
  assert.equal(northeast.state.turn, 4);
});

void test("rejects an invalid exit without changing rooms", () => {
  const result = runCommand(createGameState(), "north");

  assert.equal(result.state.currentRoom, "dead-end");
  assert.equal(result.state.turn, 1);
  assert.deepEqual(result.messages, ["You can't go that way."]);
});

void test("projects only discovered locations as a spoiler-free minimap", () => {
  const startMap = createGameView(createGameState()).mapRows.join("\n");
  const roadMap = createGameView(dispatchCommand(createGameState(), "east")).mapRows.join("\n");
  const forkMap = createGameView(runCommands(createGameState(), "east", "east")).mapRows.join("\n");
  const diagonalMap = createGameView(runCommands(createGameState(), "east", "east", "northeast")).mapRows.join("\n");

  assert.equal(startMap, "@");
  assert.equal(roadMap, "#-@");
  assert.equal(forkMap, "#-#-@");
  assert.doesNotMatch(forkMap, /fork|dirt|building|bear|food|boulder/i);
  assert.match(diagonalMap, /@/);
  assert.match(diagonalMap, /\//);
});

void test("limits the minimap to the current room and six nearby discoveries", () => {
  const state = createGameState();
  const fullyExplored: GameState = {
    ...state,
    currentRoom: "fork",
    visitedRooms: roomDefinitions.map((room) => room.id),
  };
  const view = createGameView(fullyExplored);
  const markerIds = view.mapMarkers.map((marker) => marker.roomId);
  const currentRoom = roomDefinitions.find((room) => room.id === fullyExplored.currentRoom);

  assert.ok(currentRoom);
  assert.equal(view.mapMarkers.length, 7);
  assert.ok(markerIds.includes("fork"));
  for (const neighbor of ["dirt-road", "northeast-road", "southeast-road"] as const) {
    assert.ok(markerIds.includes(neighbor), `Expected directly connected room ${neighbor} in the local map.`);
  }
  assert.ok(view.mapMarkers.every((marker) => fullyExplored.visitedRooms.includes(marker.roomId)));

  const distance = (room: (typeof roomDefinitions)[number]) =>
    Math.hypot(room.layout.x - currentRoom.layout.x, room.layout.y - currentRoom.layout.y);
  const farthest = [...roomDefinitions].sort((left, right) => distance(right) - distance(left))[0];
  assert.ok(farthest);
  assert.ok(!markerIds.includes(farthest.id));

  const nearby = roomDefinitions
    .filter(
      (room) => room.id !== currentRoom.id && !["dirt-road", "northeast-road", "southeast-road"].includes(room.id),
    )
    .sort((left, right) => distance(left) - distance(right) || left.legacyId - right.legacyId)
    .slice(0, 3)
    .map((room) => room.id);
  assert.deepEqual(
    markerIds.filter((roomId) => nearby.includes(roomId)),
    nearby,
  );
});

void test("minimap local windows never include unvisited rooms or their contents", () => {
  const state = createGameState();
  const discovered = ["fork", "dead-end", "dirt-road", "northeast-road", "southeast-road"] as const;
  const view = createGameView({
    ...state,
    currentRoom: "fork",
    visitedRooms: [...discovered],
  });
  const serialized = JSON.stringify({
    rows: view.mapRows,
    markers: view.mapMarkers,
  });

  assert.deepEqual(view.mapMarkers.map((marker) => marker.roomId).sort(), [...discovered].sort());
  assert.doesNotMatch(serialized, /Building front|Bear hangout|Boulder|Coconuts/i);
});

void test("minimap local windows deduplicate self-loop maze rooms", () => {
  const base = createGameState();
  const state: GameState = {
    ...base,
    currentRoom: "maze-northwest",
    visitedRooms: roomDefinitions.map((room) => room.id),
  };
  const view = createGameView(state);
  const markerIds = view.mapMarkers.map((marker) => marker.roomId);

  assert.equal(markerIds.filter((roomId) => roomId === "maze-northwest").length, 1);
  assert.equal(new Set(markerIds).size, markerIds.length);
  assert.ok(markerIds.length <= 7);
  assert.ok(markerIds.includes("maze-thirsty"));
  assert.ok(markerIds.includes("maze-twenty"));
  assert.ok(markerIds.includes("maze-cabbage"));
});

void test("records each room's location art when leaving it", () => {
  const leftDeadEnd = dispatchCommand(createGameState(), "east").state;
  const deadEndSnapshot = leftDeadEnd.roomSnapshots["dead-end"];

  assert.ok(deadEndSnapshot);
  const art = deadEndSnapshot.join("\n");
  assert.match(art, /@ DEAD END/);
  assert.match(art, /\* Shovel/);
  assert.match(art, / - E/);
  assert.equal(leftDeadEnd.roomSnapshots["dirt-road"], null);
  assert.equal(art, createGameView(createGameState()).locationRows.join("\n"));

  const leftWithoutShovel = runCommands(createGameState(), "take shovel", "east").state;
  assert.doesNotMatch(leftWithoutShovel.roomSnapshots["dead-end"]?.join("\n") ?? "", /Shovel/);
});

void test("minimap markers expose departure art as hover tooltips", () => {
  const atDirtRoad = dispatchCommand(createGameState(), "east");
  const view = createGameView(atDirtRoad);
  const deadEnd = view.mapMarkers.find((marker) => marker.roomId === "dead-end");
  const dirtRoad = view.mapMarkers.find((marker) => marker.roomId === "dirt-road");

  assert.ok(deadEnd);
  assert.ok(dirtRoad);
  assert.deepEqual(
    view.mapMarkers.map((marker) => marker.roomId),
    ["dirt-road", "dead-end"],
  );
  assert.equal(deadEnd.glyph, "#");
  assert.equal(deadEnd.current, false);
  assert.equal(deadEnd.row, 0);
  assert.equal(deadEnd.column, 0);
  assert.match(deadEnd.tooltip, /^Dead end\n\n/);
  assert.match(deadEnd.tooltip, /@ DEAD END/);
  assert.match(deadEnd.tooltip, /\* Shovel/);
  assert.equal(deadEnd.artRows?.join("\n"), atDirtRoad.state.roomSnapshots["dead-end"]?.join("\n"));
  assert.equal(dirtRoad.glyph, "@");
  assert.equal(dirtRoad.current, true);
  assert.match(dirtRoad.tooltip, /# Boulder/);
  assert.equal(dirtRoad.artRows?.join("\n"), view.locationRows.join("\n"));
});

void test("minimap tooltip snapshots stay frozen until the room is left again", () => {
  const atDirtRoad = dispatchCommand(createGameState(), "east").state;
  const returned = dispatchCommand(atDirtRoad, "west").state;
  const currentDeadEnd = createGameView(returned).mapMarkers.find((marker) => marker.roomId === "dead-end");

  assert.ok(currentDeadEnd);
  assert.equal(currentDeadEnd.current, true);
  assert.match(currentDeadEnd.tooltip, /\* Shovel/);
  assert.match(
    createGameView(returned).mapMarkers.find((marker) => marker.roomId === "dirt-road")?.tooltip ?? "",
    /# Boulder/,
  );

  const leftAgain = dispatchCommand(dispatchCommand(returned, "take shovel").state, "east").state;
  const updatedDeadEnd = createGameView(leftAgain).mapMarkers.find((marker) => marker.roomId === "dead-end");

  assert.ok(updatedDeadEnd);
  assert.equal(updatedDeadEnd.current, false);
  assert.doesNotMatch(updatedDeadEnd.tooltip, /Shovel/);
});

void test("main-map directions preview explored neighbors and fog unexplored ones", () => {
  const startView = createGameView(createGameState());
  const startEast = findMovementSegment(startView, "east");

  assert.equal(startEast.preview.explored, false);
  assert.equal(startEast.preview.roomId, null);
  assert.match(startEast.preview.tooltip, /Unexplored location/);
  assert.doesNotMatch(startEast.preview.tooltip, /Dirt road|Boulder/i);

  const atDirtRoad = createGameView(dispatchCommand(createGameState(), "east"));
  const west = findMovementSegment(atDirtRoad, "west");
  const east = findMovementSegment(atDirtRoad, "east");

  assert.equal(west.preview.explored, true);
  assert.equal(west.preview.roomId, "dead-end");
  assert.equal(west.preview.name, "Dead end");
  assert.match(west.preview.tooltip, /@ DEAD END/);
  assert.match(west.preview.tooltip, /\* Shovel/);
  assert.equal(
    west.preview.artRows?.join("\n"),
    atDirtRoad.mapMarkers.find((marker) => marker.roomId === "dead-end")?.artRows?.join("\n"),
  );
  assert.equal(east.preview.explored, false);
  assert.match(east.preview.tooltip, /Fog hides this location/);
  assert.doesNotMatch(east.preview.tooltip, /Fork|Soft ground/i);
});

void test("main-map neighbor previews use the snapshot from leaving that room", () => {
  const atForkWithLampDropped = dispatchCommand(
    runCommands(createGameState(), "east", "east").state,
    "drop lamp",
  ).state;
  const backAtDirtRoad = dispatchCommand(atForkWithLampDropped, "west").state;
  const forkPreview = findMovementSegment(createGameView(backAtDirtRoad), "east").preview;

  assert.equal(forkPreview.explored, true);
  assert.equal(forkPreview.roomId, "fork");
  assert.match(forkPreview.tooltip, /! Lamp/);
  assert.match(forkPreview.tooltip, /~ Soft ground/);
});

void test("main-map conditional exits preview previously visited destinations", () => {
  const scenarios: readonly {
    readonly currentRoom: RoomId;
    readonly direction: string;
    readonly destination: RoomId;
  }[] = [
    { currentRoom: "building-front", direction: "northeast", destination: "old-building-hallway" },
    { currentRoom: "treasure-room", direction: "north", destination: "endgame-hallway-one" },
    { currentRoom: "north-end-cave-passage", direction: "west", destination: "gamma-computing-center" },
    { currentRoom: "red-room", direction: "down", destination: "long-hallway-middle" },
  ];

  for (const scenario of scenarios) {
    const base = createGameState();
    const destinationRows = [`@ ${scenario.destination.toUpperCase()}`];
    const explored: GameState = {
      ...base,
      currentRoom: scenario.currentRoom,
      visitedRooms: [...base.visitedRooms, scenario.currentRoom, scenario.destination],
      buildingGateOpen: true,
      inventory: ["lamp", "key"],
      roomSnapshots: {
        ...base.roomSnapshots,
        [scenario.destination]: destinationRows,
      },
    };
    const unexplored: GameState = {
      ...explored,
      visitedRooms: ["dead-end", scenario.currentRoom],
      roomSnapshots: {
        ...explored.roomSnapshots,
        [scenario.destination]: null,
      },
    };

    const visitedPreview = findMovementSegment(createGameView(explored), scenario.direction).preview;
    assert.equal(visitedPreview.explored, true, scenario.currentRoom);
    assert.equal(visitedPreview.roomId, scenario.destination, scenario.currentRoom);
    assert.deepEqual(visitedPreview.artRows, destinationRows, scenario.currentRoom);

    const fogPreview = findMovementSegment(createGameView(unexplored), scenario.direction).preview;
    assert.equal(fogPreview.explored, false, scenario.currentRoom);
    assert.equal(fogPreview.roomId, null, scenario.currentRoom);
    assert.match(fogPreview.tooltip, /Unexplored location/, scenario.currentRoom);
  }
});

void test("draws the current room, local items, and roads separately from the minimap", () => {
  const start = createGameView(createGameState());
  const dirtRoad = createGameView(dispatchCommand(createGameState(), "east"));
  const atFood = createGameView(runCommands(createGameState(), "east", "east", "southeast"));

  assert.match(start.locationRows.join("\n"), /@ DEAD END/);
  assert.match(start.locationRows.join("\n"), /\* Shovel/);
  assert.match(start.locationRows.join("\n"), /\^ Royal palms/);
  assert.doesNotMatch(start.locationRows.join("\n"), /# Boulder/);
  assert.match(start.locationRows.join("\n"), / - E/);
  assert.doesNotMatch(start.locationRows.join("\n"), /Fork|Building front/);
  assert.match(dirtRoad.locationRows.join("\n"), /# Boulder/);
  assert.match(atFood.locationRows.join("\n"), /@ SE\/NW ROAD/);
  assert.match(atFood.locationRows.join("\n"), /\* Food/);
  assert.match(atFood.locationRows.join("\n"), /NW/);
  assert.match(atFood.locationRows.join("\n"), /SE/);
});

void test("aligns room borders across every current-location projection", () => {
  const base = createGameState();

  for (const room of roomDefinitions) {
    const view = createGameView({
      ...base,
      currentRoom: room.id,
      visitedRooms: [room.id],
      inventory: [],
    });
    const firstBorder = view.locationRows.findIndex((row) => row.includes(`+${"-".repeat(10)}`));
    let lastBorder = firstBorder;
    for (let index = firstBorder + 1; index < view.locationRows.length; index += 1) {
      if (view.locationRows[index]?.includes(`+${"-".repeat(10)}`)) {
        lastBorder = index;
        break;
      }
    }
    assert.notEqual(firstBorder, -1, `${room.id} is missing its room border`);
    const expectedColumn = Math.max(
      view.locationRows[firstBorder]?.lastIndexOf("|") ?? -1,
      view.locationRows[firstBorder]?.lastIndexOf("+") ?? -1,
    );

    for (const row of view.locationRows.slice(firstBorder, lastBorder + 1)) {
      const borderColumn = Math.max(row.lastIndexOf("|"), row.lastIndexOf("+"));
      assert.equal(borderColumn, expectedColumn, `${room.id} has a misaligned border`);
    }
  }
});

void test("aligns diagonal labels outward from their roads", () => {
  const scenarios = [
    { roomId: "southeast-road" as const, road: "\\", label: "NW", labelOffset: -2 },
    { roomId: "fork" as const, road: "/", label: "NE", labelOffset: 2 },
    { roomId: "old-building-hallway" as const, road: "/", label: "SW", labelOffset: -2 },
    { roomId: "fork" as const, road: "\\", label: "SE", labelOffset: 2 },
  ];

  for (const scenario of scenarios) {
    const view = createGameView({
      ...createGameState(),
      currentRoom: scenario.roomId,
      visitedRooms: ["dead-end", scenario.roomId],
    });
    const roadRowIndex = view.locationRows.findIndex(
      (row) => row.includes(scenario.road) && !row.includes(scenario.label),
    );
    const labelRowIndex = scenario.label.startsWith("N") ? roadRowIndex - 1 : roadRowIndex + 1;
    const roadColumn = view.locationRows[roadRowIndex]?.indexOf(scenario.road) ?? -1;
    const labelColumn = view.locationRows[labelRowIndex]?.indexOf(scenario.label) ?? -1;

    assert.equal(labelColumn - roadColumn, scenario.labelOffset, scenario.label);
  }
});

void test("projects data-driven item categories and atmosphere", () => {
  const view = createGameView(createGameState());
  const shovel = findItemSegment(view, "shovel");
  const coconut = findItemSegment(view, "coconuts");
  const lamp = view.inventory.find((item) => item.id === "lamp");

  assert.equal(view.atmosphere, "outdoors");
  assert.equal(shovel.category, "tool");
  assert.equal(coconut.category, "hazard");
  assert.equal(lamp?.category, "tool");
});

void test("inventory entries preserve category and nested container details", () => {
  const state = createGameState();
  const view = createGameView({
    ...state,
    inventory: ["jar", "diamond"],
    jarContents: ["nitric"],
  });
  const jar = view.inventory.find((item) => item.id === "jar");
  const diamond = view.inventory.find((item) => item.id === "diamond");

  assert.ok(jar);
  assert.ok(diamond);
  assert.equal(jar.category, "container");
  assert.deepEqual(
    jar.contents.map((item) => item.name),
    ["Nitric acid"],
  );
  assert.equal(diamond.category, "treasure");
});

void test("exposes interactive road and item segments derived from actions", () => {
  const startView = createGameView(createGameState());
  const eastSegment = findMovementSegment(startView, "east");
  assert.equal(eastSegment.text, "E");
  assert.equal(eastSegment.action.targetId, "dirt-road");
  assert.deepEqual(
    eastSegment.action,
    startView.actions.find((action) => action.command === "east"),
  );

  const shovelSegment = findItemSegment(startView, "shovel");
  assert.deepEqual(
    shovelSegment.actions,
    startView.actions.filter((action) => action.category === "object" && action.targetId === "shovel"),
  );
  assert.ok(!startView.locationSegments.flat().some((segment) => segment.kind === "item" && segment.itemId === "lamp"));

  const dirtRoadView = createGameView(dispatchCommand(createGameState(), "east"));
  assert.equal(findMovementSegment(dirtRoadView, "west").text, "W");
  for (const view of [startView, dirtRoadView]) {
    assert.deepEqual(
      view.locationRows,
      view.locationSegments.map((row) => row.map((segment) => segment.text).join("")),
    );
  }

  const gateView = createGameView(runCommands(createGameState(), "east", "east", "ne", "ne"));
  assert.equal(findMovementSegment(gateView, "northeast").action.disabledReason, "Requires brass key");
  assert.ok(startView.locationRows.some((row) => row.trimStart().startsWith(`+${"-".repeat(40)}+`)));
});

void test("removes map and inventory actions from the available actions panel", () => {
  const view = createGameView(createGameState());
  const panelActions = selectActionPanelActions(view);
  const panelCommands = panelActions.map((action) => action.command);

  assert.ok(!panelCommands.includes("east"));
  assert.ok(!panelCommands.includes("take shovel"));
  assert.ok(!panelCommands.includes("examine tree"));
  assert.ok(!panelCommands.includes("shake tree"));
  assert.ok(!panelCommands.includes("examine lamp"));
  assert.ok(!panelCommands.includes("drop lamp"));
  assert.ok(panelCommands.includes("score"));
  assert.ok(panelCommands.includes("help"));
  assert.ok(panelActions.every((action) => action.category === "utility"));

  const lampEntry = view.inventory.find((entry) => entry.id === "lamp");
  assert.ok(lampEntry);
  assert.deepEqual(
    lampEntry.actions.map((action) => action.command),
    ["examine lamp", "drop lamp"],
  );
  assert.deepEqual(
    lampEntry.actions,
    view.actions.filter((action) => action.category === "object" && action.targetId === "lamp"),
  );

  const atForkWithShovel = createGameView(runCommands(createGameState(), "take shovel", "east", "east"));
  const forkPanel = selectActionPanelActions(atForkWithShovel);
  assert.ok(forkPanel.some((action) => action.command === "dig"));
  assert.ok(forkPanel.every((action) => action.category === "utility"));
  assert.ok(!forkPanel.some((action) => action.command === "drop shovel"));

  const atGate = createGameView(runCommands(createGameState(), "east", "east", "ne", "ne"));
  const gatePanel = selectActionPanelActions(atGate);
  assert.ok(!gatePanel.some((action) => action.command === "in"));
  assert.ok(!gatePanel.some((action) => action.command === "southwest"));
  assert.ok(!gatePanel.some((action) => action.command === "examine gate"));
  assert.ok(!gatePanel.some((action) => action.command === "examine lamp"));
  assert.ok(gatePanel.some((action) => action.command === "score"));
});

void test("derives only useful contextual actions and disabled reasons", () => {
  const openingActions = createGameView(createGameState()).actions;
  const atFork = createGameView(runCommands(createGameState(), "east", "east"));
  const atForkWithShovel = createGameView(runCommands(createGameState(), "take shovel", "east", "east"));
  const buildingView = createGameView(runCommands(createGameState(), "east", "east", "ne", "ne"));

  assert.ok(openingActions.some((action) => action.command === "examine tree"));
  assert.ok(openingActions.some((action) => action.command === "shake tree"));
  assert.ok(openingActions.some((action) => action.command === "take shovel"));
  assert.ok(openingActions.some((action) => action.command === "drop lamp"));
  assert.ok(!openingActions.some((action) => action.command === "shake lamp"));
  assert.ok(!openingActions.some((action) => action.command === "look"));
  assert.ok(!openingActions.some((action) => action.command === "inventory"));
  assert.ok(!openingActions.some((action) => action.command === "clear"));
  assert.ok(!openingActions.some((action) => action.command === "dig"));
  assert.equal(atFork.actions.find((action) => action.command === "dig")?.disabledReason, "Requires shovel");
  assert.equal(atForkWithShovel.actions.find((action) => action.command === "dig")?.disabledReason, null);
  assert.equal(
    buildingView.actions.find((action) => action.command === "northeast")?.disabledReason,
    "Requires brass key",
  );
});

void test("a clicked action command and typed command produce identical results", () => {
  const state = createGameState();
  const eastAction = createGameView(state).actions.find((action) => action.command === "east");

  assert.ok(eastAction);
  assert.deepEqual(dispatchCommand(state, "east"), dispatchCommand(state, eastAction.command));
});

void test("creates story-like narration for actions and their output", () => {
  const state = createGameState();
  const eastAction = createGameView(state).actions.find((action) => action.command === "east");
  const dropAction = createGameView(state).actions.find((action) => action.command === "drop lamp");
  assert.ok(eastAction);
  assert.ok(dropAction);

  const movement = dispatchCommand(state, eastAction.command);
  const dropped = dispatchCommand(state, dropAction.command);

  assert.equal(
    createCommandNarration(eastAction, state, movement),
    "You head east. You arrive at east west Dirt road. You are on the continuation of a dirt road. There are more trees on both sides of you. The road continues to the east and west. New location discovered and added to your minimap.",
  );
  assert.equal(createCommandNarration(dropAction, state, dropped), "You drop the lamp.");
});

void test("movement reports a first visit once and exposes inline blocked-exit guidance", () => {
  const east = dispatchCommand(createGameState(), "east");
  assert.equal(east.messages[0], "E/W Dirt road");
  assert.ok(east.messages.includes("New location discovered and added to your minimap."));
  assert.ok(east.highlights?.includes("first-visit"));

  const west = dispatchCommand(east.state, "west");
  const eastAgain = dispatchCommand(west.state, "east");
  assert.ok(!eastAgain.messages.includes("New location discovered and added to your minimap."));

  const atGate = createGameView(runCommands(createGameState(), "east", "east", "northeast", "northeast"));
  assert.deepEqual(atGate.blockedExits, [{ label: "Unlock gate (northeast)", reason: "Requires brass key" }]);
});

void test("take and drop messages identify the item", () => {
  assert.deepEqual(dispatchCommand(createGameState(), "take shovel").messages, ["You take the shovel."]);
  assert.deepEqual(dispatchCommand(createGameState(), "drop lamp").messages, ["You drop the lamp."]);
});

void test("expands every compass abbreviation for voice-over", () => {
  assert.equal(
    expandSpokenDirections("N/S E/W NE/SW NW/SE"),
    "north south east west northeast southwest northwest southeast",
  );
  assert.equal(
    expandSpokenDirections("N S E W NE SE NW SW"),
    "north south east west northeast southeast northwest southwest",
  );
});

void test("takes and drops portable room items while preserving weight", () => {
  const atFood = runCommands(createGameState(), "east", "east", "se");
  const taken = dispatchCommand(atFood.state, "take the food");
  const dropped = dispatchCommand(taken.state, "drop at food");

  assert.ok(taken.state.inventory.includes("food"));
  assert.ok(!taken.state.roomObjects["southeast-road"].includes("food"));
  assert.equal(createGameView(taken).status.carriedWeight, 2);
  assert.ok(!dropped.state.inventory.includes("food"));
  assert.ok(dropped.state.roomObjects["southeast-road"].includes("food"));
});

void test("feed bear removes the food and bear and reveals the key", () => {
  const withFood = runCommands(createGameState(), "east", "east", "se", "take food", "se");
  const fed = dispatchCommand(withFood.state, "feed the bear");

  assert.deepEqual(fed.state.inventory, ["lamp"]);
  assert.ok(!fed.state.roomObjects["bear-hangout"].includes("bear"));
  assert.ok(!fed.state.roomObjects["bear-hangout"].includes("food"));
  assert.ok(fed.state.roomObjects["bear-hangout"].includes("key"));
  assert.match(fed.messages[0] ?? "", /left something behind/i);
});

void test("the bear passage is dangerous only while the bear is present", () => {
  const atBear = runCommands(createGameState(), "east", "east", "se", "take food", "se").state;
  const dangerous = createGameView(atBear).actions.find((action) => action.command === "southeast");
  const fed = dispatchCommand(atBear, "feed bear");
  const afterBear = createGameView(fed).actions.find((action) => action.command === "southeast");

  assert.ok(dangerous);
  assert.equal(dangerous.label, "Southeast (dangerous)");
  assert.equal(dangerous.disabledReason, null);
  assert.ok(afterBear);
  assert.equal(afterBear.disabledReason, "You can't go that way.");
  assert.deepEqual(dispatchCommand(fed.state, "southeast").messages, ["You can't go that way."]);
});

void test("the opening puzzle can unlock the building gate through actions", () => {
  let state = runCommands(
    createGameState(),
    "east",
    "east",
    "southeast",
    "take food",
    "southeast",
    "feed bear",
    "take key",
    "northwest",
    "northwest",
    "northeast",
    "northeast",
  ).state;
  const unlock = createGameView(state).actions.find((action) => action.command === "northeast");

  assert.ok(unlock);
  assert.equal(unlock.disabledReason, null);
  state = dispatchCommand(state, unlock.command).state;

  assert.equal(state.currentRoom, "building-front");
  assert.equal(state.buildingGateOpen, true);
  assert.ok(state.inventory.includes("key"));
  const enter = createGameView(state).actions.find((action) => action.command === "northeast");
  assert.ok(enter);
  assert.equal(enter.disabledReason, null);
  assert.equal(dispatchCommand(state, enter.command).state.currentRoom, "old-building-hallway");
});

void test("the dead-end shovel makes the fork dig puzzle reachable", () => {
  const atFork = runCommands(createGameState(), "east", "east");
  const noShovel = dispatchCommand(atFork.state, "dig");
  const withShovel = runCommands(createGameState(), "take shovel", "east", "east");
  const dug = dispatchCommand(withShovel.state, "dig");
  const dugAgain = dispatchCommand(dug.state, "dig");

  assert.equal(noShovel.messages[0], "You have nothing with which to dig.");
  assert.ok(withShovel.state.inventory.includes("shovel"));
  assert.ok(dug.state.roomObjects.fork.includes("cpu"));
  assert.equal(dug.state.diggables.fork, null);
  assert.ok(createGameView(withShovel.state).actions.some((action) => action.command === "dig"));
  assert.ok(!createGameView(dug).actions.some((action) => action.command === "dig"));
  assert.equal(dugAgain.messages[0], "Digging here reveals nothing.");
});

void test("shaking coconuts is harmless and is not advertised as dangerous", () => {
  const state = createGameState();
  const result = dispatchCommand(state, "shake the coconut");

  assert.equal(result.state.lifecycle, "playing");
  assert.deepEqual(result.messages, ["You cannot shake that."]);
  assert.ok(!createGameView(state).actions.some((action) => action.command === "shake coconut"));
});

void test("taking visible permanent scenery reports that it cannot be moved", () => {
  const atDirtRoad = dispatchCommand(createGameState(), "east").state;
  const result = dispatchCommand(atDirtRoad, "take boulder");
  const elsewhere = dispatchCommand(createGameState(), "take gate");

  assert.deepEqual(result.messages, ["You cannot take that."]);
  assert.deepEqual(elsewhere.messages, ["You don't see that here."]);
});

void test("shaking a palm applies the original deadly result and restart resets state", () => {
  const dead = dispatchCommand(createGameState(), "shake the tree");
  const blocked = dispatchCommand(dead.state, "east");
  const restarted = dispatchCommand(dead.state, "restart");

  assert.equal(dead.state.lifecycle, "dead");
  assert.equal(createGameView(dead).status.dead, true);
  assert.deepEqual(
    createGameView(dead).actions.map((action) => action.command),
    ["restart"],
  );
  assert.equal(blocked.state.currentRoom, "dead-end");
  assert.equal(restarted.state.lifecycle, "playing");
  assert.deepEqual(restarted.state.inventory, ["lamp"]);
  assert.equal(restarted.state.currentRoom, "dead-end");
});

void test("examines visible items and reports the compact inventory", () => {
  const state = createGameState();
  const lamp = dispatchCommand(state, "examine lamp");
  const atDirtRoad = dispatchCommand(lamp.state, "east").state;
  const boulder = dispatchCommand(atDirtRoad, "x the boulder");
  const inventory = dispatchCommand(boulder.state, "inventory");

  assert.match(lamp.messages[0] ?? "", /hand-crafted/);
  assert.match(boulder.messages[0] ?? "", /cannot be moved/i);
  assert.equal(inventory.messages[0], "Inventory: Lamp (1 lb)");
  assert.equal(inventory.state.turn, 4);
});

void test("dangerous actions are ordered safely and include a spoken warning", () => {
  const atBear = runCommands(createGameState(), "east", "east", "se", "take food", "se");
  const view = createGameView(atBear.state);
  const dangerousMove = view.actions.find((action) => action.command === "southeast");
  const shakeBear = view.actions.find((action) => action.command === "shake bear");
  const feedBear = view.actions.find((action) => action.command === "feed bear");

  assert.ok(dangerousMove);
  assert.equal(dangerousMove.spokenAction, "You head southeast. This is dangerous.");
  assert.ok(shakeBear);
  assert.equal(shakeBear.spokenAction, "You shake the bear. This is dangerous.");
  assert.ok(feedBear);
  assert.ok(view.actions.indexOf(feedBear) < view.actions.indexOf(shakeBear));
});

void test("focus falls back to the first enabled action after a command disables itself", () => {
  const atGate = runCommands(
    createGameState(),
    "east",
    "east",
    "se",
    "take food",
    "se",
    "feed bear",
    "take key",
    "nw",
    "nw",
    "ne",
    "ne",
  ).state;
  const opened = dispatchCommand(atGate, "northeast");
  const nextFocus = selectFocusAction(createGameView(opened).actions, "northeast");

  assert.ok(nextFocus);
  assert.equal(nextFocus.command, "northeast");
  assert.equal(nextFocus.disabledReason, null);
});

void test("the building entrance action uses natural speech for the in direction", () => {
  const buildingView = createGameView(runCommands(createGameState(), "east", "east", "ne", "ne"));
  const entrance = buildingView.actions.find((action) => action.command === "in");

  assert.ok(entrance);
  assert.equal(entrance.spokenAction, "You try the key in the gate ahead.");
  assert.doesNotMatch(entrance.spokenAction, /\bthe in\b/);
});

void test("object speech names the destination of a transfer", () => {
  const state = createGameState();
  const atPostOffice: GameState = {
    ...state,
    currentRoom: "post-office",
    visitedRooms: [...state.visitedRooms, "post-office"],
    inventory: ["lamp", "silver"],
  };
  const atDisposal: GameState = {
    ...state,
    currentRoom: "north-end-tunnel",
    visitedRooms: [...state.visitedRooms, "north-end-tunnel"],
    inventory: ["lamp", "ruby"],
  };
  const atUpgradeBox: GameState = {
    ...state,
    currentRoom: "stair-landing",
    visitedRooms: [...state.visitedRooms, "stair-landing"],
    inventory: ["lamp", "key"],
  };

  assert.equal(
    createGameView(atPostOffice).actions.find((action) => action.command === "put silver in drop")?.spokenAction,
    "You mail the silver bar at the post office.",
  );
  assert.equal(
    createGameView(atDisposal).actions.find((action) => action.command === "put ruby in disposal")?.spokenAction,
    "You put the ruby in the garbage disposal.",
  );
  assert.equal(
    createGameView(atUpgradeBox).actions.find((action) => action.command === "put key in box")?.spokenAction,
    "You place the brass key in the upgrade box.",
  );
});

void test("location guidance follows the active prompt, mode, and lifecycle", () => {
  const base = createGameState();
  const inPrompt: GameState = {
    ...base,
    currentRoom: "north-end-cave-passage",
    visitedRooms: [...base.visitedRooms, "north-end-cave-passage"],
    pendingPrompt: { kind: "combination", entered: "" },
  };

  assert.equal(createGameView(base).locationHint, gameMessages.locationHint);
  assert.equal(createGameView(inPrompt).locationHint, gameMessages.locationHintPrompt);
  assert.equal(createGameView({ ...base, mode: "unix" }).locationHint, gameMessages.locationHintMode);
  assert.equal(createGameView({ ...base, lifecycle: "dead" }).locationHint, gameMessages.locationHintEnded);
});

void test("treasure progress follows the scoring reset caused by urine", () => {
  const base = createGameState();
  const view = createGameView({
    ...base,
    score: 0,
    roomObjects: {
      ...base.roomObjects,
      "treasure-room": ["diamond", "urine"],
    },
  });

  assert.equal(view.status.score, 0);
  assert.equal(view.status.treasuresScored, 0);
});

void test("restart after death uses the supplied random source", () => {
  const dead: GameState = { ...createGameState(), lifecycle: "dead" };
  const restarted = dispatchCommand(dead, "restart", () => 0.1);

  assert.equal(restarted.state.lifecycle, "playing");
  assert.equal(restarted.state.combination, 190);
});

void test("clear is represented as a view effect", () => {
  const result = dispatchCommand(createGameState(), "clear");

  assert.deepEqual(result.effects, [{ type: "clear-messages" }]);
  assert.deepEqual(result.state.messageHistory, []);
  assert.deepEqual(createGameView(result).messages, []);
});

void test("keeps a bounded recent-message log and announces only the latest result", () => {
  const first = dispatchCommand(createGameState(), "help");
  const second = dispatchCommand(first.state, "help");
  const view = createGameView(second);

  assert.equal(second.state.messageHistory.length, 6);
  assert.deepEqual(view.messages, second.state.messageHistory);
  assert.deepEqual(view.latestMessages, second.messages);
  assert.notDeepEqual(view.messages, view.latestMessages);

  const cleared = dispatchCommand(second.state, "clear");
  assert.deepEqual(cleared.state.messageHistory, []);
  assert.deepEqual(createGameView(cleared).messages, []);
});

void test("discovers and deduplicates readable clues in the persistent journal", () => {
  const mailroom = {
    ...createGameState(),
    currentRoom: "mailroom" as const,
    visitedRooms: ["dead-end", "mailroom"] as const,
    turn: 10,
  };
  const examined = dispatchCommand(mailroom, "examine bins");
  const examinedAgain = dispatchCommand(examined.state, "examine bins");
  const view = createGameView(examinedAgain);

  assert.deepEqual(examinedAgain.state.discoveredClues, ["mailroom-names"]);
  assert.deepEqual(view.journal, [
    {
      id: "mailroom-names",
      title: "Mailroom names",
      text: "Readable names: Jeffrey Collier, Robert Toukmond, and Thomas Stock.",
    },
  ]);

  const computer = dispatchCommand(
    {
      ...createGameState(),
      currentRoom: "old-building-hallway",
      visitedRooms: ["dead-end", "old-building-hallway"],
      turn: 10,
    },
    "west",
  );
  assert.ok(computer.state.discoveredClues.includes("pokey-name"));
});

void test("room clues are discovered in restored states only when the room is lit", () => {
  const base = createGameState();
  const darkPcArea: GameState = {
    ...base,
    currentRoom: "pc-area",
    visitedRooms: [...base.visitedRooms, "pc-area"],
    inventory: [],
    turn: 10,
  };
  const dark = dispatchCommand(darkPcArea, "help");
  const lit = dispatchCommand({ ...darkPcArea, inventory: ["lamp"] }, "help");

  assert.ok(!dark.state.discoveredClues.includes("pc-instructions"));
  assert.ok(lit.state.discoveredClues.includes("pc-instructions"));
});

void test("records item discoveries, dreams, and generated codes in the journal", () => {
  const base = createGameState();
  const towel = dispatchCommand(
    {
      ...base,
      currentRoom: "red-room",
      visitedRooms: [...base.visitedRooms, "red-room"],
      turn: 10,
    },
    "examine towel",
  );
  const dream = dispatchCommand(
    {
      ...towel.state,
      currentRoom: "bedroom",
    },
    "sleep",
  );
  const combination = dispatchCommand(
    {
      ...dream.state,
      currentRoom: "pc-area",
      mode: "dos",
      floppyInserted: true,
      combination: 731,
    },
    "type foo.txt",
  );
  const view = createGameView(combination);

  assert.ok(combination.state.discoveredClues.includes("towel-character"));
  assert.ok(combination.state.discoveredClues.includes("cave-dream"));
  assert.ok(combination.state.discoveredClues.includes("dos-combination"));
  assert.ok(view.journal.some((clue) => clue.id === "towel-character"));
  assert.ok(view.journal.some((clue) => clue.id === "cave-dream"));
  assert.deepEqual(
    view.journal.find((clue) => clue.id === "dos-combination")?.text,
    "The FOO.TXT file gives the three-digit combination 731.",
  );
});

void test("records successful computer sessions and excavation findings", () => {
  const base = createGameState();
  const pokey = dispatchCommand(
    {
      ...base,
      currentRoom: "computer-room",
      mode: "unix",
      loggedIn: true,
      turn: 10,
    },
    "help",
  );
  const ftp = dispatchCommand(
    {
      ...pokey.state,
      mode: "ftp",
      ftpIdentity: "guest@example.test",
    },
    "help",
  );
  const excavated = dispatchCommand(
    {
      ...ftp.state,
      currentRoom: "fork",
      mode: "dungeon",
      inventory: ["lamp", "shovel"],
    },
    "dig",
  );
  const view = createGameView(excavated);

  assert.ok(excavated.state.discoveredClues.includes("vax-login"));
  assert.ok(excavated.state.discoveredClues.includes("ftp-identity"));
  assert.ok(excavated.state.discoveredClues.includes("dug-cpu"));
  assert.equal(
    view.journal.find((clue) => clue.id === "ftp-identity")?.text,
    "The identity used for anonymous FTP to Gamma was guest@example.test.",
  );
});

void test("records survey findings only after all relevant locations are explored", () => {
  const base = createGameState();
  const townRooms = roomDefinitions
    .filter((room) => room.region === "Town" && room.id !== "post-office")
    .map((room) => room.id);
  const early = dispatchCommand(
    {
      ...base,
      visitedRooms: [...base.visitedRooms, ...townRooms.slice(1)],
      turn: 10,
    },
    "help",
  );
  const explored = dispatchCommand(
    {
      ...early.state,
      visitedRooms: [
        ...new Set<RoomId>([
          ...early.state.visitedRooms,
          ...townRooms,
          "treasure-room",
          "cave-entrance",
          "post-office",
          "north-end-tunnel",
        ]),
      ],
    },
    "help",
  );

  assert.ok(!early.state.discoveredClues.includes("town-corners"));
  assert.ok(!early.state.discoveredClues.includes("treasure-places"));
  assert.ok(explored.state.discoveredClues.includes("town-corners"));
  assert.ok(explored.state.discoveredClues.includes("treasure-places"));
});

function findMovementSegment(view: ReturnType<typeof createGameView>, command: string) {
  const segment = view.locationSegments
    .flat()
    .find((candidate) => candidate.kind === "movement" && candidate.action.command === command);
  assert.ok(segment);
  if (segment.kind !== "movement") {
    throw new Error(`Expected a movement segment for "${command}".`);
  }
  return segment;
}

function findItemSegment(view: ReturnType<typeof createGameView>, itemId: string) {
  const segment = view.locationSegments
    .flat()
    .find((candidate) => candidate.kind === "item" && candidate.itemId === itemId);
  assert.ok(segment);
  if (segment.kind !== "item") {
    throw new Error(`Expected an item segment for "${itemId}".`);
  }
  return segment;
}

function runCommands(state: GameState, ...commands: string[]): CommandResult {
  return commands.reduce<CommandResult>((result, command) => dispatchCommand(result.state, command), {
    state,
    messages: [],
    effects: [],
  });
}
