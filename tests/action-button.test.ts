import { strict as assert } from "node:assert";
import { test } from "node:test";

import { isActionDisabled, resolveActionButton } from "../src/action-button.ts";

interface FakeButton {
  readonly dataset: Readonly<Record<string, string | undefined>>;
  getAttribute(name: string): string | null;
}

void test("resolves clicks on nested button content to the action button", () => {
  const button: FakeButton = {
    dataset: { command: "east", spokenAction: "You head east." },
    getAttribute: () => null,
  };
  const labelSpan = {
    closest: (selector: string) => (selector === "button" ? button : null),
  };

  const resolved = resolveActionButton(labelSpan);

  assert.equal(resolved, button);
  assert.equal(resolved.dataset["command"], "east");
  assert.equal(isActionDisabled(resolved), false);
});

void test("ignores clicks outside action buttons and recognizes disabled buttons", () => {
  const disabled: FakeButton = {
    dataset: { command: "dig" },
    getAttribute: (name: string) => (name === "aria-disabled" ? "true" : null),
  };
  const container = {
    closest: () => null,
  };

  assert.equal(resolveActionButton(container), null);
  assert.equal(resolveActionButton(null), null);
  assert.equal(resolveActionButton("text"), null);
  assert.equal(isActionDisabled(disabled), true);
});
