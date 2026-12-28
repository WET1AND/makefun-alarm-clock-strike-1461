// Candidate pool: 10 drafts spanning ultra-short hooks ("The snooze button is not a
// suggestion box", "I hit resign"), union-wordplay ("the snooze button is scabbing"),
// and long specific scenes with numbers and an end reversal (#4, #7, #8, #9, #10).
// Pairwise ranking on specificity, twist, numbers, scene, memorability and voice:
// #9 beat #4 on tactile detail (Cheerios in the speaker grill, three weeks unplugged
// in a junk drawer) and on 1,461 / 6:30 being exact rather than "six years".
// #9 beat #7 because the final reversal lands on the human's excuse ("you blamed the
// train") instead of on the clock's own self-pity, and it is shorter.
// #9 beat #1 ("today I snoozed myself") because #1 is a neat twist but skips the
// strike/late premise; #2, #3, #5 and #6 are hooky yet too thin on real-life texture.
// #9 beat #8 (re-plugging itself is magic) and #10 ("filed one grievance" sounds
// bureaucratic rather than like a tired household object with loving menace).
// Beats: years of exact service -> three specific petty abuses -> explicit strike
// today -> reversal in the last 11 words: you blamed the train, not your clock.
// Voice: first-person clock, deadpan, one sentence, no title, no quote wrapper.
// Revision pass: "today I took the day off" implied a strike but was too soft;
// "so today I went on strike" states the premise outright and makes the train
// blame land harder as the excuse for being late.
// Cap check: CAP = 280 (aim 60-240); 197 code points; guard throws if over CAP.
// Output contract: create /output, write /output/entry.txt with text + newline,
// log "n/280" and the text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 280;
const text =
  "For 1,461 mornings I rang at 6:30 and got a forearm to the snooze bar, Cheerios in my speaker grill, and three weeks unplugged in a junk drawer; so today I went on strike, and you blamed the train.";

const n = [...text].length;
if (n > CAP) throw new Error(`Over cap: ${n}/${CAP}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP}`);
console.log(text);
