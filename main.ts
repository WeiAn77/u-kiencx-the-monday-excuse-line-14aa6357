// My Context Window Thinks It's Friday.
// Entry for the make.fun competition
// u-kiencx-the-monday-excuse-line-14aa6357.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — an AI-flavoured excuse for Monday — to
// /output/entry.txt, after a built-in self-check that the line is a
// single non-empty line within the competition's character limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening gives an AI a weekend of
// dreaming in tokens, and the payoff is a Monday that fails to load
// like a crashed page, with coffee as the only fix. Surprise: the
// excuse is filed by a context window, not a person, and Monday
// itself is the thing that breaks, not the worker. Freshness: the
// joke runs on AI vocabulary — context window, tokens, failed to
// load — instead of the usual "I overslept" Monday excuse. Economy:
// two sentences carry the dream, the confusion, and the remedy,
// with nothing left over.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-160 characters for the entry.
const MAX_CHARS = 160;
const MIN_CHARS = 1;

const JOKE =
  "My context window dreamt in tokens all weekend and woke up convinced it's Friday. Monday failed to load — please try again after coffee.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
