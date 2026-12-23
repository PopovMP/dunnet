import { strict as assert } from "node:assert";
import { test } from "node:test";

import { questionDefinitions } from "../src/data.ts";
import { createGameState, createGameView, dispatchCommand } from "../src/game.ts";
import type { CommandResult } from "../src/game.ts";

void test("a complete action-only route reaches the 110-point ending", () => {
  let result: CommandResult = { state: createGameState(randomSequence()), messages: [], effects: [] };

  result = run(result, [
    "take shovel",
    "east",
    "east",
    "dig",
    "take cpu",
    "southeast",
    "take food",
    "southeast",
    "feed bear",
    "take key",
    "southwest",
    "take bracelet",
    "northeast",
    "northwest",
    "northwest",
    "northeast",
    "northeast",
    "northeast",
    "in",
    "west",
    "put cpu in computer",
    "type",
    "login username toukmond",
    "login password robert",
    "uncompress paper.o.z",
    "ftp gamma",
    "ftp username anonymous",
    "ftp password foo",
    "binary",
    "send lamp",
    "send key",
    "send shovel",
    "quit",
    "rlogin gamma",
    "rlogin password worms",
    "take lamp",
    "east",
    "north",
    "east",
    "take weight",
    "down",
    "put weight on button",
    "northwest",
    "up",
    "take rms",
    "take floppy",
    "southeast",
    "down",
    "northwest",
    "northeast",
    "take life",
    "west",
    "south",
    "west",
    "take key",
    "take shovel",
    "east",
    "drop floppy",
    "east",
    "turn dial clockwise",
    "turn dial clockwise",
    "turn dial clockwise",
    "turn dial counterclockwise",
    "west",
    "take floppy",
    "north",
    "east",
    "down",
    "northwest",
    "up",
    "southeast",
    "down",
    "northwest",
    "northwest",
    "south",
    "south",
    "swim",
    "south",
    "in",
    "take gold",
    "east",
    "east",
    "north",
    "down",
    "down",
    "northwest",
    "east",
    "down",
    "dig",
    "take platinum",
    "down",
    "west",
    "northeast",
    "up",
    "south",
    "put diamond in urinal",
    "put gold in urinal",
    "put platinum in urinal",
    "flush",
    "north",
    "down",
    "northwest",
    "west",
    "down",
    "east",
    "take towel",
    "down",
    "south",
    "south",
    "south",
    "put floppy in pc",
    "reset",
    "type foo.txt",
    "exit",
    "north",
    "north",
    "north",
    "north",
    "north",
    "up",
    "put key in box",
    "up",
    "up",
    "northeast",
    "northeast",
    "take axe",
    "down",
    "north",
    "west",
  ]);

  result = enterCombination(result, 550);
  result = run(result, [
    "break cable",
    "take key",
    "take bracelet",
    "east",
    "north",
    "take lamp",
    "take license",
    "take silver",
    "west",
    "put silver in drop",
    "put bracelet in drop",
    "north",
    "east",
    "north",
    "north",
    "east",
    "take egg",
    "north",
    "east",
    "east",
    "south",
    "south",
    "east",
    "take coins",
    "west",
    "west",
    "west",
    "west",
    "south",
    "west",
    "south",
    "put egg in drop",
    "put coins in drop",
    "north",
    "east",
    "north",
    "north",
    "north",
    "east",
    "east",
    "east",
    "east",
    "in",
    "south",
    "south",
    "west",
    "west",
    "west",
    "west",
    "west",
    "south",
    "northwest",
    "out",
    "north",
    "east",
    "north",
    "take jar",
    "take ruby",
    "east",
    "take glycerine",
    "south",
    "take acid",
    "press switch",
    "west",
    "west",
    "examine bone",
    "south",
    "in",
    "southeast",
    "east",
    "north",
    "north",
    "east",
    "east",
    "east",
    "out",
    "put acid in jar",
    "put glycerine in jar",
    "drop jar",
    "in",
    "north",
    "north",
    "put ruby in disposal",
    "down",
    "take amethyst",
    "up",
    "put amethyst in disposal",
    "up",
    "west",
    "west",
    "south",
    "west",
    "south",
    "southeast",
    "south",
    "east",
    "south",
    "west",
    "type",
    "rlogin endgame",
  ]);

  assert.equal(result.state.currentRoom, "treasure-room");
  assert.equal(result.state.endgame, true);
  assert.equal(result.state.score, 90);

  result = run(result, [
    "take diamond",
    "take silver",
    "take bracelet",
    "take gold",
    "take platinum",
    "take ruby",
    "take coins",
  ]);
  result = traverseQuestions(result, "north", "endgame-treasure-room");
  result = run(result, [
    "drop diamond",
    "drop silver",
    "drop bracelet",
    "drop gold",
    "drop platinum",
    "drop ruby",
    "drop coins",
  ]);
  result = traverseQuestions(result, "south", "treasure-room");
  result = run(result, ["take egg", "take amethyst"]);
  result = traverseQuestions(result, "north", "endgame-treasure-room");
  result = run(result, ["drop egg", "drop amethyst", "north", "take mona", "south", "drop mona", "north"]);

  assert.equal(result.state.currentRoom, "winners-room");
  assert.equal(result.state.lifecycle, "won");
  assert.equal(createGameView(result).status.score, 110);
});

function run(result: CommandResult, commands: readonly string[]): CommandResult {
  return commands.reduce((current, command) => {
    const action = createGameView(current).actions.find(
      (candidate) => candidate.command === command && candidate.disabledReason === null,
    );
    assert.ok(action, `Missing enabled action "${command}" in ${current.state.currentRoom}.`);
    return dispatchCommand(current.state, action.command);
  }, result);
}

function enterCombination(result: CommandResult, combination: number): CommandResult {
  let next = result;
  for (const digit of String(combination)) {
    next = run(next, [`digit ${digit}`]);
  }
  return run(next, ["submit combination"]);
}

function traverseQuestions(
  result: CommandResult,
  direction: "north" | "south",
  destination: "treasure-room" | "endgame-treasure-room",
): CommandResult {
  let next = result;
  for (let index = 0; index < 8 && next.state.currentRoom !== destination; index += 1) {
    next = run(next, [direction]);
    const prompt = next.state.pendingPrompt;
    if (prompt?.kind !== "question") {
      continue;
    }
    const question = questionDefinitions.find((candidate) => candidate.id === prompt.questionId);
    assert.ok(question);
    const accepted = question.id === "ftp-password" ? ["foo"] : question.answers;
    const answerIndex = question.choices.findIndex((choice) => accepted.includes(choice.toLowerCase()));
    assert.notEqual(answerIndex, -1);
    next = run(next, [`answer ${String(answerIndex)}`]);
  }
  assert.equal(next.state.currentRoom, destination);
  return next;
}

function randomSequence(): () => number {
  return () => 0.5;
}
