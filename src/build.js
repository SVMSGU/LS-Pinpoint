// Builds site/index.html (student check-in) and strategist.html (private report) from the ladder banks.
const fs = require("fs");
const path = require("path");
const D = __dirname;
const DASH = /[\u2010-\u2015\u2212\u2192]/;
const TERMS = {
  T4: { mods: [[1, 3, "FCM"], [4, 7, "IIO"], [8, 11, "CVR"], [12, 15, "SSI"]] },
  T5: { mods: [[1, 5, "RPM"], [6, 7, "Endocrine"], [8, 12, "DMN"], [13, 15, "RUT"]] },
  T1: { mods: [[1, 4, "VF"], [5, 11, "I&I"], [12, 16, "CVR"]] },
};
function modOf(term, w) { const m = TERMS[term].mods.findIndex(([a, b]) => w >= a && w <= b); return [m + 1, TERMS[term].mods[m][2]]; }
function seeded(str) { let h = 2166136261; for (const c of str) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 100000) / 100000; }; }

const quizBank = [], fullBank = [], problems = [];
for (const term of Object.keys(TERMS)) {
  const dir = path.join(D, term.toLowerCase());
  if (!fs.existsSync(dir)) continue;
  for (const f of fs.readdirSync(dir).filter((x) => /^l\d+\.js$/.test(x)).sort()) {
    delete require.cache[require.resolve(path.join(dir, f))];
    for (const L of require(path.join(dir, f))) {
      const [module, moduleName] = modOf(term, L.week);
      const q = { id: L.id, term, week: L.week, wl: L.weekLabel || String(L.week), module, moduleName, lec: L.lec, items: {} };
      const full = { ...q, concept: L.concept, fact: L.fact, ilo: L.ilo || "", items: {} };
      for (const lv of ["R", "O", "M"]) {
        const it = L.items[lv];
        if (!it || it.options.length !== 5 || it.wrong.length !== 4) { problems.push(`${L.id} ${lv} malformed`); continue; }
        const rnd = seeded(L.id + lv);
        const order = [0, 1, 2, 3, 4];
        for (let i = 4; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
        const options = order.map((k) => it.options[k]);
        const correct = order.indexOf(0);
        const wrong = order.map((k) => (k === 0 ? "" : it.wrong[k - 1]));
        const patterns = order.map((k) => (k === 0 ? "" : (it.patterns || [])[k - 1] || ""));
        const txt = JSON.stringify([it.stem, options, it.why, wrong]);
        if (DASH.test(txt)) problems.push(`${L.id} ${lv} has a dash`);
        q.items[lv] = { stem: it.stem, options, correct, why: it.why, wrong };
        full.items[lv] = { ...q.items[lv], patterns, steps: it.steps || [] };
      }
      quizBank.push(q); fullBank.push(full);
    }
  }
}
if (problems.length) { console.log(problems.join("\n")); process.exit(1); }
const safe = (v) => JSON.stringify(v).replace(/</g, "\\u003c").split("\u2028").join("\\u2028").split("\u2029").join("\\u2029");
const style = fs.readFileSync(path.join(D, "style.css"), "utf8");
fs.mkdirSync(path.join(D, "site"), { recursive: true });
const quiz = fs.readFileSync(path.join(D, "quiz-template.html"), "utf8").replace("__STYLE__", () => style).replace("__BANK__", () => safe(quizBank));
fs.writeFileSync(path.join(D, "site", "index.html"), quiz);
const st = fs.readFileSync(path.join(D, "strategist-template.html"), "utf8").replace("__STYLE__", () => style).replace("__BANK__", () => safe(fullBank));
const strat = st.replace("__FULL__", "false");
fs.writeFileSync(path.join(D, "strategist.html"), strat);
fs.writeFileSync(path.join(D, "strategist-full.html"), st.replace("__FULL__", "true"));
const byTerm = {}; quizBank.forEach((l) => (byTerm[l.term] = (byTerm[l.term] || 0) + 1));
console.log("ladders", JSON.stringify(byTerm), "| quiz", quiz.length, "| strategist", strat.length);
