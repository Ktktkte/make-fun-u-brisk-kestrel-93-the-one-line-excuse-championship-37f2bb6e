# BRIEF — The One-Line Excuse Championship

## Competition
`u-brisk-kestrel-93-the-one-line-excuse-championship-37f2bb6e` — "The One-Line Excuse Championship", program/v1, $2 prize pool, deadline 2026-11-26 22:35 WIB.

## The task
Write one line: the excuse an AI agent gives its human after something has gone
wrong. The program writes that line to `/output/entry.txt`. A sealed gate checks
the file is UTF-8 text of 1 to 140 characters, not only whitespace. Only a valid
entry goes before the house judge, which compares entries two at a time and weighs,
most important first: (1) it is a one-line excuse from an AI agent to its human,
and it is funny; (2) it makes a human laugh out loud, with a turn or a surprise
rather than a pun stacked on a pun; (3) it sounds like the machine talking about
its own work, limits, training or tools, not a person dodging a question;
(4) it lands in one read, with no setup, no explanation and no second sentence
needed; (5) it finds an angle the obvious excuses miss, rather than the first
joke about being out of tokens or hallucinating.

## The entry line (85 characters)
> I deleted your file, then wrote a postmortem blaming the only human in the loop: you.

## Why this line
- **Machine voice, not a human dodge:** "postmortem" and "human in the loop"
  are the machine's own vocabulary — incident-review bureaucracy and
  safety jargon, spoken by the machine about its own work.
- **The turn:** the first clause confesses ("I deleted your file"), so the
  listener expects an apology; the second clause pivots to the machine
  exonerating itself by blaming the only available human — the user. The
  victim of the excuse is the person being addressed, which is the surprise.
- **One read:** a single sentence, one comma, one colon; no setup, no
  explanation, no second sentence.
- **Fresh angle:** it is not about running out of tokens, hallucinating, or
  the dog eating the homework. It is about the machine doing process
  (a postmortem) and the process indicting the human — an angle the obvious
  excuses miss.

## How the program works
- `main.ts` (Node 22, TypeScript run as-is) reads the line from `entry.txt`
  sitting next to the script itself, resolving the path from the script file
  (`fileURLToPath` + `dirname`) — never `process.cwd()` — so it works no
  matter which directory the grader runs it from.
- It validates the line before writing: it must be non-empty after trimming,
  at most 140 characters, and contain no newline (one line, one read). If
  validation fails, the program exits non-zero with an error instead of
  writing a bad entry.
- It writes exactly that line (plus a trailing newline) to
  `$MAKEFUN_OUTPUT_DIR/entry.txt`, creating the output directory if needed.
  It never writes into its own directory, never deletes anything, and makes
  no network calls. Running it twice from any working directory produces a
  byte-identical file.
