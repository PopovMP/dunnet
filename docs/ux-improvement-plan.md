# UX Improvement Plan

This plan records the UX, layout, phrase, and engagement audit for Dunnet and
the agreed follow-up work. It complements
[`ux-style-guide.md`](./ux-style-guide.md), [`AGENTS.md`](../AGENTS.md), and
[`ref/dunnet.el`](../ref/dunnet.el).

## Audit summary

### What works well

- Clear panel order: status, current location, minimap, inventory, available
  actions, and messages. The same reading order is preserved on narrow screens.
- Button-only interaction is consistent: every visible action dispatches the
  same command through `dispatchCommand`.
- The discovery minimap, departure snapshots, fog previews, and accessible item
  menus are strong foundations.
- Focus handling, keyboard access, reduced-motion support, and optional
  read-aloud narration are already implemented.
- Room descriptions and messages are consistent and mostly faithful to the
  original game.

### Layout and UX issues to address

1. Primary interactions are visually subtle. Roads and items are clickable, but
   the affordance is easy to miss, and the Available Actions panel often only
   contains utilities.
2. Disabled map exits expose their reason only through `title` and
   screen-reader text instead of an inline explanation.
3. The minimap grows very wide as more locations are discovered and does not
   keep the current room in view.
4. The message panel has no history, so clues disappear after the next action.
5. Prompt states look like ordinary action groups. The combination prompt uses
   a wrapping row of ten digit buttons.
6. Item presentation is monochrome; treasures, tools, containers, clues, and
   hazards are not visually distinguished.
7. Typography and muted-text contrast can be improved.
8. Onboarding is thin: the initial message does not explain the goal or the
   map/inventory interaction model.

### Phrase audit

- Tone is consistently second-person and readable.
- Abrupt generic results such as `Taken.` and `Done.` can become item-aware.
- First visits, score increases, and victories should get clearer feedback.
- Blocked actions should use one consistent wording pattern.
- Victory can include a compact treasure summary and the original game's
  wizard-password payoff.

## Engagement and UX improvement plan

### Phase 1 — Clarity and navigation quick wins

- Add an inline hint that roads and underlined items are clickable.
- Show blocked exit reasons directly under the current-location drawing, using
  the same `disabledReason` strings as the actions.
- Add first-visit feedback and consistent action-result phrasing.
- Raise muted-text contrast and use a stronger monospace font stack.
- Add a one-time onboarding line explaining exploration, examination, treasure
  scoring, and the map/inventory controls.

### Phase 2 — Local minimap window

**Added requirement:** limit the minimap to the current location plus roughly
5–6 surrounding discovered locations instead of rendering the entire discovered
graph.

- Build the minimap from a local window centered on the current room:
  - always include the current room;
  - include up to 5–6 nearby discovered locations, preferring directly connected
    discovered neighbors and then the closest remaining discovered rooms by
    layout distance;
  - keep the existing discovery-only, no-spoiler rules: unvisited rooms, exits,
    items, names, and geometry must never appear.
- Recompute the local window after every successful transition.
- Scroll/center the current marker when the local map still needs overflow.
- Keep departure snapshots and hover/focus previews for every marker shown.
- Extend tests to cover:
  - the window contains the current room plus at most 5–6 surrounding
    discovered locations;
  - distant visited rooms are omitted once the local limit is exceeded;
  - unvisited rooms and contents never leak into the local window;
  - existing opening-map expectations still pass or are updated deliberately.

### Phase 3 — History and clue journal

- Keep a short recent-message log (configurable, roughly 5–8 entries) instead
  of replacing the message panel with only the last result.
- Add a compact discovered-clues section for readable clues: paper text, bone
  writing, signs, mailroom names, towel detail, and other examined clue text.
- Persist the log/journal with an explicit save version migration and
  validation.
- Keep screen-reader/live-region behavior reasonable: announce new results
  without repeatedly reading the entire log.

### Phase 4 — Prompts, progress, and celebration

- Render prompts as a focused card with a clear title, description, and
  progress context.
- Present the combination prompt as digit boxes plus a 3×4 numeric keypad.
- Show endgame question progress and keep answer choices large and clear.
- Add a score/treasure progress indicator to the status area.
- Emphasize score increases and first-time discoveries without violating
  reduced-motion preferences.
- Add a victory summary with treasure progress and the original game's
  wizard-password payoff.

### Phase 5 — Visual interaction cues and atmosphere

- Add data-driven item category styling and glyph legends:
  - treasure, tool, container, clue, hazard, and scenery categories;
  - blocked versus available exits.
- Add subtle region-based CSS atmosphere (outdoors, cave, town, museum,
  endgame) driven by room region data, with no external assets or network
  requests.
- Improve inventory grouping: weight bar, nested jar contents, and clear
  treasure versus tool distinction.

## Validation rules for the plan

- Preserve the approved button-only interaction model and panel order.
- Preserve the offline, direct-file browser workflow.
- Keep puzzle rules, action generation, and preview data in the engine and
  `GameView` selectors.
- Never leak unvisited room names, exits, items, or layout.
- Update the persistence schema and migrations whenever new view state is saved.
- Add focused tests for each behavior change and run `npm run verify` before
  considering a phase complete.
