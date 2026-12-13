# Addendum for T5 and T1 ladders (read after brief.md)

brief.md was written for T4. For your term, these replace its T4-specific paths and ids:

- Slide text: /home/claude/diag/src/TERM/wN/*.txt (TERM = t5 or t1). Files starting with "SET_" are earlier practice-set questions (slide text dump of the decks) and "SOC_" are Socratic questions: treat both as EARLIER QUESTIONS to avoid repeating, never as slide content. Files named like "Formative Friday" are faculty practice questions: also earlier questions, not slides. Everything else is lecture or CBL slide text. Ignore duplicates whose names end in _1_ or similar.
- Earlier questions ledger: /home/claude/diag/TERM-ledger.json (module exams and finals: w, lec, ans, stem). Also skim the SET_ files for your weeks.
- No flags.md exists for these terms; note slide conflicts yourself and avoid testing them.
- ids: TERM-W{week}-A / -B (for example T5-W8-A). term field: "T5" or "T1".
- Output file: /home/claude/diag/TERM/lX.js where X is given in your task.
- T1 only: the Week 12 and Week 13 folders hold the same lectures (Lessons 74-80, the combined "Weeks 12 and 13" unit). Treat them as one unit: write its 2 ladders with week: 12 and add weekLabel: "12-13". Write nothing for week 13.
- T1 is first term (VM510): foundations (anatomy, histology, physiology, pharmacology principles, microbiology, immunology). Clinical vignettes should stay at a first-term level: short cases or lab/bench scenarios where clinical framing would go beyond the slides. The multi-step item still needs 2+ unstated conclusions.
- Self-check: same as brief.md, using your term's ledger.
