# Dunnet

A browser implementation of the classic Emacs Elisp game, initialized from the upstream
[`dunnet.el`](./ref/dunnet.el) reference.

[Play online](https://popovmp.github.io/dunnet/)

![Dunnet browser game](./docs/dunnet.png)

The project is a complete, self-contained adventure that runs from a local file or static hosting without a
server. World data, command definitions, messages, clues, quiz questions, and UI symbols live in external JSON
resources under `src/data`.

## Current state

The game covers all 105 locations, including the opening roads, old building, maze, lake, cave network, deep cave,
computer systems, town and bus, museum, subway, and endgame. Puzzle state, inventory, containers, scoring, random
placement, and prompts are handled by pure, deterministic state transitions in `src/game.ts`.

The browser interface is a button-driven visual command terminal with one `dispatchCommand` path for every action.
The layout renders, in order: status, current-location drawing, discovery minimap, inventory, available actions, and
messages. Structured prompts cover the combination lock, login, FTP, and endgame questions; no free-text command
field is exposed.

- The current-location panel shows the room name, player `@`, visible scenery and items, and legal road or exit
  glyphs. Roads, room items, and carried items dispatch the same commands shown by the action buttons.
- The minimap shows only discovered locations, using `@` for the player, `#` for prior locations, and dots or slashes
  for known connections. Hover and focus previews show departure snapshots for explored locations and spoiler-free
  fog for unvisited ones.
- Inventory shows item categories, weights, capacity, and container contents. Item action menus are populated from
  `GameView.actions`, with disabled reasons shown inline.
- Versioned local storage automatically persists progress, recent messages, clue journal state, departure snapshots,
  and the read-aloud preference. Invalid saves report a restore message and fall back to a safe fresh state.
- Optional read-aloud narration uses story-style spoken actions and expands compass abbreviations to direction names.

Interaction and styling conventions are documented in [`docs/ux-style-guide.md`](./docs/ux-style-guide.md). New content
must reuse those patterns: item action menus, current-location previews, minimap departure previews, fog for
unexplored destinations, and versioned persistence migrations.

## Compatibility deviations

The maze weight puzzle deliberately fixes a placement bug in the frozen Elisp implementation. Original Dunnet stores
the weight only as an object in the maze button room; `put weight on button` delegates to the generic drop command,
and both dropping the weight on the floor and placing it on the button therefore open the northwest passage and
block the ladder up.

This browser version tracks whether the weight is actually on the button. A floor drop leaves the button inactive,
the northwest passage closed, and the ladder up available. The button is held only by `put weight on button`; taking
the weight releases it. Older saves cannot recover that placement distinction, so migration conservatively restores
their maze weight as a floor placement. The player can take it and put it on the button to reactivate the passage.

The visible room drawing presents one spatial link when the legacy map assigns several commands to the same
destination, such as `northeast`/`in` at the building gate or `south`/`southwest`/`out` in the building hallway.
All original command aliases remain accepted by the engine; they are not drawn as separate physical doors.
The hallway description is clarified to match the `uiLayout` direction: its outside door is southwest. Maze exits are
excluded from this presentation rule so every directional choice remains visible. Town `in`/`out` bus commands are
also retained as separate interaction aliases rather than physical room exits.

## Development

```sh
npm install
npm run verify
```

The build writes readable, non-minified JavaScript and CSS to `dist`. The project uses only TypeScript syntax that can be
removed by type erasure.

## Play

[Play online](https://popovmp.github.io/dunnet/)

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
