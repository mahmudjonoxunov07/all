/* ==========================================================================
   Week 14 · Part 2 — grade calculator
   Reads data/students.json, averages three scores, assigns A–F and writes
   data/grades.json.   Run:   node grades.js
   ========================================================================== */

import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const studentsPath = join(here, 'data', 'students.json');
const gradesPath = join(here, 'data', 'grades.json');

function letterFor(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

const students = JSON.parse(await readFile(studentsPath, 'utf8'));

const graded = students.map((student) => {
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  const average = total / student.scores.length;
  return {
    id: student.id,
    name: student.name,
    scores: student.scores,
    average: Number(average.toFixed(1)),
    letter: letterFor(average),
  };
});

const classAverage = graded.reduce((sum, student) => sum + student.average, 0) / graded.length;

const report = {
  generatedAt: new Date().toISOString(),
  students: graded,
  classAverage: Number(classAverage.toFixed(1)),
};

await writeFile(gradesPath, `${JSON.stringify(report, null, 2)}\n`, 'utf8');

console.table(
  graded.map(({ name, scores, average, letter }) => ({
    name,
    scores: scores.join(' / '),
    average,
    letter,
  })),
);
console.log(`Class average: ${report.classAverage} — written to data/grades.json`);
