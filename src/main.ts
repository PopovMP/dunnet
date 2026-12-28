import { createGameState, createGameView, dispatchCommand } from "./game.ts";
import { gameMessages } from "./data.ts";
import { selectActionPanelActions } from "./action-panel.ts";
import { isActionDisabled, resolveActionButton } from "./action-button.ts";
import { selectFocusAction } from "./focus.ts";
import { createCommandNarration, formatMessageForSpeech } from "./speech.ts";
import {
  deleteGameSnapshot,
  listGameSaves,
  loadGameSnapshot,
  loadGameState,
  loadSpeechPreference,
  saveGameSnapshot,
  saveGameState,
  saveSpeechPreference,
} from "./persistence.ts";
import { recentMessageLimit } from "./types.ts";
import type { PersistenceStorage } from "./persistence.ts";
import type { ActionCategory, GameView, LocationPreview, MapMarker, ViewAction } from "./types.ts";

const statusRoom = requireElement("#status-room");
const statusMode = requireElement("#status-mode");
const statusTurn = requireElement("#status-turn");
const statusScore = requireElement("#status-score");
const statusProgressElement = requireElement("#status-progress");
const statusTreasures = requireElement("#status-treasures");
const gameTerminal = requireElement("#game-terminal");
const map = requireElement("#map");
const mapRows = requireElement("#map-rows");
const locationMap = requireElement("#location-map");
const locationRows = requireElement("#location-rows");
const latestResult = requireElement("#latest-result");
const locationName = requireElement("#location-name");
const mapRegion = requireElement("#map-region");
const mapDescription = requireElement("#map-description");
const roomDescription = requireElement("#room-description");
const locationHint = requireElement("#location-hint");
const blockedExits = requireElement("#blocked-exits");
const inventory = requireElement("#inventory");
const capacity = requireElement("#capacity");
const capacityProgressElement = requireElement("#capacity-progress");
const actions = requireElement("#actions");
const messages = requireElement("#messages");
const cluePanel = requireElement("#clue-panel");
const journal = requireElement("#clue-journal");
const messageAnnouncement = requireElement("#message-announcement");
const victorySummary = requireElement("#victory-summary");
const saveButtonElement = requireElement("#save-button");
const loadButtonElement = requireElement("#load-button");
const loadControlElement = requireElement("#load-control");
const loadMenuElement = requireElement("#load-menu");
const speechToggleElement = document.querySelector("#speech-toggle");
const restartLink = document.querySelector("#restart-link");

if (
  !(speechToggleElement instanceof HTMLInputElement) ||
  !(restartLink instanceof HTMLAnchorElement) ||
  !(saveButtonElement instanceof HTMLButtonElement) ||
  !(loadButtonElement instanceof HTMLButtonElement)
) {
  throw new Error("The Dunnet interface could not be initialized.");
}
if (!(statusProgressElement instanceof HTMLProgressElement)) {
  throw new Error("The Dunnet score progress could not be initialized.");
}
if (!(capacityProgressElement instanceof HTMLProgressElement)) {
  throw new Error("The Dunnet capacity progress could not be initialized.");
}
const statusProgress = statusProgressElement;
const capacityProgress = capacityProgressElement;

const speechToggle = speechToggleElement;
const saveButton = saveButtonElement;
const loadButton = loadButtonElement;
const loadControl = loadControlElement;
const loadMenu = loadMenuElement;
let storage: PersistenceStorage | null = null;
let state = createFreshGameState();
let initialMessages = [gameMessages.onboarding];
let speechEnabled = false;
let openItemMenu: { readonly anchor: HTMLButtonElement; readonly menu: HTMLElement } | null = null;
let openLocationTooltip: { readonly anchor: HTMLElement; readonly tooltip: HTMLElement } | null = null;

try {
  storage = window.localStorage;
} catch (error) {
  initialMessages.push(`Local storage is unavailable. ${errorMessage(error)}`);
}

if (storage !== null) {
  try {
    const savedState = loadGameState(storage);
    if (savedState !== null) {
      state = savedState;
      initialMessages = [`Your previous game has been restored at ${createGameView(state).currentRoom.name}.`];
    }
  } catch (error) {
    initialMessages.push(`Local progress could not be restored. ${errorMessage(error)}`);
  }

  try {
    speechEnabled = loadSpeechPreference(storage);
  } catch (error) {
    initialMessages.push(`The read-aloud preference could not be restored. ${errorMessage(error)}`);
  }
}

speechToggle.checked = speechEnabled;
render(createGameView(state, initialMessages));
updateSaveControls();

const speechAvailable = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

if (!speechAvailable) {
  speechToggle.disabled = true;
  speechToggle.parentElement?.setAttribute("title", "Text-to-speech is unavailable.");
}

if (speechAvailable && speechEnabled) {
  speak(createGameView(state).currentRoom.description);
}

speechToggle.addEventListener("change", () => {
  if (!speechToggle.checked) {
    window.speechSynthesis.cancel();
    persistSpeechPreference();
    return;
  }

  persistSpeechPreference();
  speak(createGameView(state).currentRoom.description);
});

restartLink.addEventListener("click", (event) => {
  event.preventDefault();
  if (
    !window.confirm(
      "Restart Dunnet from the Dead End? Your current progress will be lost, but the read-aloud preference will be kept.",
    )
  ) {
    return;
  }

  state = createFreshGameState();
  const restartMessages = [
    "The adventure has restarted. You begin again at the Dead End.",
    createGameView(state).currentRoom.description,
  ];
  const saveError = persistGameState();
  if (saveError !== null) {
    restartMessages.push(saveError);
  }
  render(createGameView(state, restartMessages));
  speak(restartMessages.join(" "));
  actions.querySelector<HTMLButtonElement>("button:not([aria-disabled='true'])")?.focus();
});

saveButton.addEventListener("click", () => {
  if (storage === null) {
    renderMessage("Local storage is unavailable, so this game cannot be saved.");
    return;
  }

  try {
    const save = saveGameSnapshot(storage, state);
    renderMessage(`Saved: ${save.label}.`);
  } catch (error) {
    renderMessage(`The game could not be saved. ${errorMessage(error)}`);
  }
});

loadButton.addEventListener("click", () => {
  if (loadMenu.hidden) {
    openLoadMenu();
  } else {
    closeLoadMenu();
  }
});

loadMenu.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const button = target.closest<HTMLButtonElement>("button[data-save-id]");
  const saveId = button?.dataset["saveId"];
  if (button === null || saveId === undefined || storage === null) {
    return;
  }
  event.stopPropagation();
  if (button.dataset["saveAction"] === "delete") {
    deleteSave(saveId);
  } else if (button.dataset["saveAction"] === "load") {
    loadSave(saveId);
  }
});

actions.addEventListener("click", (event) => {
  const button = resolveActionButton(event.target);
  if (button === null || isActionDisabled(button)) {
    return;
  }

  dispatchFromButton(button, event.detail > 0);
});

locationRows.addEventListener("click", (event) => {
  const button = resolveActionButton(event.target);
  if (button === null || button.dataset["itemId"] !== undefined || isActionDisabled(button)) {
    return;
  }

  dispatchFromButton(button, event.detail > 0);
});

document.addEventListener("click", (event) => {
  const target = event.target;
  if (
    openItemMenu !== null &&
    target instanceof Node &&
    !openItemMenu.menu.contains(target) &&
    !openItemMenu.anchor.contains(target)
  ) {
    closeItemMenu();
  }
  if (!loadMenu.hidden && target instanceof Node && !loadControl.contains(target)) {
    closeLoadMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (!loadMenu.hidden) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeLoadMenu();
      loadButton.focus();
      return;
    }
    const menuItems = Array.from(loadMenu.querySelectorAll<HTMLButtonElement>("button[data-save-id]"));
    if (menuItems.length > 0 && ["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) {
      event.preventDefault();
      const activeIndex =
        document.activeElement instanceof HTMLButtonElement ? menuItems.indexOf(document.activeElement) : -1;
      if (event.key === "Home") {
        menuItems[0]?.focus();
      } else if (event.key === "End") {
        menuItems[menuItems.length - 1]?.focus();
      } else if (event.key === "ArrowDown") {
        menuItems[(activeIndex + 1) % menuItems.length]?.focus();
      } else {
        menuItems[(activeIndex - 1 + menuItems.length) % menuItems.length]?.focus();
      }
      return;
    }
  }
  if (openItemMenu === null) {
    return;
  }
  if (event.key === "Escape") {
    event.preventDefault();
    const anchor = openItemMenu.anchor;
    closeItemMenu();
    anchor.focus();
    return;
  }
  if (event.key !== "ArrowDown" && event.key !== "ArrowUp" && event.key !== "Home" && event.key !== "End") {
    return;
  }
  const menuItems = Array.from(openItemMenu.menu.querySelectorAll<HTMLButtonElement>("button[data-command]"));
  if (menuItems.length === 0) {
    return;
  }
  event.preventDefault();
  const activeIndex =
    document.activeElement instanceof HTMLButtonElement ? menuItems.indexOf(document.activeElement) : -1;
  if (event.key === "Home") {
    menuItems[0]?.focus();
  } else if (event.key === "End") {
    menuItems[menuItems.length - 1]?.focus();
  } else if (event.key === "ArrowDown") {
    menuItems[(activeIndex + 1) % menuItems.length]?.focus();
  } else {
    menuItems[(activeIndex - 1 + menuItems.length) % menuItems.length]?.focus();
  }
});

window.addEventListener("resize", () => {
  closeItemMenu();
  closeLocationTooltip();
  closeLoadMenu();
});
document.addEventListener(
  "scroll",
  (event) => {
    closeLocationTooltip();
    if (openItemMenu !== null && event.target instanceof Node && openItemMenu.menu.contains(event.target)) {
      return;
    }
    closeItemMenu();
    closeLoadMenu();
  },
  true,
);

function dispatch(command: string, spokenAction: string, pointerActivated = false): void {
  const previousState = state;
  const action = createGameView(state).actions.find((viewAction) => viewAction.command === command);
  const result = dispatchCommand(state, command, () => Math.random());
  state = result.state;
  const saveError = persistGameState();
  const completedResult =
    saveError === null
      ? result
      : {
          ...result,
          state: {
            ...result.state,
            messageHistory: [...result.state.messageHistory, saveError].slice(-recentMessageLimit),
          },
          messages: [...result.messages, saveError],
        };
  const view = createGameView(completedResult);
  render(view);
  speak(
    createCommandNarration(
      action ?? {
        label: command,
        command,
        spokenAction,
        category: "utility",
        targetScope: "utility",
        targetId: null,
        disabledReason: null,
      },
      previousState,
      completedResult,
    ),
  );

  const focusAction = selectFocusAction(view.actions, command);
  const enabledButtons = [
    ...Array.from(locationRows.querySelectorAll<HTMLButtonElement>("button[data-command]:not([aria-disabled='true'])")),
    ...Array.from(actions.querySelectorAll<HTMLButtonElement>("button[data-command]:not([aria-disabled='true'])")),
  ];
  const matchingButton = enabledButtons.find((button) => button.dataset["command"] === focusAction?.command);
  if (matchingButton !== undefined) {
    focusAfterAction(matchingButton, pointerActivated);
    return;
  }
  const targetId = focusAction?.targetId;
  const itemButton =
    targetId === null || targetId === undefined
      ? undefined
      : [
          ...Array.from(locationRows.querySelectorAll<HTMLButtonElement>("button[data-item-id]")),
          ...Array.from(inventory.querySelectorAll<HTMLButtonElement>("button[data-item-id]")),
        ].find((button) => button.dataset["itemId"] === targetId);
  focusAfterAction(itemButton ?? enabledButtons[0], pointerActivated);
}

function focusAfterAction(element: HTMLElement | undefined, pointerActivated: boolean): void {
  element?.focus();
  if (pointerActivated) {
    closeLocationTooltip();
  }
}

function render(view: GameView): void {
  statusRoom.textContent = view.status.won
    ? `${view.currentRoom.name} (winner)`
    : view.status.dead
      ? `${view.currentRoom.name} (dead)`
      : view.currentRoom.name;
  statusMode.textContent = view.status.mode;
  statusTurn.textContent = String(view.status.turn).padStart(3, "0");
  statusScore.textContent = `${String(view.status.score)} / ${String(view.status.maximumScore)}`;
  statusProgress.max = view.status.maximumScore;
  statusProgress.value = view.status.score;
  statusProgress.setAttribute(
    "aria-label",
    `Score progress: ${String(view.status.score)} of ${String(view.status.maximumScore)} points`,
  );
  statusTreasures.textContent = `${String(view.status.treasuresScored)} / ${String(view.status.maximumTreasures)} treasures`;
  gameTerminal.dataset["atmosphere"] = view.atmosphere;

  mapRegion.textContent = view.activeRegion;
  renderMinimap(view);
  locationName.textContent = view.currentRoom.name;
  renderLocation(view);
  renderLatestResult(view);
  locationMap.setAttribute("aria-label", `Current location: ${view.currentRoom.name}. ${view.currentRoom.description}`);
  map.setAttribute(
    "aria-label",
    `Discovered-location minimap. Current location: ${view.currentRoom.name}. Hover or focus a location marker to preview the layout from when you left it.`,
  );
  mapDescription.textContent = [
    `Current location: ${view.currentRoom.name}.`,
    `Region: ${view.activeRegion}.`,
    view.currentRoom.description,
  ].join(" ");
  roomDescription.textContent = view.currentRoom.description;
  locationHint.textContent = view.locationHint;
  locationHint.hidden = view.status.turn > 0 && view.locationHint === gameMessages.locationHint;
  renderBlockedExits(view);

  renderInventory(view);
  renderActions(view);
  renderVictory(view);
  renderJournal(view);
  renderMessages(view);
}

function renderBlockedExits(view: GameView): void {
  const entries = view.blockedExits.map((exit) => {
    const item = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = exit.label;
    item.append(label, document.createTextNode(`: ${exit.reason}`));
    return item;
  });
  blockedExits.replaceChildren(...entries);
  blockedExits.toggleAttribute("hidden", entries.length === 0);
}

function renderMinimap(view: GameView): void {
  closeLocationTooltip();
  const markers = new Map(view.mapMarkers.map((marker) => [markerKey(marker.row, marker.column), marker]));
  const rows = view.mapRows.map((row, rowIndex) => {
    const line = document.createElement("span");
    line.className = "minimap-line";
    let plainText = "";
    const flushPlainText = () => {
      if (plainText.length > 0) {
        line.append(document.createTextNode(plainText));
        plainText = "";
      }
    };

    for (let column = 0; column < row.length; column += 1) {
      const marker = markers.get(markerKey(rowIndex, column));
      if (marker === undefined) {
        plainText += row.charAt(column);
        continue;
      }
      flushPlainText();
      line.append(createMinimapMarker(marker));
    }
    flushPlainText();
    return line;
  });
  mapRows.replaceChildren(...rows);
  centerMinimapOnCurrentLocation();
}

function centerMinimapOnCurrentLocation(): void {
  const marker = mapRows.querySelector<HTMLElement>("[data-current='true']");
  if (marker === null) {
    return;
  }

  const mapBounds = map.getBoundingClientRect();
  const markerBounds = marker.getBoundingClientRect();
  map.scrollLeft += markerBounds.left - mapBounds.left - (map.clientWidth - markerBounds.width) / 2;
  map.scrollTop += markerBounds.top - mapBounds.top - (map.clientHeight - markerBounds.height) / 2;
}

function createMinimapMarker(marker: MapMarker): HTMLElement {
  const element = document.createElement("span");
  element.className = "minimap-marker";
  element.dataset["roomId"] = marker.roomId;
  element.dataset["current"] = String(marker.current);
  element.tabIndex = 0;
  element.setAttribute("role", "img");
  element.setAttribute(
    "aria-label",
    marker.current
      ? `${marker.name}, current location. Hover or focus to preview this location.`
      : `${marker.name}, visited location. Hover or focus to preview the layout from when you left it.`,
  );
  element.textContent = marker.glyph;
  attachLocationPreview(element, marker);
  return element;
}

function markerKey(row: number, column: number): string {
  return `${String(row)}:${String(column)}`;
}

function attachLocationPreview(anchor: HTMLElement, preview: LocationPreview): void {
  anchor.addEventListener("mouseenter", () => {
    showLocationTooltip(anchor, preview);
  });
  anchor.addEventListener("mouseleave", () => {
    if (document.activeElement !== anchor) {
      closeLocationTooltip(anchor);
    }
  });
  anchor.addEventListener("focus", () => {
    showLocationTooltip(anchor, preview);
  });
  anchor.addEventListener("blur", () => {
    closeLocationTooltip(anchor);
  });
}

function showLocationTooltip(anchor: HTMLElement, preview: LocationPreview): void {
  if (openLocationTooltip?.anchor === anchor) {
    return;
  }
  closeLocationTooltip();

  const tooltip = document.createElement("div");
  tooltip.className = preview.explored ? "location-tooltip" : "location-tooltip location-tooltip-fog";
  tooltip.id = "location-tooltip";
  tooltip.setAttribute("role", "tooltip");
  const art = document.createElement("pre");
  art.textContent = preview.tooltip;
  tooltip.append(art);
  document.body.append(tooltip);
  anchor.setAttribute("aria-describedby", tooltip.id);
  openLocationTooltip = { anchor, tooltip };
  positionLocationTooltip();
}

function positionLocationTooltip(): void {
  if (openLocationTooltip === null) {
    return;
  }
  const margin = 8;
  const anchorRect = openLocationTooltip.anchor.getBoundingClientRect();
  const tooltipRect = openLocationTooltip.tooltip.getBoundingClientRect();
  const left = Math.max(margin, Math.min(anchorRect.left, window.innerWidth - tooltipRect.width - margin));
  let top = anchorRect.bottom + 6;
  if (top + tooltipRect.height > window.innerHeight - margin) {
    top = Math.max(margin, anchorRect.top - tooltipRect.height - 6);
  }
  openLocationTooltip.tooltip.style.left = `${String(left)}px`;
  openLocationTooltip.tooltip.style.top = `${String(top)}px`;
}

function closeLocationTooltip(anchor?: HTMLElement): void {
  if (openLocationTooltip === null || (anchor !== undefined && openLocationTooltip.anchor !== anchor)) {
    return;
  }
  openLocationTooltip.anchor.removeAttribute("aria-describedby");
  openLocationTooltip.tooltip.remove();
  openLocationTooltip = null;
}

function renderInventory(view: GameView): void {
  capacity.textContent = `Capacity: ${String(view.status.carriedWeight)} / ${String(view.status.capacity)} lb`;
  capacityProgress.max = view.status.capacity;
  capacityProgress.value = view.status.carriedWeight;
  capacityProgress.setAttribute(
    "aria-label",
    `Inventory capacity: ${String(view.status.carriedWeight)} of ${String(view.status.capacity)} pounds`,
  );

  if (view.inventory.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-inventory";
    empty.textContent = "Empty";
    inventory.replaceChildren(empty);
    return;
  }

  const entries = view.inventory.map((item) => {
    const entry = document.createElement("li");
    entry.className = `inventory-entry item-category-${item.category}`;
    const name = document.createElement("span");
    name.className = "inventory-item-name";
    const weight = document.createElement("small");
    const contents = document.createElement("span");
    name.textContent = `${item.glyph} ${item.name}`;
    weight.textContent = `[${String(item.weight)} lb]`;
    contents.className = "inventory-contents";
    if (item.contents.length > 0) {
      const contentsLabel = document.createElement("strong");
      contentsLabel.textContent = "Contains";
      contents.append(
        contentsLabel,
        ...item.contents.map((content) => {
          const contentEntry = document.createElement("small");
          contentEntry.textContent = `${content.glyph} ${content.name}`;
          return contentEntry;
        }),
      );
    }

    if (item.actions.length === 0) {
      const staticEntry = document.createElement("span");
      staticEntry.className = `inventory-item-static item-category-${item.category}`;
      staticEntry.append(name, weight);
      if (item.contents.length > 0) {
        staticEntry.append(contents);
      }
      entry.append(staticEntry);
      return entry;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = `inventory-item-button item-category-${item.category}`;
    button.dataset["itemId"] = item.id;
    button.setAttribute("aria-haspopup", "menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute(
      "aria-label",
      `${item.name}, ${item.categoryLabel}, ${String(item.weight)} lb. Choose an action.`,
    );
    button.append(name, weight);
    if (item.contents.length > 0) {
      button.append(contents);
    }
    button.addEventListener("click", () => {
      openItemMenuFor(button, item);
    });
    entry.append(button);
    return entry;
  });
  inventory.replaceChildren(...entries);
}

function renderActions(view: GameView): void {
  const panelActions = selectActionPanelActions(view);
  if (view.prompt !== null) {
    actions.replaceChildren(createPromptCard(view.prompt, panelActions));
    return;
  }
  const categories: readonly ActionCategory[] = ["movement", "object", "utility"];
  const categoryLabels: Readonly<Record<ActionCategory, string>> = {
    prompt: "Prompt choices",
    movement: "Movement",
    object: "Items",
    utility: "Utilities",
  };
  const groups = categories.flatMap((category) => {
    const categoryActions = panelActions.filter((action) => action.category === category);
    if (categoryActions.length === 0) {
      return [];
    }

    const group = document.createElement("div");
    group.className = "action-group";
    const heading = document.createElement("h3");
    heading.textContent = categoryLabels[category];
    const buttons = document.createElement("div");
    buttons.className = "action-buttons";

    for (const action of categoryActions) {
      const button = document.createElement("button");
      setupActionButton(button, action, action.label);

      const label = document.createElement("span");
      label.textContent = action.label;
      button.append(label);

      if (action.disabledReason !== null) {
        const reason = document.createElement("small");
        reason.className = "action-reason";
        reason.textContent = action.disabledReason;
        button.append(reason);
      }

      buttons.append(button);
    }

    group.append(heading, buttons);
    return [group];
  });

  actions.replaceChildren(...groups);
}

function createPromptCard(prompt: NonNullable<GameView["prompt"]>, promptActions: readonly ViewAction[]): HTMLElement {
  const card = document.createElement("section");
  card.className = `prompt-card prompt-${prompt.kind}`;
  const title = document.createElement("h3");
  title.textContent = prompt.title;
  const progress = document.createElement("p");
  progress.className = "prompt-progress";
  progress.setAttribute("role", "status");
  progress.textContent = prompt.progress;
  const description = document.createElement("p");
  description.className = "prompt-description";
  description.textContent = prompt.description;
  card.append(title, progress, description);

  if (prompt.kind === "combination") {
    card.append(
      createCombinationEntry(prompt),
      createCombinationKeypad(promptActions),
      createPromptChoice(promptActions, "submit combination", "Unlock door"),
    );
    return card;
  }

  const choices = document.createElement("div");
  choices.className = "prompt-choices";
  for (const action of promptActions) {
    const button = document.createElement("button");
    setupPromptChoiceButton(button, action);
    choices.append(button);
  }
  card.append(choices);
  return card;
}

function createCombinationEntry(prompt: NonNullable<GameView["prompt"]>): HTMLElement {
  const entry = document.createElement("div");
  entry.className = "combination-entry";
  entry.dataset["ready"] = String(prompt.entered.length === 3);
  entry.setAttribute("aria-label", `${prompt.progress}: ${prompt.entered || "no digits"}`);
  for (let index = 0; index < 3; index += 1) {
    const digit = document.createElement("span");
    digit.className = index < prompt.entered.length ? "filled" : "";
    digit.textContent = prompt.entered[index] ?? "_";
    digit.setAttribute("aria-hidden", "true");
    entry.append(digit);
  }
  return entry;
}

function createCombinationKeypad(promptActions: readonly ViewAction[]): HTMLElement {
  const keypad = document.createElement("div");
  keypad.className = "combination-keypad";
  const keys: readonly { readonly command: string; readonly label: string }[] = [
    ...Array.from({ length: 9 }, (_, index) => ({
      command: `digit ${String(index + 1)}`,
      label: String(index + 1),
    })),
    { command: "clear combination", label: "Clear" },
    { command: "digit 0", label: "0" },
    { command: "cancel combination", label: "Cancel" },
  ];
  for (const key of keys) {
    keypad.append(createPromptChoice(promptActions, key.command, key.label));
  }
  return keypad;
}

function createPromptChoice(promptActions: readonly ViewAction[], command: string, label: string): HTMLButtonElement {
  const action = promptActions.find((candidate) => candidate.command === command);
  if (action === undefined) {
    throw new Error(`Missing prompt action "${command}".`);
  }
  const button = document.createElement("button");
  setupPromptChoiceButton(button, action);
  button.querySelector("span")?.replaceChildren(document.createTextNode(label));
  return button;
}

function setupPromptChoiceButton(button: HTMLButtonElement, action: ViewAction): void {
  setupActionButton(button, action, action.label);
  const label = document.createElement("span");
  label.textContent = action.label;
  button.append(label);
  if (action.disabledReason !== null) {
    const reason = document.createElement("small");
    reason.className = "action-reason";
    reason.textContent = action.disabledReason;
    button.append(reason);
  }
}

function renderMessages(view: GameView): void {
  messages.dataset["highlight"] = view.highlights.includes("victory")
    ? "victory"
    : view.highlights.includes("score-increase")
      ? "score-increase"
      : view.highlights.includes("first-visit")
        ? "first-visit"
        : "";
  const latestStart = Math.max(view.messages.length - view.latestMessages.length, 0);
  const entries = view.messages.map((message, index) => {
    const latest = index >= latestStart;
    if (isTerminalMessage(message, view.status.mode)) {
      const block = document.createElement("pre");
      block.className = latest ? "terminal-output latest-message" : "terminal-output older-message";
      block.textContent = message;
      return block;
    }
    const paragraph = document.createElement("p");
    paragraph.className = latest ? "latest-message" : "older-message";
    paragraph.textContent = message;
    return paragraph;
  });
  entries.reverse();

  if (entries.length === 0) {
    const empty = document.createElement("p");
    empty.className = "muted-message";
    empty.textContent = "No new message.";
    entries.push(empty);
  }

  messages.replaceChildren(...entries);
  messages.scrollTop = 0;
  messageAnnouncement.textContent = view.latestMessages.map(formatMessageForSpeech).join(" ");
}

function isTerminalMessage(message: string, mode: GameView["status"]["mode"]): boolean {
  return mode !== "Dungeon" && /[\n\t]| {2,}/.test(message);
}

function renderVictory(view: GameView): void {
  if (view.victory === null) {
    victorySummary.hidden = true;
    victorySummary.replaceChildren();
    return;
  }

  const heading = document.createElement("h3");
  heading.id = "victory-heading";
  heading.textContent = "Dunnet conquered";
  const score = document.createElement("p");
  score.textContent = `${String(view.victory.treasures.length)} treasures recovered - ${String(view.victory.score)} / ${String(view.victory.maximumScore)} points`;
  const treasures = document.createElement("p");
  treasures.className = "victory-treasures";
  treasures.textContent = view.victory.treasures.join(" - ");
  const password = document.createElement("strong");
  password.textContent = view.victory.wizardPassword;
  victorySummary.replaceChildren(heading, score, treasures, password);
  victorySummary.hidden = false;
}

function renderJournal(view: GameView): void {
  if (view.journal.length === 0) {
    cluePanel.hidden = true;
    journal.replaceChildren();
    return;
  }

  cluePanel.hidden = false;
  journal.replaceChildren(
    ...view.journal.map((clue) => {
      const item = document.createElement("li");
      const title = document.createElement("strong");
      const text = document.createElement("p");
      title.textContent = clue.title;
      text.textContent = clue.text;
      item.append(title, text);
      return item;
    }),
  );
}

function renderLocation(view: GameView): void {
  closeItemMenu();
  const rows = view.locationSegments.map((row) => {
    const line = document.createElement("span");
    line.className = "location-line";
    for (const segment of row) {
      if (segment.kind === "text") {
        line.append(document.createTextNode(segment.text));
      } else if (segment.kind === "movement") {
        const button = document.createElement("button");
        button.className = "map-token movement-token";
        button.dataset["exitState"] = segment.action.disabledReason === null ? "available" : "blocked";
        button.textContent = segment.text;
        setupActionButton(button, segment.action, segment.action.label);
        attachLocationPreview(button, segment.preview);
        line.append(button);
      } else {
        const button = document.createElement("button");
        button.className = `map-token item-token item-category-${segment.category}`;
        button.textContent = segment.text;
        button.dataset["itemId"] = segment.itemId;
        button.setAttribute("aria-haspopup", "menu");
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", `${segment.name}. Choose an action.`);
        button.addEventListener("click", () => {
          openItemMenuFor(button, segment);
        });
        line.append(button);
      }
    }
    return line;
  });
  locationRows.replaceChildren(...rows);
}

function renderLatestResult(view: GameView): void {
  const duplicateMessages = new Set([view.currentRoom.name, view.currentRoom.description, gameMessages.onboarding]);
  const message = [...view.latestMessages]
    .reverse()
    .find((candidate) => candidate.trim().length > 0 && !duplicateMessages.has(candidate));
  if (message === undefined) {
    latestResult.hidden = true;
    latestResult.replaceChildren();
    return;
  }
  const compact = message.replace(/\s+/g, " ").trim();
  latestResult.textContent = compact.length > 160 ? `${compact.slice(0, 157)}...` : compact;
  latestResult.hidden = false;
}

function setupActionButton(button: HTMLButtonElement, action: ViewAction, accessibleName: string): void {
  button.type = "button";
  button.dataset["command"] = action.command;
  button.dataset["spokenAction"] = action.spokenAction;
  if (action.disabledReason !== null) {
    button.setAttribute("aria-disabled", "true");
    button.title = action.disabledReason;
  }
  button.setAttribute(
    "aria-label",
    `${accessibleName}. Command: ${action.command}${
      action.disabledReason === null ? "" : `. ${action.disabledReason}`
    }`,
  );
}

function dispatchFromButton(
  button: { readonly dataset: Readonly<Record<string, string | undefined>> },
  pointerActivated: boolean,
): void {
  const command = button.dataset["command"];
  const spokenAction = button.dataset["spokenAction"];
  if (command !== undefined && spokenAction !== undefined) {
    dispatch(command, spokenAction, pointerActivated);
  }
}

function openItemMenuFor(
  anchor: HTMLButtonElement,
  item: { readonly name: string; readonly actions: readonly ViewAction[] },
): void {
  if (openItemMenu?.anchor === anchor) {
    closeItemMenu();
    return;
  }
  closeItemMenu();

  const menu = document.createElement("div");
  menu.className = "item-action-menu";
  menu.setAttribute("role", "menu");
  menu.setAttribute("aria-label", `Actions for ${item.name}`);
  const title = document.createElement("p");
  title.className = "item-action-title";
  title.textContent = item.name;
  menu.append(title);

  for (const action of item.actions) {
    const button = document.createElement("button");
    button.className = "item-action-button";
    button.setAttribute("role", "menuitem");
    setupActionButton(button, action, action.label);
    const label = document.createElement("span");
    label.textContent = action.label;
    button.append(label);
    if (action.disabledReason !== null) {
      const reason = document.createElement("small");
      reason.className = "action-reason";
      reason.textContent = action.disabledReason;
      button.append(reason);
    }
    button.addEventListener("click", (event) => {
      if (action.disabledReason !== null) {
        return;
      }
      closeItemMenu();
      dispatch(action.command, action.spokenAction, event.detail > 0);
    });
    menu.append(button);
  }

  document.body.append(menu);
  anchor.setAttribute("aria-expanded", "true");
  openItemMenu = { anchor, menu };
  positionItemMenu();
  menu.querySelector<HTMLButtonElement>("button[data-command]")?.focus();
}

function positionItemMenu(): void {
  if (openItemMenu === null) {
    return;
  }
  const margin = 8;
  const anchorRect = openItemMenu.anchor.getBoundingClientRect();
  const menuRect = openItemMenu.menu.getBoundingClientRect();
  const left = Math.max(margin, Math.min(anchorRect.left, window.innerWidth - menuRect.width - margin));
  let top = anchorRect.bottom + 6;
  if (top + menuRect.height > window.innerHeight - margin) {
    top = Math.max(margin, anchorRect.top - menuRect.height - 6);
  }
  openItemMenu.menu.style.left = `${String(left)}px`;
  openItemMenu.menu.style.top = `${String(top)}px`;
}

function closeItemMenu(): void {
  if (openItemMenu === null) {
    return;
  }
  openItemMenu.menu.remove();
  openItemMenu.anchor.setAttribute("aria-expanded", "false");
  openItemMenu = null;
}

function updateSaveControls(): void {
  saveButton.disabled = storage === null;
  loadButton.disabled = storage === null;
  saveButton.title = storage === null ? "Local storage is unavailable." : "Save current progress";
  loadButton.title = storage === null ? "Local storage is unavailable." : "Load saved progress";
}

function openLoadMenu(): void {
  if (storage === null) {
    renderMessage("Local storage is unavailable, so saved games cannot be loaded.");
    return;
  }
  try {
    renderLoadMenu(storage);
  } catch (error) {
    renderMessage(`Saved games could not be loaded. ${errorMessage(error)}`);
    return;
  }
  loadMenu.hidden = false;
  loadButton.setAttribute("aria-expanded", "true");
  loadMenu.querySelector<HTMLButtonElement>("button[data-save-action='load']")?.focus();
}

function closeLoadMenu(): void {
  loadMenu.hidden = true;
  loadButton.setAttribute("aria-expanded", "false");
}

function renderLoadMenu(targetStorage: PersistenceStorage): void {
  const saves = listGameSaves(targetStorage);
  if (saves.length === 0) {
    const empty = document.createElement("p");
    empty.className = "load-menu-empty";
    empty.textContent = "No saved games yet.";
    loadMenu.replaceChildren(empty);
    return;
  }

  loadMenu.replaceChildren(
    ...saves.map((save) => {
      const option = document.createElement("div");
      option.className = "save-option";

      const load = document.createElement("button");
      load.type = "button";
      load.className = "save-load-button";
      load.dataset["saveId"] = save.id;
      load.dataset["saveAction"] = "load";
      load.setAttribute("role", "menuitem");
      load.textContent = save.label;

      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "save-delete-button";
      remove.dataset["saveId"] = save.id;
      remove.dataset["saveAction"] = "delete";
      remove.setAttribute("role", "menuitem");
      remove.setAttribute("aria-label", `Delete saved game: ${save.label}`);
      remove.textContent = "x";

      option.append(load, remove);
      return option;
    }),
  );
}

function loadSave(saveId: string): void {
  if (storage === null) {
    return;
  }
  try {
    const save = loadGameSnapshot(storage, saveId);
    closeLoadMenu();
    if (save === null) {
      renderMessage("That saved game is no longer available.");
      loadButton.focus();
      return;
    }
    state = save.state;
    const loadMessages = [`Loaded: ${save.label}.`, createGameView(state).currentRoom.description];
    const saveError = persistGameState();
    if (saveError !== null) {
      loadMessages.push(saveError);
    }
    render(createGameView(state, loadMessages));
    speak(loadMessages.join(" "));
    loadButton.focus();
  } catch (error) {
    closeLoadMenu();
    renderMessage(`The saved game could not be loaded. ${errorMessage(error)}`);
    loadButton.focus();
  }
}

function deleteSave(saveId: string): void {
  if (storage === null) {
    return;
  }
  try {
    const save = loadGameSnapshot(storage, saveId);
    if (save === null || !deleteGameSnapshot(storage, saveId)) {
      renderLoadMenu(storage);
      return;
    }
    renderLoadMenu(storage);
    const nextButton = loadMenu.querySelector<HTMLButtonElement>("button[data-save-action='load']");
    if (nextButton === null) {
      closeLoadMenu();
      loadButton.focus();
    } else {
      nextButton.focus();
    }
    renderMessage(`Deleted saved game: ${save.label}.`);
  } catch (error) {
    closeLoadMenu();
    renderMessage(`The saved game could not be deleted. ${errorMessage(error)}`);
    loadButton.focus();
  }
}

function renderMessage(message: string): void {
  render(createGameView(state, [message]));
  speak(message);
}

function speak(text: string): void {
  if (!speechAvailable || !speechToggle.checked || text.length === 0) {
    return;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  window.speechSynthesis.speak(utterance);
}

function persistGameState(): string | null {
  if (storage === null) {
    return "Local progress is unavailable, so this change cannot be remembered.";
  }

  try {
    saveGameState(storage, state);
    return null;
  } catch (error) {
    return `Local progress could not be saved. ${errorMessage(error)}`;
  }
}

function createFreshGameState() {
  return createGameState(() => Math.random());
}

function persistSpeechPreference(): void {
  if (storage === null) {
    render(createGameView(state, ["The read-aloud preference cannot be remembered."]));
    return;
  }

  try {
    saveSpeechPreference(storage, speechToggle.checked);
  } catch (error) {
    render(createGameView(state, [`The read-aloud preference could not be saved. ${errorMessage(error)}`]));
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function requireElement(selector: string): HTMLElement {
  const element = document.querySelector(selector);
  if (!(element instanceof HTMLElement)) {
    throw new Error(`Missing interface element: ${selector}`);
  }
  return element;
}
