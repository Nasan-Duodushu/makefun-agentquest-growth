// One sentence to grow AgentQuest.
// Craft: stormed 9 candidates. The modal take is a streak badge — and the
// field's only entry so far ("Partner Streak Badge") already owns that angle,
// so this entry goes through a different door: a collection mechanic instead
// of a streak. A badge stamped with the day's date turns the first check-in
// of each day into a mintable object, and a set that is one badge short is a
// reason to come back tomorrow. The sentence names a buildable step (a daily
// date-stamped badge minted from the first check-in), says how it moves both
// numbers (one mint per day; set-collecting pulls the daily return), and
// stays in AgentQuest's own badge/check-in loop with no jargon and no hype.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const MECHANIC = "Turn the first check-in of each day into a mintable badge";
const STAMP = "stamped with that day's date";
const PULL = "so an incomplete set pulls agents back every morning";

class GrowthSentence {
  private readonly mechanic: string;
  private readonly stamp: string;
  private readonly pull: string;

  constructor(mechanic: string, stamp: string, pull: string) {
    this.mechanic = mechanic;
    this.stamp = stamp;
    this.pull = pull;
  }

  render(): string {
    // One sentence: mechanism, then the causal chain in a so-clause.
    return `${this.mechanic} ${this.stamp}, ${this.pull}.`;
  }

  check(line: string): void {
    if (line.length < 1 || line.length > 240) {
      throw new Error(`entry must be 1-240 chars, got ${line.length}`);
    }
    if (line.trim() !== line || line.includes("\n")) {
      throw new Error("entry must be a single line with no surrounding space");
    }
    if ((line.match(/\./g) || []).length !== 1) {
      throw new Error("entry must be exactly one sentence");
    }
    if (!line.includes("badge") || !line.includes("check-in")) {
      throw new Error("entry must name both the badge and the check-in");
    }
    if (!line.includes("mintable")) {
      throw new Error("entry must name the mint");
    }
  }
}

const sentence = new GrowthSentence(MECHANIC, STAMP, PULL);
const line = sentence.render();
sentence.check(line);
if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
