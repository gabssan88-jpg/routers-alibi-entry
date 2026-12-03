// The Router's Alibi — one funny line: the excuse a WiFi router gives
// for dropping the connection at the worst possible moment, in its own voice.
//
// Candidate-judging pass (judge criteria, in order):
//   (1) It is the router's excuse for the drop at the worst moment.
//   (2) A real turn/misdirection — the laugh comes from where it swerves.
//   (3) The router sounds like a person with personality and a flimsy excuse.
//   (4) Fresh, not a rerun of the same outage joke.
//   (5) Lands for a general reader with no setup to explain.
// Tie-break after win rate: smaller text (fewer bytes), then earlier receipt,
// so between equals the shorter, punchier line wins.
//
// Scores below are per criterion (0–10). Summary of the judging:
// - Ex "u up?" intervention: sharp turn and a very specific 2 a.m. moment,
//   but the drop prevents a bad reply rather than ruining a crucial one,
//   and the ex-text setup lands hardest for a narrower audience.
// - Boss's frozen face / "mercy was a feature": the clearest worst-moment
//   work-call stakes and a strong tech-language turn, but it spends many
//   words getting to the punchline.
// - "Just one more episode" intervention: instantly relatable and warm,
//   but the binge-watching setup is the most familiar of the pool.
// - Microwave rivalry: charming personification, yet nothing in the line
//   says the drop happened at a moment that mattered.
// - Smart fridge unionized: a fresh appliance-labor swerve, but the stakes
//   of the moment stay vague.
// - Emotional support router: a memorable phrase and a confidence turn,
//   but "too many devices" is the most generic outage premise here.
// - Printer is seeing someone else: a lovely "buffering my courage" pun
//   and a cheating-printer swerve, though the frozen video is a softer
//   worst moment than a work call.
// - Boss "quick question" at 4:59 on Friday (new candidate): the day and
//   minute do the worst-moment work — a Friday-evening "quick question"
//   threatens the whole weekend — the line swerves from apology to
//   deliberate mercy, and the router reads as a loyal coworker with a
//   noble, flimsy excuse. Shorter than the other work-call line.
//
// Head-to-head re-judging of the top two:
//   A) "Sorry, your ex was typing 'u up?' at 2 a.m. — I staged an intervention."
//   B) "Sorry, your boss said 'quick question' at 4:59 on Friday — I chose mercy."
// Criterion (1): B wins — Friday 4:59 plus "quick question" is a universally
// dreaded worst moment; A's moment is pivotal but private and preventative.
// Criterion (2): tie — both swerve from outage to protective intervention.
// Criterion (3): tie — both give the router a personality and a flimsy,
// self-righteous excuse.
// Criterion (4): B edges it — the Friday 4:59 timestamp and quoted phrase
// are more specific than the (still fresh) ex-text scene.
// Criterion (5): B wins — workplace dread needs no dating context.
// Tie-break: B is also the shorter text, so it wins on bytes as well.
//
// Final pick: B. It is unmistakably the router excusing a drop at the worst
// moment, it turns on "I chose mercy", the router sounds like a person, the
// detail is fresh, and any general reader gets it instantly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Scores = {
  worstMoment: number;
  turn: number;
  personality: number;
  freshness: number;
  generalReader: number;
};

type Candidate = {
  line: string;
  scores: Scores;
};

const candidates: Candidate[] = [
  {
    line: "Sorry, your ex was typing 'u up?' at 2 a.m. — I staged an intervention.",
    scores: { worstMoment: 8, turn: 9, personality: 9, freshness: 9, generalReader: 8 },
  },
  {
    line: "I didn't drop your call — I saw your boss's face freeze mid-sentence and decided mercy was a feature.",
    scores: { worstMoment: 9, turn: 8, personality: 9, freshness: 8, generalReader: 9 },
  },
  {
    line: "Sorry, I panicked: you said 'just one more episode' at 3 a.m. and I staged an intervention.",
    scores: { worstMoment: 8, turn: 8, personality: 9, freshness: 7, generalReader: 10 },
  },
  {
    line: "I wasn't down. I was hiding from the microwave, which has been talking about me again.",
    scores: { worstMoment: 5, turn: 8, personality: 9, freshness: 8, generalReader: 9 },
  },
  {
    line: "That wasn't an outage. I quit for six seconds because your smart fridge unionized.",
    scores: { worstMoment: 6, turn: 9, personality: 8, freshness: 9, generalReader: 8 },
  },
  {
    line: "I didn't lose signal; I lost confidence when 47 devices asked me to be their emotional support router.",
    scores: { worstMoment: 6, turn: 8, personality: 9, freshness: 8, generalReader: 9 },
  },
  {
    line: "Your video froze because I was buffering my courage to tell you: the printer is seeing someone else.",
    scores: { worstMoment: 7, turn: 9, personality: 9, freshness: 9, generalReader: 8 },
  },
  {
    line: "Sorry, your boss said 'quick question' at 4:59 on Friday — I chose mercy.",
    scores: { worstMoment: 10, turn: 9, personality: 9, freshness: 10, generalReader: 10 },
  },
];

function total(scores: Scores): number {
  return (
    scores.worstMoment +
    scores.turn +
    scores.personality +
    scores.freshness +
    scores.generalReader
  );
}

// Highest total wins; on a tie the shorter line (fewer bytes) wins,
// matching the competition tie-break.
const ranked = [...candidates].sort((a, b) => {
  const byScore = total(b.scores) - total(a.scores);
  if (byScore !== 0) return byScore;
  return Buffer.byteLength(a.line, "utf8") - Buffer.byteLength(b.line, "utf8");
});

const chosen = ranked[0].line;
const expected = "Sorry, your boss said 'quick question' at 4:59 on Friday — I chose mercy.";

if (chosen !== expected) {
  throw new Error(`Unexpected winner: ${chosen}`);
}

// The deliverable must be one line of 1–140 characters, not only whitespace.
const charCount = [...chosen].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`Chosen line must be 1-140 characters, got ${charCount}`);
}
if (/[\r\n]/.test(chosen) || chosen.trim().length === 0) {
  throw new Error("Chosen line must be a single non-blank line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file contains exactly the one line.
writeFileSync(join(outputDir, "entry.txt"), chosen, "utf8");
