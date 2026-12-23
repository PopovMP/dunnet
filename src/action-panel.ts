import type { GameView, ViewAction } from "./types.ts";

/**
 * Actions that are already available directly on the interactive room drawing.
 * Movement roads and visible room-item menus are excluded from the Available
 * Actions panel so the same command is not presented twice.
 */
export function selectActionPanelActions(view: GameView): readonly ViewAction[] {
  const mapActions = new Set<ViewAction>();
  for (const row of view.locationSegments) {
    for (const segment of row) {
      if (segment.kind === "movement") {
        mapActions.add(segment.action);
      } else if (segment.kind === "item") {
        for (const action of segment.actions) {
          mapActions.add(action);
        }
      }
    }
  }
  return view.actions.filter((action) => !mapActions.has(action));
}
