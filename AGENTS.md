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

## Source Structure

The current source layout is:

```text
src/
  data/                  # External JSON resources
    world/
      rooms.json
      items.json
      initial-state.json
    commands/
      unix.json
      ftp.json
      dos.json
    content/
      messages.json
      clues.json
      questions.json
    ui-symbols.json
    ui-classification.json
  data.ts                # Typed JSON loaders and content definitions
  types.ts               # Closed unions, GameState, CommandResult, and GameView contracts
  game.ts                # Pure state transitions, command dispatch, and view selectors
  persistence.ts         # Versioned save/restore and validation
  speech.ts              # Spoken action and output narration
  action-panel.ts        # Available Actions selection
  action-button.ts       # DOM action button resolution
  focus.ts               # Focus restoration selection
  main.ts                # Composition root and DOM rendering
  styles.css             # Visual presentation
tests/
```

Rules for this structure:

- `game.ts`, `data.ts`, `persistence.ts`, selectors, and speech logic must not
  depend on DOM, `window`, `localStorage`, timers, or CSS.
- `main.ts` renders `GameView` values and dispatches commands; it must not own
  puzzle rules.
- A command handler receives state plus parsed arguments and returns a new
  state, messages/effects, and any required follow-up prompt. Do not mutate
  shared JSON objects or a hidden global state.
- Keep TypeScript dependency direction one-way:
  `main -> game/persistence/speech/action-panel/focus -> data/types`.
- Keep room, item, command, and puzzle IDs stable and human-readable. Store the
  original numeric ID as `legacyId` when useful for auditability.
- Do not use stringly typed state for values that can be modeled as closed
  TypeScript unions and validated JSON.

## JSON Resource Rules

Every runtime resource should be readable by a person without opening TypeScript.
Prefer several focused files over one large generated blob.

| Resource                 | Contents                                                                                                                   |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `rooms.json`             | ID, `legacyId`, names, descriptions, region, layout, exits, light status, scenery, special-state descriptions, and items   |
| `items.json`             | Portable and permanent object IDs, aliases, descriptions, examination text, weight, points, Unix filename, and portability |
| `initial-state.json`     | Starting room, inventory, diggable contents, random-resource policies, and initial mutable flags                           |
| command JSON             | Unix, FTP, and DOS command IDs, labels, aliases, and handler IDs; not executable source                                    |
| `messages.json`          | Reusable command failures, death text, puzzle narration, scoring, help, and system messages                                |
| `clues.json`             | Readable clue sources, examined text, and journal entries                                                                  |
| `questions.json`         | Endgame questions and accepted normalized answers                                                                          |
| `ui-symbols.json`        | Stable ASCII glyphs and labels for the player, discovered locations, and connections                                       |
| `ui-classification.json` | Item categories, glyphs, labels, region atmospheres, and visual classification metadata                                    |

JSON is for **declarative content**, not a second programming language. Keep
conditions, sequencing, and side effects in named TypeScript rules. A JSON
`handlerId` or `messageId` may select code; a JSON string must never contain
evaluated code.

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
local storage automatically. Manual Save snapshots are versioned separately
and named from turns, score, and room. Load presents saved snapshots in an
accessible menu with per-save deletion. A visible Restart link requires
confirmation, restores the initial state, and preserves the voice preference.

Use a layout equivalent to this wireframe:

```text
+- Dunnet  Classic text adventure -- Restart - Save - Load - Read aloud - GH -+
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
- Glyph meaning must be available through semantic labels even when the visual
  map uses symbols.
- Use text glyphs first and avoid downloaded image/icon dependencies. Add small
  SVG or icon assets only if they improve recognition without making the
  offline page, test suite, or ASCII presentation more complicated.
- Keep the header compact and single-line where practical. The game identity,
  Restart, Save, Load, Read aloud, and GitHub link must not force page-level
  horizontal overflow at narrow widths.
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

## Content Provenance and Parity

- `ref/dunnet.el` remains the frozen behavioral and content reference; the
  JSON resources are the maintained runtime source.
- Resource records keep their `legacyId` and provenance where useful.
- Runtime code must not parse Elisp or evaluate user input.
- Parity is verified by tests for state changes, scoring, item movement,
  prompts, and end conditions.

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
