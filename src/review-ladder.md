# Diagnostic ladders: independent review brief (read fully)

You did not write these items. Make sure every item is accurate to the slides and sits at its intended level. Do not ask questions; decide and report. Command hygiene: plain commands only inside /home/claude, /mnt/user-data, /tmp and the skill directory; no network, no find across /, no sudo. Prefer the Read tool.

First read /home/claude/diag/brief.md (and /home/claude/diag/brief-other.md for T5 or T1). It defines ladders, the three levels (R recall 0 steps, O one step 1 step, M multi-step 2+ steps), the rules and the output format.

## Phase 1: blind level rating (BEFORE opening any lX.js file)
For each of your files, open /home/claude/diag/TERM/blind-X.json (items with a key, stem and options only, shuffled). Rate each item 0, 1 or 2+ reasoning steps (write 1, 2 or 3 for R, O, M) by counting the unstated conclusions a student must reach. Save /home/claude/diag/TERM/ratings-X.json as { "X001": 3, ... }. Do not change ratings later. Then open /home/claude/diag/TERM/.blindmap-X.json to see which ladder and level each key is.

## Phase 2: reconcile and fact-check (now open /home/claude/diag/TERM/lX.js)
1. Level: where your blind rating differs from the item's level, rewrite the item so it truly fits (what the stem gives away, exclusion clues, distractors). Update steps.
2. Ladder integrity: all three items must hinge on the same slide fact; R must not be answerable from the M stem alone, and M must not be answerable by recognizing R's wording; O and M must be different cases.
3. Accuracy: for EVERY item, open the cited lecture text and confirm the correct answer, each reasoning step and each reason a distractor fails are stated on the slides. Rewrite or replace anything that goes beyond the slides, rests on an unclear slide or slide conflict, or requires dose recall.
4. Distractor labels: O has exactly one Overreach (a more elaborate option that would be right only with a finding the stem lacks); M has exactly one Misreading (right answer to a plausible misreading). Check they truly work that way.
5. Format: five unique short noun-phrase options, correct first, correct not the longest, 4 wrong and 4 patterns, no em or en dashes, "clinical signs" not "symptoms", stem word counts R 20-35, O 35-50, M 50-75.
6. Edit the file in place, keep ids, run a node check until clean.

## Report
Concise: blind disagreements per file and what you changed; items rewritten for accuracy (id, level, reason); remaining faculty flags.
