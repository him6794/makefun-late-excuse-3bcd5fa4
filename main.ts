import { writeFileSync, mkdirSync } from 'node:fs';

// One-line excuse for being late to work. Gate: at most 140 characters.
const LINE =
  'I am late because my alarm clock unionized, my coffee machine filed a grievance, and my car took a scenic route through my own garage.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', LINE + '\n');
