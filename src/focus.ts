import type { ViewAction } from "./types.ts";

export function selectFocusAction(actions: readonly ViewAction[], activatedCommand: string): ViewAction | null {
  const availableActions = actions.filter((action) => action.disabledReason === null);
  return availableActions.find((action) => action.command === activatedCommand) ?? availableActions[0] ?? null;
}
