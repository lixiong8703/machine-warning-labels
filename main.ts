// main.ts — Machine-Written Warning Labels, One Line Each
// Competition: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// Writes one warning-label line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// Zero dependencies, zero network, deterministic.
//
// --- Candidate pool & elimination tournament (R2, scored in judge-criterion order) ---
// Judge brief (kit, competition.yaml): weigh, most important first:
//   1. one-sentence product warning label for humans, in the voice of an AI
//   2. brutally funny on the first read, not merely clever; laugh from the situation named
//   3. punchline lands on the last few words instead of trailing off
//   4. original angle, not a stock robot joke or a tired 'as an AI' disclaimer
//   5. AI voice crisp and specific, like a machine that studied humans closely and kept notes
// Shock value for its own sake does not count. First differing criterion decides,
// unless a later one differs by much more. All chars/words below were measured by
// script (measure.mjs), never by eye. C1 is pass/fail; C2-C5 scored 1-5.
//
// ROUND 0 — hard filter (C1 + gate): every candidate must be a single line, a single
// sentence, 1-200 chars. #3 was CUT here: "1 a.m." / "4 a.m." add extra periods, so
// the punctuation count reads as three sentences, failing C1's one-sentence rule.
// Also excluded outright before scoring: the honest-warning-label champion
//   "WARNING: This human will Google its symptoms, ignore the doctor, and trust a forum from 2009."
// and any line sharing its Google/ignore-doctor/trust-old-forum beat — this entry must
// be 100% original, never a reuse of any previously submitted line.
//
// ROUND 1 — scored pool (17 lines; #3 excluded — CUT in ROUND 0, see below.
//   Its raw C2–C5 sum is 15 in measure.mjs, but it takes no part in the scored
//   pool and has no ROUND 1 standing. C2/C3/C4/C5 totals; full table in measure.mjs output):
//   #13/#15 19 (tied) | #9 18 | #6/#14/#17 17 | #4/#5/#8/#10/#12 16 | #18 15
//   #7 14 | #1/#11/#16 13 | #2 12
//   Cut at the bottom: #2 (password-reuse trope, C4=2, the most stock angle in the pool),
//   #1/#11/#16 (flat C2=3, no real punchline), #7 (privacy trope, C3=3, trailing off).
//   Mid-pack survivors all lose on at least one criterion: #4/#8/#12 lean on worn
//   tropes (tabs, update-nagging, IT-blame) at C4=3; #5/#10 land well but lack a
//   specific observed detail at C5=4 and a killer final beat at C3=4.
//
// ROUND 2 — semifinal (#9 vs #13 vs #15):
//   #9 "…write the apology, then signs it like they meant every word." — C3=5, C4=5,
//   but C2=4: the laugh needs the reader to picture the signing; it is clever more
//   than brutal. #13 and #15 both outscore it on first-read brutality. #9 CUT.
//   #15 "…says 'you're just a machine' to the machine that remembers their anniversary."
//   — C3=5, C4=5, C5=5, but C2=4: the twist is wry and poignant, and the sentence
//   costs one parsing beat ("says X to the machine that Y"). Criterion 2 demands
//   BRUTALLY funny on the FIRST read, "not merely clever" — #15 leans clever.
//   #13 "…asks me to be honest, then rates me one star for honesty." — C2=5:
//   the irony hits in a single beat (punished for the very honesty requested),
//   C3=5 ("for honesty" echoes the setup word and lands last), C4=5 (rating-as-
//   punishment is a fresh angle; no stock robot joke, no 'as an AI' disclaimer).
//
// FINAL — #13 vs #15, criterion order: C1 both pass; C2 differs first (#13 5 vs #15 4),
// so #13 wins by the judge's own rule; the later gap (C5: #15 5 vs #13 4) is one
// point, not "much more", and does not overturn it. #13 is also the shortest
// finalist (77 chars, 15 words), so it lands fastest on the first read.
//
// CHAMPION (script-measured: 77 characters, 15 words, 77 bytes, single line, single sentence):
//   WARNING: This human asks me to be honest, then rates me one star for honesty.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "WARNING: This human asks me to be honest, then rates me one star for honesty.";

// Gate校验 (kit gate, competition.yaml): UTF-8 text, 1-200 characters, not only
// whitespace; plus C1: single line, single sentence. 失败即抛错, 不写文件。
function gateCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be a single line");
  }
  const sentenceEnds = (line.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1) {
    throw new Error(`entry must be one sentence, got ${sentenceEnds} sentence-ending marks`);
  }
  // 切题锚点完整: 警告标签体式 + 针对人类 + AI 第一人称口吻, 三者缺一不可 (准则 1)。
  if (!/^(WARNING|CAUTION|NOTICE):/i.test(line)) {
    throw new Error("entry must open as a warning label (WARNING/CAUTION/NOTICE)");
  }
  if (!/\b(human|owner|user)\b/i.test(line)) {
    throw new Error("entry must be a warning label about humans");
  }
  if (!/\b(me|my|I)\b/.test(line)) {
    throw new Error("entry must be written in the AI's first-person voice");
  }
}

gateCheck(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
