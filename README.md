# Dunnet

A browser implementation of the classic Emacs Elisp game, initialized from the upstream
[`dunnet.el`](./ref/dunnet.el) reference.

## Development

```sh
npm install
npm run verify
```

The build writes readable, non-minified JavaScript and CSS to `dist`. The project uses only TypeScript syntax that can be
removed by type erasure.

## Step 0–3 UX contract

The reusable interaction and styling patterns are documented in
[`docs/ux-style-guide.md`](./docs/ux-style-guide.md). New content must reuse those patterns, including item dropdown
menus, current-location road previews, minimap departure previews, fog for unexplored destinations, and versioned
persistence migrations.

The prototype renders one pure `GameView` in this panel order: status, current location, minimap, inventory, available
actions, and messages.
Every visible action contains exact command text and calls the same `dispatchCommand` path. A game transition returns
immutable state, messages, and structured effects; the browser renderer does not own puzzle rules. The optional
text-to-speech switch reads the current location when enabled and command output thereafter.

The minimap contains only discovered locations. It uses `@` for the player, `#` for prior locations, and dots or slashes
for connections, without exposing undiscovered room names or contents. Hovering or focusing a minimap marker shows a
monospace title preview of that location's ASCII layout and items as they were when the room was last left; the current
room previews its live layout. Road and direction tokens in the current-location drawing show the same preview for explored
neighbors; unexplored destinations appear only as a foggy placeholder without revealing their name or contents.

The opening slice contains rooms 1 through 7, the initial lamp and dead-end shovel, the road/fork map, coconuts and
trees, the dirt-road boulder, food, the bear, the brass key, the fork's dig target, and the locked building gate. Its
commands support movement, inventory transfer, inspection, shaking, feeding, and digging. The shovel reveals the fork's
CPU card, and the key opens the gate.

The old-building slice adds rooms 8 through 16: the building hallway, mailroom, VAX room, meadow, receiving area,
south/north hallways, sauna, and weight room. It includes the bus license, silver bar, weight and life preserver,
CPU-board installation, lamp-dependent darkness and grues, the sauna dial and its lethal fourth heat level, capacity
checks, and conditional or explicitly disabled boundaries to the next slices. The Unix console remains a visible,
disabled next-slice action after the VAX is repaired. Progress and the read-aloud preference are restored automatically
from local storage.

Rooms 17 through 29 add the weight/button maze, health-club exit, lake swimming, hidden emerald, treasure chute,
irreversible cave entrance, and misty room. Treasure chute deposits update the regular score, while the original
sauna also melts the wax statuette into a diamond and destroys an overheated floppy disk.

Rooms 30 through 46 add the full upper and lower cave network, bedroom, bathroom, visible urinal contents, flush
scoring, the platinum dig puzzle, and the colored-room loop. Taking the red-room towel exposes the next passage.

Rooms 47 through 57 and 104 add the deep hallways, stair network, crawlspace, PC preparation area, Gamma, the
key-upgrade box, axe/cable return flow, and a persisted three-digit combination prompt. No terminal text input is
introduced; the prompt is completed with button choices.

The VAX now supports a structured Unix login, virtual room/filesystem actions, paper decompression, binary and ASCII
FTP transfers, command removal, and rlogin to Gamma. Computer prompts and modes remain part of the same `GameView`, with
the world drawing and inventory still visible while terminal actions are selected.

The PC area supports floppy insertion, reset/no-disk behavior, DOS directory output, `foo.txt` combination disclosure,
binary-file rejection, and return to the cave. Real-time delays and text-entry boot prompts are deliberately cosmetic and
do not gate the puzzle.

Rooms 58 through 83 implement the full town street graph, post-office mail restrictions, randomized egg placement,
coins, bus licensing/boarding/driving, visible moving bus state, museum gate, and the deadly Oaktree cliff.

Rooms 84 through 95 implement the museum, jar contents and acid explosion, black-light bone clue, subway train,
disposal scoring, classroom lock, and the 90-point Unix endgame gateway.

Rooms 96 through 103 finish the randomized question halls, direction-aware answers, endgame treasure transport, bill and
Mona Lisa scoring, and the 110-point winner state. All questions are answered through structured choice buttons.

The current-location drawing is interactive: road glyphs dispatch the same movement commands as the action buttons, and
clicking a room item opens an accessible action menu populated from the current `GameView.actions` list. Carried items
in the inventory open the same action menu, while the Available Actions panel keeps only utilities that are not already
represented by a map or inventory interaction.

Action buttons are contextual: unavailable actions show their reason inline and remain keyboard-focusable, while
no-op actions such as shaking carried items are not advertised. The Dig action appears only where something is buried,
and dangerous actions are labeled and warned about in narration.

## Audit, refactor, and bug-fix prompt

Use this prompt for a review pass before starting the next content slice:

```text
Audit, refactor, and bug-fix the current Dunnet implementation without adding
new gameplay content. Treat ref/dunnet.el and AGENTS.md as the frozen behavior
and design references. The complete browser scope now covers all rooms and Steps 0–11.
or simulated systems.

Preserve the approved UX: button-only actions, compact header, detailed
current-location ASCII art, a separate discovery-only minimap with no future
spoilers, no free-text command field, local-state persistence, confirmed
restart, and optional story-style text-to-speech with natural direction names.

Inspect state immutability, resource validation, command/action validity,
disabled-action reasons, local room rendering, discovered-only minimap
projection, speech narration, local-storage validation, and focus behavior.
Look for high-confidence correctness bugs, unsafe fallback behavior, stale plan
assumptions, and unnecessary complexity. Make surgical fixes only; do not
rewrite working code for style and do not change the approved visual design.

Add focused tests for each bug or refactor that changes behavior. Run
npm run verify. Report the concrete findings fixed, tests added, and any
remaining blocker that requires a design decision. If no bug is found, say so
and stop without implementing additional content.
```

## Play

Build once, then open [`index.html`](./index.html) directly in a browser:

```sh
npm run build
```

The relative asset paths and classic script bundle allow the game to run both from a local file and from GitHub Pages
without a web server.

## Commands

- `npm test` - run the Node test suite
- `npm run typecheck` - check TypeScript
- `npm run lint` - lint TypeScript
- `npm run format:check` - check formatting
- `npm run spellcheck` - check spelling
- `npm run build` - compile browser JavaScript and CSS
- `npm run verify` - run every check and build
