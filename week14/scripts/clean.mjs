import { rmSync } from 'node:fs';

// The build writes into the week14 root (outDir: '../') because 14.1/ and 14.2/
// have to be real sibling folders. That means Vite cannot empty the directory
// itself, so each build clears only the output folders it owns. src/ and
// server/ are untouched.
for (const dir of ['14.1', '14.2', 'assets']) {
  rmSync(new URL(`../${dir}/`, import.meta.url), { recursive: true, force: true });
}
