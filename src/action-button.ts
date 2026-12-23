export interface ActionButtonLike {
  readonly dataset: Readonly<Record<string, string | undefined>>;
  getAttribute(name: string): string | null;
}

interface ClickTargetLike {
  closest(selector: string): unknown;
}

export function resolveActionButton(target: unknown): ActionButtonLike | null {
  if (!isClickTargetLike(target)) {
    return null;
  }

  const candidate = target.closest("button");
  return isActionButtonLike(candidate) ? candidate : null;
}

export function isActionDisabled(button: ActionButtonLike): boolean {
  return button.getAttribute("aria-disabled") === "true";
}

function isClickTargetLike(value: unknown): value is ClickTargetLike {
  return (
    typeof value === "object" &&
    value !== null &&
    "closest" in value &&
    typeof (value as { closest?: unknown }).closest === "function"
  );
}

function isActionButtonLike(value: unknown): value is ActionButtonLike {
  return (
    typeof value === "object" &&
    value !== null &&
    "dataset" in value &&
    typeof (value as { getAttribute?: unknown }).getAttribute === "function"
  );
}
