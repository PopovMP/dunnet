# Dunnet UX and Interaction Style Guide

This guide is the implementation reference for browser UI behavior. New rooms,
items, commands, modes, and puzzles must use these existing patterns instead of
creating one-off DOM interactions.

## Non-negotiable rules

- The game is button-only. Do not add a free-text command input.
- Puzzle rules, action generation, and preview data belong in the engine and
  `GameView` selectors. The browser renders view data and never owns game rules.
- State-dependent actions must be enabled only when their prerequisites are
  satisfied or explain the prerequisite through `disabledReason`. Spoken
  actions must name meaningful destinations, not just the object being moved.
- Never leak an unvisited room's name, exits, items, or layout through the
  minimap, road hover previews, labels, or tooltips.
- Every clickable action uses exact command text and goes through the same
  `dispatchCommand` path as engine tests.
- Prefer text glyphs and CSS. Do not add downloaded icons, fonts, images, or
  network requests.
- Header persistence controls stay compact: Restart, Save, Load, Read aloud,
  then the GitHub source link at the far right. Manual saves are separate from
  auto-saved progress and are named from turn, score, and room.

## Manual saves

- Save creates an additional versioned local snapshot without changing the game
  state or turn count.
- Load opens a keyboard-accessible menu. Each row loads one named snapshot and
  provides a separate `x` control for deletion.
- Save labels are derived from validated `GameState`; names and saved states
  must never be supplied by arbitrary DOM input.
- Loading persists the selected snapshot as current auto-saved progress.
- Invalid save collections produce a visible error and never replace the
  current game with a state that failed validation.

## Panel order and responsive reading order

The semantic panels remain, in order:

1. Status
2. Current location
3. Minimap
4. Inventory
5. Discovered clues
6. Available actions
7. Message

On narrow screens the reading order is unchanged. ASCII regions scroll
independently instead of collapsing coordinates or creating page-level
horizontal overflow.

Hide the clue section while no clues have been discovered. Repeated onboarding
text should disappear after the first turn unless the active mode or prompt
requires more specific guidance.

The discovered-clues journal must retain every fact that a later endgame question
or puzzle step depends on. Clue definitions may trigger from a room, an exact
examination message, or a named state rule; generated values are formatted from
the current validated state so the journal, save history, and visible panel stay
in agreement.

## Current-location drawing

The current-location panel is the primary spatial view.

- It is generated from room data and current state by `createLocationSegments`.
- The player is `@`, the room name is the drawing title, local scenery and
  portable items use the item glyph/name data, and legal directions use
  compass labels and road glyphs.
- `GameView.locationRows` is the plain-text projection.
  `GameView.locationSegments` is the interactive projection used by the DOM.
- Movement segments carry both a `ViewAction` and a `LocationPreview`.
- Item segments carry the item's available `ViewAction` list. Do not infer
  actions from room prose in the renderer.
- A short latest-result callout appears near the drawing. Keep the complete
  transcript in the Message panel, newest first, with bounded visual height.

## Item action dropdown menus

Visible room items and carried inventory items expose their object actions
through one shared dropdown menu pattern.

- Trigger: clicking a clickable room item token in the current-location drawing
  or an inventory item button.
- Item controls set `aria-haspopup="menu"` and `aria-expanded`, and carry the
  item's `data-item-id`.
- Items with no available object actions are rendered as static text or static
  inventory entries; they do not open an empty menu.
- The menu is a `role="menu"` element with an accessible title, menu items with
  `role="menuitem"`, exact command text, and disabled reasons shown inline.
- `ViewAction.targetScope` distinguishes a room object action from an inventory
  action. This keeps menus exact when the same item ID exists both in a room and
  in inventory, as with the carried lamp and meadow lamp.
- Menus are positioned fixed inside the viewport and close on outside click,
  Escape, scroll, resize, or after dispatching an action.
- Keyboard support: ArrowDown, ArrowUp, Home, End, and Escape restore focus to
  the trigger.
- `selectActionPanelActions` removes actions already represented by the local
  room drawing or inventory. The Available Actions panel is for utilities and
  other actions not shown directly on an interactive object.

For new content, add the object actions in engine action generation. The
existing item token and inventory menu will expose them automatically.

## Location hover previews

Two surfaces share the same preview model and tooltip renderer:

- **Minimap markers**: `@` for the current room and `#` for previously visited
  rooms. Markers are keyboard-focusable and show previews on hover or focus.
- **Current-location road/direction tokens**: movement tokens preview the
  adjacent destination when the hovered/focused direction is explicit. The
  preview is shown alongside the normal click-to-move behavior.

### Preview data model

`LocationPreview` is the shared view contract:

```text
LocationPreview
  explored      # false for fog; true for known rooms
  roomId        # known RoomId or null for fog
  name          # room name, or a spoiler-free fog label
  artRows[]     # ASCII location drawing, or null
  tooltip       # complete plain-text tooltip content
```

`LocationMovementSegment.preview` supplies road/direction previews, and
`MapMarker` extends `LocationPreview` with glyph, minimap row/column, and
current-room flag.

### Tooltip behavior and style

- The renderer creates one shared `.location-tooltip` element with
  `role="tooltip"`, containing a monospace `<pre>`.
- Tooltips open on mouse enter or keyboard focus, add `aria-describedby` to the
  trigger while open, and close on mouse leave (unless focused), blur, render,
  scroll, or resize.
- Positioning is fixed and clamped inside the viewport, with flip-above behavior
  near the bottom edge. The tooltip ignores pointer events.
- Explored previews use the default dark panel style and green-accent border.
- Fog previews add `.location-tooltip-fog` with muted grey text and fog-like
  background treatment. Fog content must not reveal a room name, items, exits,
  or layout.
- Do not use native `title` tooltips for ASCII art: browser tooltips are not
  reliably monospace and do not preserve layout.

### Departure snapshots

- `GameState.roomSnapshots` stores the ASCII `locationRows` of each visited room
  at the moment the player leaves it.
- `enterRoom` captures the outgoing room's current drawing before changing
  rooms. Taking, dropping, feeding, digging, or unlocking before leaving is
  therefore reflected in the snapshot; later changes elsewhere do not mutate
  it.
- Minimap previews for prior locations use their departure snapshot. The
  current room previews its live layout.
- Main-map direction previews for explored adjacent rooms use the destination's
  departure snapshot. Unexplored destinations and conditional/unknown
  transitions use the fog preview.
- Version-1 saves migrate to version 2 with empty snapshots. A visited location
  without a recorded snapshot still shows its room name with an explicit
  "No departure view was recorded for this location." message instead of
  inventing history.

For new content, add room exits and item state normally; `createMinimap`,
`createLocationSegments`, and `enterRoom` provide previews and snapshots
automatically. Do not hand-draw tooltip art per room.

## Styling reference

Keep behavior classes stable and reuse them:

| Class or selector           | Purpose                                         |
| --------------------------- | ----------------------------------------------- |
| `.ascii-map`                | Scrollable ASCII panel surface                  |
| `.location-line`            | One current-location drawing row                |
| `.map-token`                | Interactive current-location token              |
| `.map-token.movement-token` | Road/direction button; previews adjacent room   |
| `.map-token.item-token`     | Room item button; opens action menu             |
| `.minimap-line`             | One minimap row                                 |
| `.minimap-marker`           | Focusable minimap room marker; previews history |
| `.location-tooltip`         | Fixed monospace location preview                |
| `.location-tooltip-fog`     | Spoiler-free unexplored preview styling         |
| `.location-result`          | Compact latest command feedback                 |
| `.item-action-menu`         | Shared item dropdown menu                       |
| `.item-action-title`        | Item menu heading                               |
| `.item-action-button`       | Item menu action button                         |
| `.inventory-item-button`    | Carried item that opens the shared action menu  |
| `.inventory-item-static`    | Carried item without available object actions   |
| `.action-reason`            | Inline disabled-action reason                   |
| `.terminal-output`          | Monospace `<pre>` block for computer listings   |
| `.visually-hidden`          | Screen-reader text without visual output        |

Visual direction:

- Dark green-black terminal surface; thin green borders; pale green text.
- Gold/green accents distinguish movement, current markers, and visited markers.
- Fog previews are muted grey-green and visibly less definite than explored
  previews.
- Hover and keyboard focus states must both be visible and use outline-based
  focus treatment. Respect reduced-motion preferences.

## Persistence and validation contract

- UI state must be derivable from `GameState` and `GameView`; do not store DOM
  state in local storage.
- Any new persisted state field requires:
  1. a `GameState` type update and immutable transition update;
  2. save-format validation in persistence;
  3. a version bump and explicit migration of older saves;
  4. round-trip and invalid-save tests.
- Preview snapshots are validated as room-keyed string arrays and may exist only
  for visited rooms.
- Invalid saves produce a user-facing restore message and safe fresh state; never
  silently drop or coerce invalid data.
- Manual snapshots use their own versioned collection and are validated through
  the same `GameState` parser as the current auto-save.

## New content checklist

Before completing a content change, verify:

1. World data and referenced IDs validate.
2. New commands/actions are generated in the engine and appear through existing
   location/inventory/action surfaces, not bespoke DOM handlers.
3. Clickable room items open the shared dropdown; static items do not.
4. Main-map movement tokens show explored neighbor previews and fog for
   unvisited or unknown transitions.
5. Minimap markers show only discovered locations and their departure previews.
6. Leaving a room records the state of its drawing at departure, including any
   items moved, dropped, or revealed before leaving.
7. No unvisited room name, item, or layout appears in labels or tooltips.
8. Keyboard focus, Escape/arrow navigation, scroll/resize closing, responsive
   order, and reduced-motion behavior still work.
9. Persistence round-trips the new state and rejects malformed snapshots.
10. `npm run verify` passes.
