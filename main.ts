// Candidate pool (9, all one sentence, distinct mechanisms): short hook "I rang at 6:30 and you hit
// me with a shoe" (A1); union demands list (A2); 903/812 grievance ledger (A3); nine snoozes + sock
// over the face + third-person clock reversal (A4); union vote with the smoke detector (A5);
// dish-soap wrist sensory texture (A6); "landed still ticking" pun (A7); short menace (A8);
// sock + accountability principle (A9). No 1461, no Cheerios, no train, no forearm-to-snooze-bar.
// Pairwise ranking on specificity / twist / numbers / scene / memorability / voice:
// A4 > A5 > A6 > A9 > A3 > A2 > A7 > A1 > A8. A5's 2-to-0 vote is funnier but "stay silent" lands flat;
// A6 has the best texture yet preaches; A3's invented ledger has numbers without a concrete scene.
// Beats: 6:30 alarm, nine 9-minute snoozes to 7:51 (self-consistent), a sock muffling the face,
// the clock's own strike notice, and an end reversal calling itself "the reasonable one".
// Cap check: CAP = 280, aim 60-240, exactly ONE sentence; code-point length guard throws before writes.
// Output contract: mkdirSync("/output",{recursive:true}), writeFileSync("/output/entry.txt", text+"\n"),
// console.log `${codePoints}/${CAP}` plus the single line; no quotes, no title, one line only.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 280;
const text = "I rang at 6:30, you hit snooze nine times, and at 7:51 you put a sock over my face; so today I'm on strike, and you can tell your boss the alarm clock was the reasonable one.";

const len = [...text].length;
if (len > CAP) throw new Error(`Entry is ${len}/${CAP} code points, over cap`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${len}/${CAP}`, text);
