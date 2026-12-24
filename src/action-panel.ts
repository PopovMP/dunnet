import type { GameView, ViewAction } from "./types.ts";

/**
 * Actions that are already available directly on interactive objects: room map
 * roads/items and carried inventory items. They are excluded from the Available
 * Actions panel so the same command is not presented twice. Movement aliases
 * are represented by the canonical spatial exit shown in the room drawing.
 */
export function selectActionPanelActions(view: GameView): readonly ViewAction[] {
  const representedActions = new Set<ViewAction>();
  for (const row of view.locationSegments) {
    for (const segment of row) {
      if (segment.kind === "movement") {
        representedActions.add(segment.action);
      } else if (segment.kind === "item") {
        for (const action of segment.actions) {
          representedActions.add(action);
        }
      }
    }
  }
  for (const entry of view.inventory) {
    for (const action of entry.actions) {
      representedActions.add(action);
    }
  }
  return view.actions.filter((action) => action.category !== "movement" && !representedActions.has(action));
}
