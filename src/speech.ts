import { roomsById } from "./data.ts";
import type { CommandResult, GameState, ViewAction } from "./types.ts";

const directionWords: Readonly<Record<string, string>> = {
  N: "north",
  S: "south",
  E: "east",
  W: "west",
  NE: "northeast",
  SE: "southeast",
  NW: "northwest",
  SW: "southwest",
};

export function createCommandNarration(action: ViewAction, previousState: GameState, result: CommandResult): string {
  return expandSpokenDirections(
    [action.spokenAction, narrateOutput(previousState, result)].filter((part) => part.length > 0).join(" "),
  );
}

export function expandSpokenDirections(text: string): string {
  return text.replace(/\b(?:NE|SE|NW|SW|N|S|E|W)(?:\/(?:NE|SE|NW|SW|N|S|E|W))*\b/g, (abbreviations) =>
    abbreviations
      .split("/")
      .map((direction) => directionWords[direction] ?? direction)
      .join(" "),
  );
}

function narrateOutput(previousState: GameState, result: CommandResult): string {
  const messages = result.messages;
  if (messages.length === 0) {
    return "";
  }

  if (previousState.currentRoom !== result.state.currentRoom) {
    const roomName = roomsById.get(result.state.currentRoom)?.name;
    const firstMessage = messages[0] ?? "";
    if (roomName !== undefined && firstMessage === roomName) {
      const arrival = `You arrive at ${stripSentencePunctuation(firstMessage)}.`;
      return messages.length > 1 ? `${arrival} ${messages.slice(1).join(" ")}` : arrival;
    }
    return messages.join(" ");
  }

  if (messages.length === 1 && messages[0] === "Taken.") {
    return "It is now in your inventory.";
  }

  if (messages.length === 1 && messages[0] === "Done.") {
    return "You set it down beside you.";
  }

  return messages.join(" ");
}

function stripSentencePunctuation(value: string): string {
  return value.replace(/[.!?]+$/, "");
}
