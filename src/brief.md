# Diagnostic Ladder Questions: drafting brief (read fully)

You are writing diagnostic "concept ladders" for Dr. Renae Azziz, Learning Strategist at SGU School of Veterinary Medicine. Students take a 12-question quiz (4 ladders) before a Learning Strategist appointment. The pattern of right and wrong answers within each ladder shows Dr. Azziz whether a student's problem is recall, applying a fact, or reasoning across findings, and which wrong answer they chose shows how they went wrong. Accuracy to the slides matters most. Do not ask questions; decide reasonably and report.

Command hygiene: no one can answer permission prompts. Use only plain commands inside /home/claude, /mnt/user-data, /tmp and the skill directory (ls, cat, cp, mkdir, node, python3, grep, sed, pdftotext, pdftoppm). No find across /, no sudo, no network. Prefer the Read tool.

## What a ladder is
One concept that the slides state clearly (a decision, mechanism, test choice or treatment), usually tied to a learning outcome, tested three ways. ALL THREE ITEMS HINGE ON THE SAME SLIDE FACT, so a student who knows that fact can answer the recall item and has what the other two need. Choose concepts that matter clinically and appear in learning outcomes; avoid trivia.

1. R (recall, 0 reasoning steps): 20-35 words. A short clinical frame asking for the fact directly. Distractors: same category, plausible.
2. O (one step, exactly 1 reasoning step): 35-50 words. The stem names the diagnosis or gives the key finding; the student applies the fact. Distractors: two near neighbors, one that fails on a clear stem fact, and one OVERREACH (a more advanced or elaborate option that would be right only if the stem contained a finding it does not).
3. M (multi-step, 2 or more reasoning steps): 50-75 words, a NEW case different from O. Withhold the diagnosis; the student must sort findings, use exclusion clues to rule out near neighbors, then apply the same fact. All four distractors are near neighbors that fail on one stem detail; one must be a MISREADING (the right answer to a plausible misreading of the stem, such as missing a qualifier like "first" or a key exclusion finding).

A reasoning step = one unstated conclusion the student must reach before the answer is clear. Write each item's steps out. R has none, O exactly one, M two or more.

The three items should share the same correct answer or the same decision where natural (that keeps the diagnosis clean), but each needs its own stem and option set. The R item must not be answerable from reading the M stem alone, and M must not be answerable by recognizing the R wording.

## Rules for every item (Dr. Azziz's AI MCQ Prompt)
- One construct per item. Stem in clinical order: signalment, history, exam, testing, then one lead-in. Report findings, not conclusions. Lab values with reference intervals only when the decision depends on them. "Clinical signs," never "symptoms."
- Five options, one domain, short noun phrases, no reasons attached, no repeated stem words (no clang), shared terms in all or none, no convergence, correct answer never the longest. No "all/none of the above," no "NOT" stems.
- STAY ON THE SLIDES. The correct answer, every reasoning step and every reason a distractor fails must be stated on the slides. Do not test unclear slides (garbled tables, values without context, polls or activities whose answers are hidden, unlabeled images) or known slide conflicts (see /home/claude/flags.md and speaker-note flags in /home/claude/wN/*.js).
- No dose recall: give any dose a decision depends on in the stem.
- Described, not shown: if the concept is visual (radiograph, ultrasound, ECG, capnogram, cytology, lesion), describe the finding in words in O and M (describe the pattern, not just its name).
- New cases: do not reuse cases from the slides or earlier question sets. /home/claude/diag/t4/ledger.json holds 1,630 earlier T4 questions (week w, lecture lec, correct answer ans, stem snippet). Do not reuse an earlier item's case, and do not test a concept the same way an earlier item did. A ladder may share a concept with earlier sets only if its cases and constructs are new.
- Species: include horse, food animal, pig or camelid cases where the slides support them.
- No em dashes or en dashes anywhere (use commas, periods, semicolons, parentheses, colons).

## Feedback
For each item: `why` (2-3 sentences tying stem clues to the answer and citing the slide fact with week and lecture) and four `wrong` entries (why tempting, why it fails here). Label each distractor's pattern in `patterns` (same order as wrong): one of "Right Fact Wrong Context", "Half-Truth", "Common Misconception", "Selectivity Trap", "The Opposite", "Overreach", "Misreading", "Near neighbor".
O must include exactly one "Overreach"; M must include exactly one "Misreading".

## Output
Write /home/claude/diag/t4/lM.js (M = module number):
module.exports = [
 { id: "T4-W1-A", term: "T4", week: 1, lec: "L8 Anesthetic Complications and CPR",
   ilo: "learning outcome text from the slides", concept: "short concept name",
   fact: "the single slide fact all three items hinge on",
   items: {
     R: { steps: [], stem: "...", options: ["correct","d1","d2","d3","d4"], why: "...", wrong: ["","","",""], patterns: ["","","",""], flags: "None" },
     O: { steps: ["..."], ... },
     M: { steps: ["...","..."], ... }
   } },
 ...
];
ids: T4-W{week}-A and T4-W{week}-B. Two ladders per week, from two different lectures.

## Self-check (write and run a node script until clean)
Counts per week; three items per ladder; 5 unique options; 4 wrong and 4 patterns; correct option not the longest; steps length R=0, O=1, M>=2; word counts roughly R 20-35, O 35-50, M 50-75; O has one Overreach, M one Misreading; no em or en dashes; no "symptom"; no correct answer string identical to a ledger answer for the same week unless the case and construct are clearly new (list any such cases in your report).

## Report
Concise: file path, ladders (id, lecture, concept), flags for faculty, lectures skipped as unclear.
