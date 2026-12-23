# AGENTS.md

## Purpose

This repository is a browser reimplementation of the original GNU Emacs game
[`ref/dunnet.el`](./ref/dunnet.el) in TypeScript. The purpose is not merely to
reproduce the opening screen. It is to create a complete, inspectable, testable
implementation that is easy to understand and extend.

Keep the browser game self-contained: `index.html` must continue to work from a
local file and from static hosting without a server or service.

## Source of Truth

- Treat `ref/dunnet.el` as the frozen behavioral and content reference.
- Do not edit the reference file.
- Preserve its GPL-3.0-or-later provenance and the original game's attribution.
- Separate **game content and world data** from **engine behavior**.
- Move reusable content into external JSON. Do not copy large world tables or
  long message catalogs directly into TypeScript.
- Deliberately document every compatibility change. Preserve odd behavior only
  when it is part of a game rule or puzzle; do not reproduce Emacs-specific UI
  mechanics, unsafe `eval`, or filesystem behavior in the browser.

## Analysis of the Original Game

`ref/dunnet.el` is a single global-state Elisp program. Its important pieces are:

1. **World data**
   - 105 numbered rooms, indexed `0` through `104`.
   - Each room has a short name and a long description.
   - A 12-direction map covers north, south, east, west, diagonals, up, down,
     in, and out.
   - Map value `-1` means no exit and `255` means a conditional or scripted
     transition.
   - A room may be naturally lit, requiring a lamp elsewhere.

2. **Objects**
   - Portable object IDs `0` through `27` have aliases, room/inventory text,
     optional examination text, weight, points, and simulated Unix filenames.
   - Negative IDs identify fixed scenery and non-portable objects.
   - ID `255` marks content whose description depends on dynamic game state.
   - `dun-room-objects`, silent scenery, inventory, the jar, and the treasure
     room are all mutable object locations and must not be hard-coded into
     command handlers.

3. **Parser and command system**
   - Input is lowercased and tokenized.
   - `the`, `to`, and `at` are ignored before object resolution.
   - Main-game verbs map to specialized command handlers.
   - Some handlers accept aliases, some take one object, and `put` takes two
     objects. `go` delegates to another verb.
   - Unix, FTP, and DOS modes have separate command tables and prompts.

4. **Game state and puzzles**
   - State includes current/last room, visited rooms, inventory, object
     placement, diggable contents, lamp-dependent darkness, jar contents,
     sauna heat, bus status, computer/FTP state, key level, endgame questions,
     score-related treasure movement, and command/save counters.
   - Movement special cases cover doors, the combination lock, bear, train,
     maze, bus, cliff, lake, red room, and collapsing cave entrance.
   - Other puzzles are implemented across take/drop/put, sauna, urinal, bear,
     Unix, FTP, DOS, digging, computer repair, endgame questions, and scoring.
   - The original generates random values for the computer combination, the
     egg location, and endgame question selection. The TypeScript engine must
     make randomness injectable for deterministic tests.

5. **Simulated computer systems**
   - The VAX/Unix, anonymous FTP, file transfer, virtual filesystem, remote
     login, PC boot, and DOS command prompt are puzzle mechanisms, not
     decorative prose.
   - Wizard-mode assignment in Elisp uses runtime `eval`. A browser
     reimplementation must not evaluate user input. If this feature is retained,
     implement an explicit allowlist of known game variables.

6. **Persistence and output**
   - Save files serialize the mutable globals, not static world definitions.
   - Original output is a transcript with room refreshes, prompts, multi-step
     input, and special messages.
   - The browser equivalent should use versioned JSON persistence and structured
     output effects; never execute serialized source.

## Target Architecture

The exact filenames may evolve, but changes should preserve these boundaries:

```text
src/
  data/                  # External JSON resources and typed loaders
    world/
      rooms.json
      items.json
      initial-state.json
    commands/
      dungeon.json
      unix.json
      ftp.json
      dos.json
    content/
      messages.json
      questions.json
    systems.json
  engine/                # Pure game state transitions
  parser/                # Tokenization and command resolution
  modes/                 # Dungeon, Unix, FTP, DOS, and endgame flows
  persistence/           # Versioned save/restore adapters
  ui/                    # Browser DOM and terminal rendering only
  main.ts                # Composition root
tools/
  # Optional one-time/audit extraction helpers for ref/dunnet.el
tests/
```

Rules for this architecture:

- `engine` must not depend on DOM, `window`, `localStorage`, timers, or CSS.
- `ui` must render `CommandResult` values but must not own puzzle rules.
- A command handler receives state plus parsed arguments and returns a new
  state, messages/effects, and any required follow-up prompt. Do not mutate
  shared JSON objects or a hidden global state.
- Keep TypeScript dependency direction one-way:
  `ui -> modes/engine/parser/persistence -> data`.
- Keep room, item, command, and puzzle IDs stable and human-readable. Store the
  original numeric ID as `legacyId` when useful for auditability.
- Do not use stringly typed state for values that can be modeled as closed
  TypeScript unions and validated JSON.

## JSON Resource Rules

Every runtime resource should be readable by a person without opening TypeScript.
Prefer several focused files over one large generated blob.

| Resource             | Contents                                                                                                                    |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `rooms.json`         | ID, `legacyId`, names, descriptions, exits, light status, scenery, special-state descriptions, and initial portable objects |
| `items.json`         | Portable and permanent object IDs, aliases, descriptions, examination text, weight, points, Unix filename, and portability  |
| `initial-state.json` | Starting room, inventory, diggable contents, random-resource policies, and initial mutable flags                            |
| command JSON         | Canonical command ID, aliases, active mode, argument shape, and handler ID; not executable source                           |
| `messages.json`      | Reusable command failures, death text, puzzle narration, scoring, help, and system messages                                 |
| `questions.json`     | Endgame questions and accepted normalized answers                                                                           |
| mode JSON            | Simulated filesystem, FTP responses, DOS files, prompts, and static system listings                                         |
| `systems.json`       | Closed action/rule IDs for transitions that are encoded in the reference and implemented by named TypeScript handlers       |
| `ui-symbols.json`    | Stable ASCII glyphs, labels, and legend entries for rooms, items, scenery, exits, and interaction categories                |

JSON is for **declarative content**, not a second programming language. Keep
conditions, sequencing, and side effects in named TypeScript rules. A JSON
`handlerId`, `ruleId`, or `messageId` may select code; a JSON string must never
contain evaluated code.

Validate JSON at the content boundary. Validation must detect:

- duplicate IDs and aliases;
- missing referenced room, item, message, rule, or handler IDs;
- malformed exits and nonexistent destinations;
- object IDs assigned outside their valid portable/permanent category;
- missing required descriptions;
- weights, scores, and random ranges outside expected bounds.

JSON is bundled into `dist` so direct-file browser play remains functional. Do
not replace imports with runtime `fetch()` unless the no-server requirement is
also preserved.

## State Model

Use a serializable `GameState` composed of focused sections rather than dozens of
module globals. The model must be capable of representing everything saved by
the original `dun-save-game`, plus a save-format version and seed/state for
random generation.

At minimum, state must cover:

- current room, previous display room, last movement, and visited rooms;
- per-room mutable portable objects and fixed initial scenery;
- player inventory, jar contents, and inventory capacity;
- diggable contents already/unresolved;
- current parser/input mode and pending prompts;
- computer, floppy, networking, login, FTP, Unix path, and DOS state;
- key upgrade level, bus usage, open/closed passages, sauna level, and black
  light;
- regular and endgame treasure state, remaining questions, current answer,
  death/win state, and displayed room description mode;
- random seed, combination, command count, and save count.

State transitions must be deterministic when passed the same state, input, and
random state. Return structured effects such as `clear`, mode changes, save
requests, and prompt requests instead of performing UI work inside the engine.

## Pseudo-ASCII User Interface

The browser UI is a button-driven visual command terminal rather than a
transcript-only adventure screen. The player must be able to understand the
current situation without entering `look`, `examine`, or exploration
commands. The game has no free-text command input. Every interaction remains a
normal `dispatchCommand(state, command)` transition, while the visible buttons
provide the command text.

The page has two distinct spatial views:

1. **Current location** is a detailed pseudo-ASCII room drawing. It shows the
   current room name, the player's `@`, all currently visible local scenery and
   portable items, and road/exit glyphs for legal directions. Unvisited
   destinations are not named in this drawing.
2. **Minimap** is a separate discovery aid. It shows only visited locations:
   `@` for the player, `#` for prior locations, and dots/slashes for known
   connections. It never shows unvisited room names, room contents, or distant
   regions.

Text-to-speech is optional and off by default. When enabled, it reads the
current location description immediately and narrates the action before the
result of every later action in natural language. Compass abbreviations such as
`E/W`, `NE/SW`, and `SE/NW` must be expanded to spoken direction names.

Current progress and the read-aloud preference are versioned and persisted in
local storage automatically. A visible Restart link requires confirmation,
restores the initial state, and preserves the voice preference.

Use a layout equivalent to this wireframe:

```text
+- Dunnet  Classic text adventure ----- Restart - Read aloud  -+
| STATUS: Meadow       MODE: Dungeon       TURNS: 014  SCORE: 0|
+- CURRENT LOCATION -----------------------------------------+
| W ........+----------------------+........ E               |
|           | @ MEADOW             |                         |
|           | * lamp   $ silver    |                         |
|           +----------------------+                         |
+- MINIMAP --------------------------------------------------+
| @.........#                                                |
|  \                                                         |
|   #                                                        |
| @ player   # discovered location   . / \\ connection        |
+- INVENTORY ------------------------------------------------+
| shovel [2 lb] | brass key [1 lb] | towel [0 lb]              |
| Capacity: 3 / 11 lb                                         |
+- AVAILABLE ACTIONS ----------------------------------------+
| [Take lamp] [Take silver] [West] [South] [Examine computer] |
| [Inventory] [Score] [Save] [Help]                            |
+- MESSAGE --------------------------------------------------+
| You take the lamp.                                          |
| The new view is ready; no additional exploration is needed. |
+-------------------------------------------------------------+
```

### UI Design Rules

- The detailed current-location panel is the primary spatial screen. The
  discovery minimap is supplementary and must not reveal ahead.
- The current location is marked with `@`. Every currently visible portable
  item, treasure, fixed object, and special exit has a stable ASCII glyph and
  an accessible text name.
- Current-room art and minimap geometry are generated from world data. Do not
  maintain a separate hand-drawn map in the DOM.
- All eventual 105 locations belong to a data-driven `uiLayout` coordinate
  model. This data may support current-room roads and minimap connections, but
  it must not be used to render undiscovered locations.
- Items are not hidden by a lack of `look` once they are in the current room.
  They are visible in the local room drawing and have corresponding actions.
  The minimap intentionally contains no item markers or room names.
- The current-room panel explains darkness, blocked exits, or inaccessible
  transitions when they affect movement. Unavailable actions remain visible
  only when doing so aids understanding and include a disabled reason.
- Legends are generated from `ui-symbols.json`; glyph meaning must never exist
  only in CSS or TypeScript.
- Use text glyphs first and avoid downloaded image/icon dependencies. Add small
  SVG or icon assets only if they improve recognition without making the
  offline page, test suite, or ASCII presentation more complicated.
- Keep the header compact and single-line where practical. The game identity,
  Restart, and Read aloud controls must not force page-level horizontal
  overflow at narrow widths.
- The button list is the primary and only player input surface. Tests may call
  `dispatchCommand` directly, but no browser text-command path should be added
  unless the UX contract is deliberately changed again.
- Read-aloud narration is part of the action contract, not a DOM transcription.
  `ViewAction` carries a natural spoken action, and a pure speech selector
  combines it with the command output.
- Clickable room and inventory items expose object actions through the shared
  accessible action dropdown populated from `GameView.actions`; static items do
  not open an empty menu. Keyboard navigation, outside-click closing, and
  disabled reasons are required.
- Minimap markers and current-location road/direction tokens share one
  `LocationPreview` hover/focus tooltip contract. Explored locations show their
  ASCII departure snapshot; the current room shows its live layout; unvisited
  or unknown destinations show only a spoiler-free fog preview with no room
  name, inventory, exits, or geometry. Unexpected or invalid save history must
  not fabricate snapshots.
- See [`docs/ux-style-guide.md`](./docs/ux-style-guide.md) for the concrete
  interaction rules, CSS classes, state contracts, persistence requirements,
  and new-content checklist. New content must follow that guide rather than
  adding one-off DOM interactions.

### Render Model

The engine or a pure selector module produces one `GameView` after every command.
The browser only renders that value.

```text
GameView
  currentRoom
  activeRegion
  locationRows[]        # current room, local items, and visible road glyphs
  mapRows[]             # discovered-only minimap; no unvisited content
  legend[]              # minimap symbol descriptions
  inventory[]           # name, alias, glyph, weight, container contents
  actions[]             # label, command/spoken text, category, target, reason
  status                # mode, score, turn, capacity, death/win
  messages[]            # output from the just-completed command
  prompt                # optional structured multi-step choice state
```

`actions[]` is the only authority for available actions shown in the UI. It
must be generated by engine rules, not inferred from room descriptions in the
renderer. Action generation should include:

- every legal cardinal, diagonal, vertical, in/out, and conditional movement
  action;
- actions for portable items in the room, carried items, contained items, and
  usable permanent scenery;
- object interactions valid in the current state, such as `take`, `drop`,
  `examine`, `put`, `feed`, `turn`, `press`, `break`, and `use`;
- mode-specific Unix, FTP, and DOS commands;
- always-available commands such as score and help when the current lifecycle
  permits them.

Actions must have exact command text and a natural spoken equivalent. Clicking
`[Take lamp]` calls `dispatchCommand(state, "take lamp")`. Two-stage actions,
such as `put X in Y` or a pending password/answer, create a structured prompt or
second set of buttons instead of silently choosing a target or requiring a
free-text input.

### Update and Accessibility Contract

- Render the complete view before announcing the result. A command is not
  complete until the current-location art, minimap, inventory, actions, status,
  and message panel reflect the returned state.
- Do not append an unbounded transcript to drive the map. Keep a short,
  configurable recent-message log while the current state remains fully
  visible.
- ASCII views retain semantic labels and descriptions even when their visual
  content is symbolic.
- Action buttons expose their command text in an accessible name, keyboard
  focus, and disabled reason.
- After activation, move focus predictably: retain the activated button if it
  still exists, otherwise focus the first available action or the pending
  prompt.
- On narrow screens, preserve this reading order: status, current location,
  minimap, inventory, actions, and messages. ASCII views scroll independently
  rather than collapsing coordinates or causing document-level horizontal
  overflow.
- Respect reduced motion and avoid external assets or network requests.
- Persist after successful state transitions and validate saves at the
  content/persistence boundary. Invalid saves must produce an explicit
  user-facing restore message and a safe fresh state.

### Incremental UI Plan

1. Keep semantic status, current-location, minimap, inventory, action, and
   message panels as separate render targets.
2. Generate current-room art and the discovered-only minimap with pure
   selectors, and verify both ASCII outputs in tests.
3. Keep one `dispatchCommand` path for all action buttons and structured
   prompts.
4. Extract `uiLayout` coordinates and symbols with the full room/item resources.
   Validate every room and item without rendering undiscovered content.
5. Add action grouping and target-aware follow-up choices, including movement,
   carried-item, room-item, scenery, mode, and utility actions.
6. Add multi-step prompts without a DOM-specific command parser.
7. Add keyboard, responsive, reduced-motion, narration, and persistence checks
   after each representative command.

**Exit criterion:** a player can complete the current game entirely from the
current-location drawing, discovery minimap, inventory, structured prompts, and
action buttons.

## Extraction and Parity Workflow

1. Inventory each original table and command before extracting content.
2. Extract room names/descriptions and the 12-direction map together so room
   indices cannot drift from exits.
3. Extract portable and permanent items together with aliases and all text that
   depends on them.
4. Extract initial mutable placement from `dun-room-objects`,
   `dun-room-silents`, `dun-diggables`, and `dun-inventory`.
5. Extract parser aliases and preserve per-mode command tables.
6. Extract static text and puzzle questions. Replace repeated prose with
   stable message IDs only when that improves clarity.
7. Add schema and referential-integrity tests after each extraction batch.
8. Add focused transcript or state-transition tests before deleting any
   prototype TypeScript table.
9. Keep `legacyId` and a small provenance note during migration. Once parity is
   proven, the JSON resources become the maintained source; runtime code must
   not parse Elisp.

Do not attempt to make a textual conversion perfect and call it complete. Verify
semantics with tests for state changes, scoring, item movement, prompts, and
end conditions.

## Implementation Plan

### Chosen Strategy: Foundation by Functionality, Content by Location

Do not extract all 105 rooms and implement every command before testing the UX.
That would make the interface expensive to revise and would postpone feedback.

Use this hybrid sequence:

1. Build one very small reusable **functional foundation**: state transition,
   `GameView`, button dispatch, current-room ASCII art, a discovery-only
   minimap, inventory, narration, and contextual action generation.
2. Validate that foundation with a two-room micro-slice.
3. Expand **by location clusters**. Each cluster is a complete vertical slice:
   JSON content, map layout, required command rules, puzzle effects, visible
   actions, and tests.
4. Review and adjust the UX after every slice. Do not start the next location
   cluster when the previous slice has unclear actions, unreadable maps, or
   awkward interaction flow.

This is preferable to implementing by command family because a location slice
gives meaningful manual play testing: users can move, see all objects, invoke
real actions, and encounter a complete local outcome. It is also preferable to
extracting all locations first because content-only progress would not validate
the main interaction design.

### Step 0: Freeze the UX Contract — Complete

- Define `GameState`, `CommandResult`, `CommandEffect`, `GameView`, and
  `ViewAction` types.
- Keep the current game running while these types are introduced.
- Decide the exact panel order from the pseudo-ASCII wireframe.
- Define one small, stable action schema for movement, object actions, prompts,
  utility commands, and disabled actions.
- Add deterministic state cloning/update helpers so later slice work does not
  create shared mutable globals.

**Review question:** can every action be represented as a label plus exact
command text, or are structured targets required?

**Exit criterion:** the UX and engine have a documented boundary and the existing
two-room behavior still passes its tests.

### Step 1: Two-Room Interactive Prototype — Complete

- Render the current dead end or dirt road as one detailed room drawing and use
  the separate minimap only for discovered locations.
- Show the current location with `@`, the room's boulder/trees, and the player's
  starting lamp in the inventory.
- Replace the transcript as the main interaction surface with current-location
  art, minimap, inventory, actions, and messages.
- Generate buttons for valid exits plus score and help.
- Route every button through one `dispatchCommand`.
- Verify that a button activation updates every panel from the returned
  `GameView`.

**Scope limit:** only the current two rooms and movement are playable. Do not add
the full room catalog yet.

**UX review:** test desktop and narrow layouts, item glyph readability, action
labels, focus behavior, message length, compact header height, and absence of
page-level overflow.

**Exit criterion:** a tester can move east and west, see the active location and
items, inspect inventory, and use actions without typing `look`.

### Step 2: First Content Slice — Opening Roads — Complete

- Extract rooms `1` through `7`: dead end, two roads, fork, building front, bear
  road, and bear hangout.
- Add the slice's items and scenery: trees, coconuts, food, bear, shovel target
  data, and building gate.
- Add room and item layout coordinates for this region.
- Implement only the command handlers needed here: movement, take, drop,
  examine, shake, feed, inventory, and dig.
- Add the bear/food/key interaction and the locked building-front exit.
- Keep contextual unavailable actions understandable without revealing future
  room contents; for example, the gate action is shown only at the building
  front and explains that the brass key is required.

**UX review:** confirm that visible item markers, room-item actions, carried-item
actions, and blocked actions stay understandable when several are available.

**Exit criterion:** a player can finish the opening-region puzzle and unlock the
building gate through buttons alone, with local room art and a discovered-only
minimap.

### Step 3: First Complex Inventory Slice — Old Building

- Extract rooms `8` through `16`: building hallway, mail room, computer room,
  meadow, receiving room, hallway, sauna, hallway end, and weight room.
- Add the lamp, bus license, silver, CPU-related state, sauna dial, and relevant
  scenery markers.
- Add weight/capacity display and item-to-container actions.
- Implement examine, drop, put, turn, eat, and conditional movement as required
  by this location group.
- Test a dark-room transition, taking/dropping items, opening the building,
  sauna heat, and weight-room descent.
- Present computer-related actions, but defer the Unix command mode until the
  dedicated system slice.

**UX review:** test action grouping as the room and inventory grow; no player
should need to remember an item's alias because the button label exposes it.

**Exit criterion:** the old-building loop is playable and the visual inventory
clearly explains weight limits and the location of each item.

### Step 4: Maze, Health Club, Lake, and Cave Entrance

- Extract rooms `17` through `28`, including maze nodes, reception, health
  front, lake shores, hidden area, and cave entrance.
- Add the weight/button passage, life preserver, swimming, cave collapse, and
  directional maze display.
- Add non-geographic minimap cues for the maze, such as anonymous visited-path
  glyphs, without exposing unvisited nodes or changing graph behavior.
- Add death and restart presentation with the final map state preserved.
- Test irreversible movement and make the action list distinguish dangerous
  from ordinary moves by behavior-aware labels only when data or rules justify
  it.

**UX review:** this is the first large minimap test. Verify that anonymous
visited routes remain readable while the current-location panel still gives the
player complete local information.

**Exit criterion:** all maze, water, and entrance paths work through visible
actions; local room art communicates the current identity while the minimap
communicates only discovery history.

### Step 5: Cave Network

- Extract rooms `29` through `46` in smaller sub-slices: upper cave, bedroom
  and bathroom, lower passages, and colored-room loop.
- Add only the interactions reached in each sub-slice: dig, sleep, urinal/flush,
  towel reveal, jar/container state, platinum, chute, and conditional exits.
- Ensure contained objects appear both in inventory detail and on action
  targets.
- Keep discovered regions/floors in the minimap model without adding a distant
  room browser. Current-room art remains the authority for local information.

**UX review:** test floor transitions, minimap traceability, and two-target
actions such as putting an item in the jar or urinal. Hidden/off-screen items
must not become discoverable through the minimap.

**Exit criterion:** the cave network is navigable and every item/container
relationship is visible and actionable.

### Step 6: Deep Cave and PC Preparation

- Extract rooms `47` through `57` plus room `104`.
- Implement the long hallway, stairs, crawlspace, cable, and key-upgrade box as
  separate rule tests.
- Add explicit prompt states for the combination lock.
- Keep Unix/DOS behavior represented by structured machine action buttons and
  terminal modes; do not implement runtime Elisp evaluation.

**UX review:** verify that special prompts feel part of the same interface and
that returning from a prompt restores the map, inventory, and valid actions.

**Exit criterion:** the player can reach and prepare both computer areas, and
the combination prompt completes without bypassing the state engine.

### Step 7: Simulated Unix and FTP

- Implement the VAX Unix command mode as a location-specific extension of the
  existing view/action system.
- Keep the map and inventory visible while the computer panel/prompt is active.
- Extract Unix commands, virtual files, paths, login, FTP, and transfer effects.
- Implement `rlogin`, uncompress, file transfer, and command removal using
  allowlisted handlers.
- Add remote host prompts with deterministic test inputs and never `eval` user
  text.

**UX review:** ensure machine commands can be clicked or selected from a visible
command list without confusing them with dungeon actions. Do not add a
free-text terminal.

**Exit criterion:** the original Unix/FTP puzzle sequence is completable from the
computer panel and returns state correctly to the world.

### Step 8: Simulated PC and DOS

- Implement the floppy/PC boot flow and DOS mode.
- Extract the DOS prompt, directory, `foo.txt`, error text, and combination
  response.
- Keep time, delays, and terminal effects cosmetic; do not make puzzle success
  dependent on real-time waits.
- Test the PC state, floppy requirement, entry into DOS, file display, and
  return to the cave.

**UX review:** validate mode switching, prompt labels, and that the main world
state remains visible enough to prevent disorientation.

**Exit criterion:** the DOS combination puzzle is playable and testable entirely
through the standard `dispatchCommand` path.

### Step 9: Town and Bus System

- Extract rooms `58` through `83`.
- Add the street grid, post office, bus, license, boarding, driving, cliff, gate,
  and mail restrictions as one location slice.
- Render the bus as a visible item carried by movement while the player is
  inside it; do not leave map position as the only indication of bus state.
- Add special transition actions for entering/exiting and for gated movement.
- Validate all street coordinates and symmetric travel routes through resource
  integrity tests.

**UX review:** this tests dense action lists and a vehicle-dependent map. Verify
that the action controls explain whether a movement button walks or drives.

**Exit criterion:** the player can traverse town, board and drive the bus, and
enter the museum with the correct map and action state.

### Step 10: Museum, Subway, and Endgame Access

- Extract rooms `84` through `95`: museum, marine display, maintenance,
  classroom, stations, tunnel, and endgame computer room.
- Add the black light, hidden writing, train, disposal, score gateway, and
  transition to the endgame.
- Validate that the visible item representation never reveals a different
  gameplay state; a clue can be marked as available without itself bypassing
  the required object/action.
- Add a regular-game completion summary showing what has and has not scored.

**UX review:** test clue visibility, nested contextual actions, train
transitions, and the 90-point gateway message.

**Exit criterion:** a complete regular-game route reaches the endgame using
the visual interface.

### Step 11: Endgame and Completion

- Extract rooms `96` through `103`.
- Add the three question rooms, deterministic question selection, answer
  prompts, direction-dependent continuation, endgame treasure, and winner
  state.
- Keep all question prompts and answer choices on the same structured screen
  model. Endgame answers must be selectable actions, not a new text input.
- Add final regular/endgame scoring and victory summary.

**UX review:** ensure the question/action flow does not hide the map, current
direction, inventory, or remaining objective.

**Exit criterion:** a deterministic full playthrough reaches 90 regular points,
110 endgame points, and the winner screen.

### Step 12: Persistence Evolution, Polish, and Expansion

- Extend the already-implemented versioned local persistence whenever a new
  state field is added. Prefer explicit migrations to silently dropping state.
- Test automatic restore in each major mode: world, Unix, FTP, DOS, prompt,
  bus, and endgame.
- Add responsive and accessibility polish, final icon/glyph refinement, and any
  UX adjustments collected during slice reviews.
- Remove superseded prototype fixtures and add examples for extending the game
  with one room, item, command, and puzzle.
- Update user documentation and the data authoring guide.

**Exit criterion:** a full playthrough is automatically saved at every
supported point, restored without unsafe execution, and completed entirely
from visible actions and structured choices.

### Review Gate for Every Step

Before moving to the next step, verify:

1. the slice is playable in the browser;
2. every displayed action works or has an explicit disabled reason;
3. current-location art, minimap position, room objects, inventory, status,
   messages, and narration agree;
4. no `look`/explore command is required to understand the visible slice;
5. each visible action produces the documented state transition and any spoken
   action precedes the spoken output naturally;
6. resource validation and focused tests pass;
7. the interaction has been reviewed at desktop and narrow widths.

Stop and revise the panel layout, action labels, map glyphs, or data model when
a review exposes confusion. Do not compensate for poor UX by adding more prose
or hidden help.

## Testing and Verification

Run the smallest relevant checks while iterating, and run `npm run verify`
before considering a change complete.

Available commands:

- `npm test` - Node test suite
- `npm run typecheck` - strict TypeScript checking
- `npm run lint` - ESLint
- `npm run format:check` - Prettier check
- `npm run spellcheck` - spelling
- `npm run build` - browser bundle
- `npm run verify` - all checks and the build

Add tests for behavior introduced or changed:

- content validation and cross-reference integrity;
- parser aliases, ignored words, unknown verbs, and wrong arity;
- room descriptions, darkness, exits, and special transitions;
- item discovery, transfer, containers, weight limits, and destruction;
- puzzle state changes and irreversible side effects;
- regular and endgame scoring, including score loss;
- deterministic random placement/questions;
- mode transitions and pending multi-step prompts;
- save validation, version rejection/migration, and round trips;
- local current-room ASCII projection, including all current items and roads;
- discovered-only minimap projection, including no unvisited room/content leak;
- action derivation so every displayed button is valid for the current state;
- equivalence between a visible action's exact command and the direct engine
  transition used in automated tests;
- story-style speech narration, direction expansion, and saved voice preference;
- complete view refresh of local art, minimap, inventory, actions, status,
  messages, and persistence after each command;
- responsive and keyboard access to the semantic panels and action buttons.

Do not assert against private implementation details when a state or transcript
assertion proves the behavior. Avoid a single enormous test; group tests around
the rule or subsystem they protect.

## Coding Conventions

- Use the existing strict TypeScript, ESLint, and Prettier configuration.
- Keep syntax erasable: do not introduce parameter properties, enums, namespaces,
  or decorators unless the build configuration is intentionally changed.
- Use `readonly` types for static JSON and immutable transition inputs where
  practical.
- Use `type` imports where required by `verbatimModuleSyntax`.
- Use explicit IDs and exhaustive checks for command/rule unions.
- Prefer small pure functions and named rule handlers over a large conditional
  dispatcher.
- Do not catch broadly and manufacture success-shaped results. Invalid content
  must fail validation with a useful path; invalid saves must be reported to the
  user.
- Never edit `dist` by hand; rebuild generated JavaScript and CSS with
  `npm run build`.

## Definition of Done

A gameplay change is complete only when:

1. its resource data is externalized when it is reusable content;
2. its state transition is deterministic and testable without the browser;
3. relevant aliases, failure cases, and side effects are covered;
4. saves continue to represent the resulting state safely;
5. TypeScript, lint, format, spelling, tests, and build pass;
6. the no-server browser workflow remains intact;
7. the local room, visible item markers, inventory, valid actions, and
   discovery minimap agree after every command without revealing unvisited
   content.
