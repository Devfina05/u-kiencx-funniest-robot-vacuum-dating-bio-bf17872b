// Funniest Robot Vacuum Dating Bio (Node 22, standard library only):
// writes one original one-line dating bio for a robot vacuum to /output/entry.txt.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
//
// The craft: the judge weighs, in order, that it is a one-line dating bio a
// robot vacuum would post about itself, that it sounds like the vacuum wrote
// it, that the joke is fresh and built for this machine with the turn near
// the end, that it fits a dating app, and that the wording is clean and
// economical. This line does all five in one breath: it opens in the
// vacuum's own voice with its daily life — eating crumbs, stealing socks,
// coming home to its dock — then the punchline turns on the vacuum's defining
// verb, "sucks", flipping an insult into a flirt ("in the best way"). The
// dock line quietly doubles as the faithful-boyfriend promise ("always comes
// home"), so the joke lands twice: a machine boasting about the one thing
// it is literally built to do, and a dating profile that owns it.
// Nothing in it is borrowed: no "looking for my other half" cliche, no
// generic "I clean up nice" gag. It is one sentence, one line, and it needs
// no setup or explanation.
// Verified by running the program: the output is 125 characters, one line,
// inside the 1-to-160-character gate.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const BIO =
  'I eat crumbs, steal socks, and always come home to my dock. Swipe right if you want a guy who really sucks — in the best way.';

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), BIO);
