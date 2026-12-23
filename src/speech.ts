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
  const output = narrateOutput(previousState, result);
  const narration =
    output === action.spokenAction ? action.spokenAction : [action.spokenAction, output].filter(Boolean).join(" ");
  return expandSpokenDirections(narration);
}

export function expandSpokenDirections(text: string): string {
  return text.replace(/\b(?:NE|SE|NW|SW|N|S|E|W)(?:\/(?:NE|SE|NW|SW|N|S|E|W))*\b/g, (abbreviations) =>
    abbreviations
      .split("/")
      .map((direction) => directionWords[direction] ?? direction)
      .join(" "),
  );
}

const unixPermissionPrefix = /^[a-z-][rwxst-]{9}[@+.]?\s+/i;

export function formatMessageForSpeech(message: string): string {
  const lines = message.split("\n");
  if (!lines.some((line) => unixPermissionPrefix.test(line))) {
    return message;
  }
  return lines
    .map((line) => line.replace(unixPermissionPrefix, "").trim())
    .filter((line) => line.length > 0)
    .join(", ");
}

function narrateOutput(previousState: GameState, result: CommandResult): string {
  const messages = result.messages;
  if (messages.length === 0) {
    return "";
  }

  const spokenMessages = messages.map(formatMessageForSpeech);
  if (previousState.currentRoom !== result.state.currentRoom) {
    const roomName = roomsById.get(result.state.currentRoom)?.name;
    const firstMessage = messages[0] ?? "";
    if (roomName !== undefined && firstMessage === roomName) {
      const arrival = `You arrive at ${stripSentencePunctuation(firstMessage)}.`;
      return spokenMessages.length > 1 ? `${arrival} ${spokenMessages.slice(1).join(" ")}` : arrival;
    }
    return spokenMessages.join(" ");
  }

  return spokenMessages.join(" ");
}

function stripSentencePunctuation(value: string): string {
  return value.replace(/[.!?]+$/, "");
}
