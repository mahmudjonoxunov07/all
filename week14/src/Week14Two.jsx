import { useEffect, useMemo, useRef, useState } from 'react';
import './github.css';
import './node.css';

/* ==========================================================================
   Static mirrors of the real data files in week14/server/data/
   ========================================================================== */

const INITIAL_STUDENTS = [
  { id: 202537229, name: 'Mahmudjon Okhunov', scores: [92, 88, 95] },
  { id: 202537228, name: 'Asadbek Nosirjonov', scores: [85, 91, 79] },
  { id: 202537216, name: 'Diyorbek Khasanov', scores: [74, 68, 81] },
  { id: 202537204, name: 'Sevinch Karimova', scores: [98, 94, 97] },
  { id: 202537241, name: 'Javohir Tursunov', scores: [61, 58, 70] },
];

const PROJECTS = [
  {
    id: 'all',
    name: 'Web programming workbook',
    stack: 'HTML · CSS · React',
    description: 'Every lecture task from weeks 2–14, with week hubs and small React apps per topic.',
    url: 'https://mahmudjonoxunov07.github.io/all/',
  },
  {
    id: 'task11',
    name: 'Student directory',
    stack: 'JavaScript · DOM',
    description: 'Searchable student cards built with plain JavaScript and a small data module.',
    url: 'https://mahmudjonoxunov07.github.io/all/task11/',
  },
  {
    id: 'week12',
    name: 'Shopping cart and effects',
    stack: 'React · useState · useEffect',
    description: 'A storefront with quantities, plus fetch, stopwatch and weather demos.',
    url: 'https://mahmudjonoxunov07.github.io/all/week12/dist/index.html',
  },
  {
    id: 'week13',
    name: 'Forms and router',
    stack: 'React · Router',
    description: 'Controlled forms with validation and a small course catalogue SPA.',
    url: 'https://mahmudjonoxunov07.github.io/all/week13/dist/week13_2.html',
  },
];

function letterFor(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

/* Same shape as the table Node prints with console.table in grades.js. */
function formatConsoleTable(graded) {
  const data = graded.map((student, index) => ({
    index: String(index),
    name: `'${student.name}'`,
    scores: `'${student.scores.join(' / ')}'`,
    average: student.average.toFixed(1),
    letter: `'${student.letter}'`,
  }));
  const headers = { index: '(index)', name: 'name', scores: 'scores', average: 'average', letter: 'letter' };
  const keys = ['index', 'name', 'scores', 'average', 'letter'];
  const widths = keys.map((key) =>
    Math.max(headers[key].length, ...data.map((row) => row[key].length)),
  );
  const rule = (left, mid, right) => left + widths.map((width) => '─'.repeat(width + 2)).join(mid) + right;
  const row = (entry) =>
    '│ ' + keys.map((key, index) => entry[key].padEnd(widths[index])).join(' │ ') + ' │';

  return [
    rule('┌', '┬', '┐'),
    row(headers),
    rule('├', '┼', '┤'),
    ...data.map(row),
    rule('└', '┴', '┘'),
  ].join('\n');
}

const SERVER_JS = `import 'dotenv/config'; // loads server/.env before process.env is read
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

async function readJson(file) {
  return JSON.parse(await readFile(join(here, 'data', file), 'utf8'));
}

const routes = {
  '/':             { type: 'text/plain; charset=utf-8', body: () => "Welcome to Mahmudjon's Node.js server" },
  '/time':         { type: 'application/json; charset=utf-8', body: () => ({ time: new Date().toISOString() }) },
  '/data':         { type: 'application/json; charset=utf-8', body: () => readJson('students.json') },
  '/api/students': { type: 'application/json; charset=utf-8', body: () => readJson('students.json') },
  '/api/grades':   { type: 'application/json; charset=utf-8', body: () => readJson('grades.json') },
  '/api/projects': { type: 'application/json; charset=utf-8', body: () => readJson('projects.json') },
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://' + (request.headers.host || 'localhost'));
  const path = url.pathname.replace(/\\/+$/, '') || '/';
  response.setHeader('Access-Control-Allow-Origin', '*');

  const route = request.method === 'GET' ? routes[path] : undefined;
  if (!route) {
    response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: 'Not found', path, method: request.method }, null, 2));
    return;
  }

  try {
    const body = await route.body();
    response.writeHead(200, { 'Content-Type': route.type });
    response.end(typeof body === 'string' ? body : JSON.stringify(body, null, 2));
  } catch (error) {
    response.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify({ error: error.message }, null, 2));
  }
}).listen(PORT, () => console.log('Week 14 lab listening on http://localhost:' + PORT));`;

const ENV_AND_PACKAGE = `# server/.env — copied from .env.example, never committed (.gitignore)
PORT=3000

# server/package.json
{
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "grades": "node grades.js"
  },
  "dependencies": { "dotenv": "^16.4.5" }
}

# terminal
npm install
cp .env.example .env
npm start`;

const GRADES_JS = `import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const students = JSON.parse(await readFile(join(here, 'data', 'students.json'), 'utf8'));

function letterFor(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

const graded = students.map((student) => {
  const total = student.scores.reduce((sum, score) => sum + score, 0);
  const average = total / student.scores.length;
  return { ...student, average: Number(average.toFixed(1)), letter: letterFor(average) };
});

const classAverage =
  graded.reduce((sum, student) => sum + student.average, 0) / graded.length;

await writeFile(
  join(here, 'data', 'grades.json'),
  JSON.stringify({ generatedAt: new Date().toISOString(), students: graded, classAverage: +classAverage.toFixed(1) }, null, 2),
  'utf8',
);

console.table(graded.map(({ name, scores, average, letter }) => ({
  name, scores: scores.join(' / '), average, letter,
})));
console.log('Class average: ' + classAverage.toFixed(1) + ' — written to data/grades.json');`;

const FALLBACK_CODE = `const BUNDLED_PROJECTS = [/* the same projects.json shipped in the bundle */];
const [projects, setProjects] = useState(BUNDLED_PROJECTS);
const [state, setState] = useState({ kind: 'loading', message: 'GET /api/projects …' });

async function requestProjects(signal) {
  try {
    const response = await fetch('./api/projects', { signal });
    if (!response.ok) throw new Error(response.status + ' ' + response.statusText);
    setProjects(await response.json());
    setState({ kind: 'live', message: '200 OK — served by the Node server.' });
  } catch (error) {
    // GitHub Pages has no Node process: keep the bundled list and say why.
    setProjects(BUNDLED_PROJECTS);
    setState({ kind: 'fallback', message: 'Request failed (' + error.message + '), bundled data kept.' });
  }
}`;

const PRACTICE_EXERCISES = [
  {
    id: 'ex1',
    label: '1 · Sync vs async',
    title: 'Exercise 1 — What is the main difference between readFileSync and readFile?',
    answer:
      'readFileSync is synchronous: it blocks the whole Node.js process until every byte is read, so no other code runs meanwhile. readFile starts the read and returns immediately, handing control back to the event loop so a server can keep answering other requests. Use async reads in servers; a sync read is only acceptable in a short CLI or startup script.',
    file: 'read-async.js',
    code: `import { readFile, readFileSync } from 'node:fs';

// Blocking: nothing else runs until the file is fully on disk.
const raw = readFileSync('./data/students.json', 'utf8');
console.log('sync read:', JSON.parse(raw).length, 'students');

// Non-blocking: the order of these lines proves the loop kept going.
console.log('1 before readFile');
readFile('./data/students.json', 'utf8', (error, data) => {
  if (error) throw error;
  console.log('3 readFile finished:', JSON.parse(data).length, 'students');
});
console.log('2 after readFile — other code ran first');`,
    output: `sync read: 5 students
1 before readFile
2 after readFile — other code ran first
3 readFile finished: 5 students`,
  },
  {
    id: 'ex2',
    label: '2 · exports',
    title: 'Exercise 2 — What is the difference between module.exports and exports in CommonJS?',
    answer:
      'exports is only a shortcut reference to module.exports. Adding properties through exports works, but assigning a new value to exports breaks that reference and exports nothing. When a module exports a single value — one function or object — assign module.exports = ... directly.',
    file: 'app.js',
    code: `/* student.js — several named properties: exports.x works */
exports.firstName = 'Mahmudjon';
exports.year = 2;

/* greet.js — one function: must use module.exports = ... */
module.exports = function greet(name) {
  return 'Hello, ' + name + '!';
};

/* app.js */
const student = require('./student');
const greet = require('./greet');

console.log(student.firstName, student.year); // Mahmudjon 2
console.log(greet(student.firstName));        // Hello, Mahmudjon!

/* Broken: exports = function () {} stays local and exports nothing. */`,
    output: `Mahmudjon 2
Hello, Mahmudjon!

# exports.add = ...        ✓ adds a property to module.exports
# exports = singleFn       ✗ breaks the reference — use module.exports = singleFn`,
  },
  {
    id: 'ex3',
    label: '3 · List files',
    title: 'Exercise 3 — Write a Node.js script that reads all files in the current directory and prints their names and sizes.',
    answer:
      'readdir gives the names in a folder and stat gives the details of one entry. Await them inside an async function (or with top-level await in an ES module), join paths with path.join and skip folders with stat.isFile().',
    file: 'list-files.js',
    code: `import { readdir, stat } from 'node:fs/promises';
import { join } from 'node:path';

async function listFiles(directory = '.') {
  const entries = await readdir(directory);
  for (const name of entries) {
    const info = await stat(join(directory, name));
    if (info.isFile()) {
      console.log(name.padEnd(18) + String(info.size).padStart(6) + ' bytes');
    }
  }
}

listFiles('./data');`,
    output: `grades.json          967 bytes
projects.json       1071 bytes
students.json        382 bytes`,
  },
  {
    id: 'ex4',
    label: '4 · .gitignore',
    title: 'Exercise 4 — Why should node_modules be added to .gitignore?',
    answer:
      'node_modules can contain hundreds of thousands of files and hundreds of megabytes, and it is completely reproducible: npm install rebuilds it from package.json and package-lock.json. Committing it bloats the repository, slows clones and may store platform-specific binaries. Commit package.json, package-lock.json and .env.example; ignore node_modules and the real .env.',
    file: '.gitignore',
    code: `# server/.gitignore — never commit installed packages or secrets
node_modules/
.env

# What you DO commit instead:
# package.json        "dependencies": { "dotenv": "^16.4.5" }
# package-lock.json   exact versions for reproducible installs
# .env.example        placeholder values for teammates (PORT=3000)

# Recreate node_modules anywhere with:
# npm install`,
    output: `$ npm install
added 1 package in 1s

$ git status --short
# clean — node_modules/ and .env are ignored
# package.json, package-lock.json and .env.example are tracked`,
  },
];

/* ==========================================================================
   Small building blocks
   ========================================================================== */

function CodeCard({ file, code, language = 'js' }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code">
      <div className="code-head">
        <span className="code-file">
          {file} <span style={{ color: 'var(--dim)' }}>· {language}</span>
        </span>
        <button type="button" className="copy" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function SectionHead({ id, title, note }) {
  return (
    <div className="section-head">
      <h2 id={id}>{title}</h2>
      <p>{note}</p>
    </div>
  );
}

/* ==========================================================================
   Lab server — routes, with a request simulator
   ========================================================================== */

const ROUTE_OPTIONS = [
  { path: '/', label: 'GET  /' },
  { path: '/time', label: 'GET  /time' },
  { path: '/data', label: 'GET  /data' },
  { path: '/api/grades', label: 'GET  /api/grades' },
  { path: '/api/projects', label: 'GET  /api/projects' },
  { path: '/api/missing', label: 'GET  /api/missing' },
];

function RoutesDemo({ report }) {
  const [active, setActive] = useState('/time');
  const [clock, setClock] = useState(() => new Date().toISOString());

  const choose = (path) => {
    setActive(path);
    if (path === '/time') setClock(new Date().toISOString());
  };

  const responses = useMemo(
    () => ({
      '/': {
        status: 200,
        type: 'text/plain; charset=utf-8',
        text: true,
        body: "Welcome to Mahmudjon's Node.js server",
      },
      '/time': {
        status: 200,
        type: 'application/json; charset=utf-8',
        body: { time: clock },
      },
      '/data': {
        status: 200,
        type: 'application/json; charset=utf-8',
        body: INITIAL_STUDENTS,
      },
      '/api/students': {
        status: 200,
        type: 'application/json; charset=utf-8',
        body: INITIAL_STUDENTS,
      },
      '/api/grades': {
        status: 200,
        type: 'application/json; charset=utf-8',
        body: report,
      },
      '/api/projects': {
        status: 200,
        type: 'application/json; charset=utf-8',
        body: PROJECTS,
      },
      '/api/missing': {
        status: 404,
        type: 'application/json; charset=utf-8',
        body: { error: 'Not found', path: '/api/missing', method: 'GET' },
      },
    }),
    [report, clock],
  );

  const answer = responses[active];

  return (
    <>
      <div className="split">
        <div>
          <div className="routes" role="group" aria-label="Choose a route to request">
            {ROUTE_OPTIONS.map((route) => (
              <button
                key={route.path}
                type="button"
                className="route-btn"
                aria-pressed={active === route.path}
                onClick={() => choose(route.path)}
              >
                {route.label}
              </button>
            ))}
          </div>

          <div className="terminal">
            <div className="term-head">
              <span className="term-dots" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span>bash · localhost:3000</span>
            </div>
            <p className="prompt">
              <b>$</b> curl -i http://localhost:3000{active}
            </p>
            <div className="status-line">
              <span className={answer.status === 200 ? 'status-ok' : 'status-err'}>
                HTTP/1.1 {answer.status} {answer.status === 200 ? 'OK' : 'Not Found'}
              </span>
              <span className="status-meta">content-type: {answer.type}</span>
            </div>
            <pre>
              <code>{answer.text ? answer.body : JSON.stringify(answer.body, null, 2)}</code>
            </pre>
          </div>
          <p className="tagline" style={{ marginTop: '12px' }}>
            <code>GET /</code> is plain text, everything else is JSON — including the 404, so a
            client never crashes on an unknown path. The port comes from <code>.env</code> through{' '}
            <code>dotenv</code>.
          </p>
        </div>

        <div>
          <CodeCard file="server/server.js" code={SERVER_JS} />
          <div style={{ marginTop: '14px' }}>
            <CodeCard file=".env + package.json" code={ENV_AND_PACKAGE} language="bash" />
          </div>
        </div>
      </div>
    </>
  );
}

/* ==========================================================================
   Practice challenge — grade calculator CLI
   ========================================================================== */

function GradesDemo() {
  const [students, setStudents] = useState(INITIAL_STUDENTS);

  const graded = useMemo(
    () =>
      students.map((student) => {
        const average =
          student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;
        return { ...student, average: Number(average.toFixed(1)), letter: letterFor(average) };
      }),
    [students],
  );

  const classAverage = useMemo(() => {
    const total = graded.reduce((sum, student) => sum + student.average, 0);
    return Number((total / graded.length).toFixed(1));
  }, [graded]);

  const report = useMemo(
    () => ({
      generatedAt: '2026-12-14T09:00:00.000Z',
      students: graded,
      classAverage,
    }),
    [graded, classAverage],
  );

  const changeScore = (studentId, index, value) => {
    const clamped = Math.max(0, Math.min(100, Number(value) || 0));
    setStudents((previous) =>
      previous.map((student) =>
        student.id === studentId
          ? {
              ...student,
              scores: student.scores.map((score, position) =>
                position === index ? clamped : score,
              ),
            }
          : student,
      ),
    );
  };

  return (
    <>
      <div className="table-wrap">
        <table className="grades">
          <caption>
            Editable copy of students.json — change a score and the report recalculates with the
            same rule as grades.js (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60).
          </caption>
          <thead>
            <tr>
              <th scope="col">Student</th>
              <th scope="col">ID</th>
              <th scope="col">Test 1</th>
              <th scope="col">Test 2</th>
              <th scope="col">Exam</th>
              <th scope="col">Average</th>
              <th scope="col">Letter</th>
            </tr>
          </thead>
          <tbody>
            {graded.map((student) => (
              <tr key={student.id}>
                <td className="who">{student.name}</td>
                <td className="id">{student.id}</td>
                {student.scores.map((score, index) => (
                  <td key={index}>
                    <input
                      className="score-input"
                      type="number"
                      min="0"
                      max="100"
                      value={score}
                      aria-label={`${student.name}, score ${index + 1}`}
                      onChange={(event) => changeScore(student.id, index, event.target.value)}
                    />
                  </td>
                ))}
                <td className="average">{student.average.toFixed(1)}</td>
                <td>
                  <span className={`letter ${student.letter.toLowerCase()}`}>
                    {student.letter}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-foot">
          <span>
            Class average <strong>{classAverage.toFixed(1)}</strong> · {graded.length} students
          </span>
          <button
            type="button"
            className="copy"
            onClick={() => setStudents(INITIAL_STUDENTS)}
          >
            Reset scores
          </button>
        </div>
      </div>

      <div className="split" style={{ marginTop: '18px' }}>
        <div>
          <div className="terminal" style={{ marginBottom: '14px' }}>
            <div className="term-head">
              <span className="term-dots" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span>node grades.js · console output</span>
            </div>
            <pre>
              <code>
                {formatConsoleTable(graded)}
                {'\n\n'}
                {`Class average: ${classAverage.toFixed(1)} — written to data/grades.json`}
              </code>
            </pre>
          </div>

          <div className="section-head" style={{ marginBottom: '10px' }}>
            <h3 style={{ font: '700 .72rem var(--mono)', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--dim)' }}>
              data/grades.json — written by the script
            </h3>
            <p style={{ font: '500 .66rem var(--mono)' }}>live preview</p>
          </div>
          <pre className="json-preview">
            <code>{JSON.stringify(report, null, 2)}</code>
          </pre>
        </div>
        <div>
          <CodeCard file="server/grades.js" code={GRADES_JS} />
        </div>
      </div>
    </>
  );
}

/* ==========================================================================
   Practice exercises 1–4 — question, answer, code and terminal output
   ========================================================================== */

function PracticeTabs() {
  const [active, setActive] = useState(PRACTICE_EXERCISES[0].id);
  const activeIndex = PRACTICE_EXERCISES.findIndex((exercise) => exercise.id === active);
  const exercise = PRACTICE_EXERCISES[activeIndex];

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next =
      event.key === 'ArrowRight'
        ? (activeIndex + 1) % PRACTICE_EXERCISES.length
        : (activeIndex - 1 + PRACTICE_EXERCISES.length) % PRACTICE_EXERCISES.length;
    setActive(PRACTICE_EXERCISES[next].id);
    document.getElementById(`tab-${PRACTICE_EXERCISES[next].id}`)?.focus();
  };

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Practice exercises 1 to 4" onKeyDown={onKeyDown}>
        {PRACTICE_EXERCISES.map((item) => (
          <button
            key={item.id}
            id={`tab-${item.id}`}
            type="button"
            role="tab"
            className="tab"
            aria-selected={active === item.id}
            aria-controls={`panel-${item.id}`}
            tabIndex={active === item.id ? 0 : -1}
            onClick={() => setActive(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div
        className="tab-panel"
        id={`panel-${exercise.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${exercise.id}`}
      >
        <div className="practice-head">
          <h3>{exercise.title}</h3>
          <p className="lead">{exercise.answer}</p>
        </div>
        <div className="split">
          <CodeCard file={exercise.file} code={exercise.code} />
          <div className="terminal">
            <div className="term-head">
              <span className="term-dots" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span>node {exercise.file}</span>
            </div>
            <pre>
              <code>{exercise.output}</code>
            </pre>
          </div>
        </div>
      </div>
    </>
  );
}

/* ==========================================================================
   Homework — a React page on GET /api/projects, with a bundled fallback
   ========================================================================== */

function ProjectsFromApi() {
  const [simulate, setSimulate] = useState(false);
  const [projects, setProjects] = useState(PROJECTS);
  const [state, setState] = useState({
    kind: 'idle',
    message: 'No request sent yet — the grid below is the bundled copy of projects.json.',
  });
  const controllerRef = useRef(null);

  useEffect(() => () => controllerRef.current?.abort(), []);

  const request = async () => {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setState({ kind: 'loading', message: 'GET /api/projects …' });

    try {
      const response = await fetch('./api/projects', { signal: controller.signal });
      if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Unexpected payload');
      setProjects(data);
      setState({ kind: 'live', message: '200 OK — the page is being served by the Node server.' });
    } catch (requestError) {
      if (requestError.name === 'AbortError') return;
      setProjects(PROJECTS);
      setState({
        kind: 'fallback',
        message: `Request failed (${requestError.message}). The bundled copy stays on screen — that is the fallback.`,
      });
    }
  };

  const kind = simulate ? 'live' : state.kind;
  const badge =
    kind === 'live'
      ? 'source: live API'
      : kind === 'fallback'
        ? 'source: bundled fallback'
        : kind === 'loading'
          ? 'requesting…'
          : 'bundled · no request yet';

  const detail = simulate
    ? '200 OK — simulated answer, exactly what server.js returns.'
    : state.message;

  return (
    <div>
      <div className="switch-row">
        <label className="switch" htmlFor="simulate-server">
          <input
            id="simulate-server"
            type="checkbox"
            checked={simulate}
            onChange={(event) => setSimulate(event.target.checked)}
          />
          <span className="switch-track" aria-hidden="true" />
          <span className="switch-label">Pretend the Node server answered</span>
        </label>
        <span className={`source-badge ${kind === 'live' ? 'live' : kind === 'fallback' ? 'fallback' : ''}`}>
          {badge}
        </span>
      </div>

      <p className="tagline" style={{ padding: '10px 0', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
        <button type="button" className="btn" onClick={request} disabled={simulate}>
          Send GET /api/projects
        </button>
        <span role="status">{detail}</span>
      </p>

      <div className="projects-4">
        {projects.map((project) => (
          <article className="project-mini" key={project.id}>
            <span className="stack">{project.stack}</span>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <a href={project.url} target="_blank" rel="noopener noreferrer">
              Open project ↗
            </a>
          </article>
        ))}
      </div>

      <div style={{ marginTop: '18px' }}>
        <CodeCard file="client/projects.jsx" code={FALLBACK_CODE} />
      </div>
    </div>
  );
}

/* ==========================================================================
   Page
   ========================================================================== */

export default function Week14Two() {
  useEffect(() => {
    document.title = 'Week 14_2 — Node.js | Mahmudjon Okhunov';
  }, []);

  const initialReport = useMemo(
    () => ({
      generatedAt: '2026-12-14T09:00:00.000Z',
      students: INITIAL_STUDENTS.map((student) => {
        const average =
          student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;
        return {
          ...student,
          average: Number(average.toFixed(1)),
          letter: letterFor(average),
        };
      }),
      classAverage: 82.1,
    }),
    [],
  );

  const navItems = [
    { href: '#rubric', label: 'Checklist' },
    { href: '#routes', label: 'Lab server' },
    { href: '#grades', label: 'Grade CLI' },
    { href: '#fs', label: 'Practice 1–4' },
    { href: '#homework', label: 'Homework' },
    { href: '#server', label: 'Server files' },
  ];

  return (
    <div className="app">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="../../index.html">
            <span className="brand-mark" aria-hidden="true">[14]</span>
            <span className="brand-text">
              <strong>Mahmudjon Okhunov</strong>
              <small>Node.js · week 14</small>
            </span>
          </a>

          <nav className="nav" aria-label="Page navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="top-actions">
            <span className="pill warn">
              <span className="dot" aria-hidden="true" />
              Node.js · static demo
            </span>
          </div>
        </div>
      </header>

      <main className="shell" id="main">
        <nav className="crumbs" aria-label="Breadcrumb">
          <a href="../../index.html">Web programming</a>
          <span aria-hidden="true">/</span>
          <a href="../../week14container.html">Week 14</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Part 2 · Node.js</span>
        </nav>

        <section className="hero">
          <div className="hero-grid">
            <div>
              <p className="kicker">Homework · Node.js</p>
              <h1 className="display">
                JavaScript on the <em>other side</em> of fetch().
              </h1>
              <p className="lead">
                A Node.js lab on the built-in <code>http</code> module — <code>GET /</code> welcome,{' '}
                <code>/time</code>, the bonus <code>/data</code> read with <code>fs</code>, JSON
                routes and a JSON 404, with the port coming from <code>.env</code> through{' '}
                <code>dotenv</code>. Plus the grade-calculator CLI, four practice exercises and a
                React client for <code>GET /api/projects</code>.
              </p>
              <div className="btn-row">
                <a className="btn primary" href="#rubric">This week&rsquo;s checklist →</a>
                <a className="btn" href="#server">Server files</a>
              </div>
            </div>

            <aside className="hero-note">
              <strong>Server vs. page</strong>
              GitHub Pages cannot run Node.js, so this page is the report and the runnable server
              ships in <code>week14/server/</code>. Run <code>npm install</code>, copy{' '}
              <code>.env.example</code> to <code>.env</code> and <code>npm start</code> — the same
              JSON appears on <code>localhost:3000</code>.
            </aside>
          </div>

          <dl className="stats">
            <div className="stat accent">
              <dt>Routes</dt>
              <dd>6<small>welcome · time · data · API · 404</small></dd>
            </div>
            <div className="stat">
              <dt>Data files</dt>
              <dd>3<small>students · grades · projects</small></dd>
            </div>
            <div className="stat">
              <dt>Students graded</dt>
              <dd>{INITIAL_STUDENTS.length}<small>three scores each, A–F</small></dd>
            </div>
            <div className="stat">
              <dt>Client</dt>
              <dd style={{ fontSize: '1.1rem' }}>
                React<small>reads the API, falls back gracefully</small>
              </dd>
            </div>
          </dl>
        </section>

        <section className="section" id="rubric" aria-labelledby="rubric-title">
          <SectionHead
            id="rubric-title"
            title="Friday&rsquo;s deliverables"
            note="grading slide · 4 × 25%"
          />
          <div className="rubric-grid">
            <a className="rubric-card" href="#grades">
              <span className="rubric-weight">25%</span>
              <strong>Practice Challenge</strong>
              <span>
                Student grade calculator CLI: reads <code>students.json</code>, averages three
                scores, assigns A–F, writes <code>grades.json</code> and prints a console table.
              </span>
            </a>
            <a className="rubric-card" href="#fs">
              <span className="rubric-weight">25%</span>
              <strong>Practice Exercises 1–4</strong>
              <span>
                Sync vs async reads, <code>module.exports</code> vs <code>exports</code>, listing
                files with sizes, and why <code>node_modules</code> stays out of git.
              </span>
            </a>
            <a className="rubric-card" href="#routes">
              <span className="rubric-weight">25%</span>
              <strong>Node.js Server</strong>
              <span>
                Lab server on <code>http</code>: <code>/</code> Welcome, <code>/time</code> current
                time, 404 for others, bonus <code>/data</code>, <code>npm start</code>, dotenv{' '}
                <code>PORT</code>.
              </span>
            </a>
            <a className="rubric-card" href="../../portfolio.html#node-work">
              <span className="rubric-weight">25%</span>
              <strong>Personal page update</strong>
              <span>
                A &ldquo;Node.js on the server&rdquo; section on my personal page with the lab
                routes, the grade CLI and links to the real code.
              </span>
            </a>
          </div>
        </section>

        <section className="section" id="routes" aria-labelledby="routes-title">
          <SectionHead
            id="routes-title"
            title="Lab · Node.js server on the http module"
            note="npm start · PORT from .env"
          />
          <p className="lead" style={{ marginBottom: '22px', fontSize: '.95rem' }}>
            Target from the lab slide: <code>GET /</code> returns Welcome, <code>GET /time</code>{' '}
            returns the current time, and anything else gets a 404 instead of crashing — plus the
            bonus <code>GET /data</code> built from <code>fs</code>. Pick a route to see the exact
            status line, content type and body the server returns.
          </p>
          <RoutesDemo report={initialReport} />
        </section>

        <section className="section" id="grades" aria-labelledby="grades-title">
          <SectionHead
            id="grades-title"
            title="Practice challenge · Student grade calculator CLI"
            note="npm run grades"
          />
          <p className="lead" style={{ marginBottom: '18px', fontSize: '.95rem' }}>
            <code>grades.js</code> reads <code>data/students.json</code>, averages each student&rsquo;s
            three scores, assigns a letter grade (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60, F below 60), writes{' '}
            <code>data/grades.json</code> and prints a formatted table. Edit a score below and the
            console output recalculates with the same rule.
          </p>
          <GradesDemo />
        </section>

        <section className="section" id="fs" aria-labelledby="fs-title">
          <SectionHead
            id="fs-title"
            title="Practice exercises 1–4"
            note="question · answer · code"
          />
          <p className="lead" style={{ marginBottom: '18px', fontSize: '.95rem' }}>
            The four study-guide exercises with a full answer, a runnable snippet and its terminal
            output. Use the arrow keys to move between tabs.
          </p>
          <PracticeTabs />
        </section>

        <section className="section" id="homework" aria-labelledby="homework-title">
          <SectionHead
            id="homework-title"
            title="Homework · React client on GET /api/projects"
            note="loading · fallback"
          />
          <p className="lead" style={{ marginBottom: '18px', fontSize: '.95rem' }}>
            The client asks the API for its project list. Press <strong>Send GET /api/projects</strong>{' '}
            to watch the request fail on GitHub Pages, where no Node process is running — the same
            component keeps rendering the bundled JSON instead of an error screen.
          </p>
          <ProjectsFromApi />
        </section>

        <section className="section" id="server" aria-labelledby="server-title">
          <SectionHead id="server-title" title="The server, for real" note="week14/server/" />
          <div className="split">
            <div>
              <ul className="tree" aria-label="Server file tree">
                <li><a href="../server/server.js">server.js</a><span className="size">http · /time · 404</span></li>
                <li><a href="../server/grades.js">grades.js</a><span className="size">fs · JSON · console.table</span></li>
                <li><a href="../server/package.json">package.json</a><span className="size">start · grades · dotenv</span></li>
                <li><a href="../server/.env.example">.env.example</a><span className="size">PORT=3000</span></li>
                <li><a href="../server/.gitignore">.gitignore</a><span className="size">node_modules · .env</span></li>
                <li><span className="dir">data/</span><span className="size">3 JSON files</span></li>
                <li><a href="../server/data/students.json">students.json</a><span className="size">5 students</span></li>
                <li><a href="../server/data/grades.json">grades.json</a><span className="size">computed</span></li>
                <li><a href="../server/data/projects.json">projects.json</a><span className="size">4 projects</span></li>
                <li><a href="../server/README.md">README.md</a><span className="size">how to run</span></li>
              </ul>
            </div>
            <div>
              <CodeCard
                file="terminal"
                language="bash"
                code={`cd all/week14/server
npm install
cp .env.example .env      # PowerShell: Copy-Item .env.example .env
npm start

curl http://localhost:3000/
curl http://localhost:3000/time
curl http://localhost:3000/data
curl -i http://localhost:3000/nope

npm run grades            # grade calculator CLI`}
              />
              <p className="tagline" style={{ marginTop: '12px' }}>
                Only <code>dotenv</code> is installed from npm; the rest is Node&rsquo;s built-in{' '}
                <code>node:http</code>, <code>node:fs</code> and <code>node:path</code>. The real{' '}
                <code>.env</code> is git-ignored and <code>.env.example</code> documents it.
              </p>
            </div>
          </div>
        </section>

        <nav className="pager" aria-label="Week 14 parts">
          <a href="../14.1/index.html">
            <span>Previous</span>
            ← Part 1 · GitHub API
          </a>
          <a href="../../week14container.html">
            <span>Week 14</span>
            All parts →
          </a>
        </nav>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <p>Week 14 · Part 2 — Node.js lab, file system CLI and JSON API</p>
          <nav className="footer-nav" aria-label="Footer">
            <a href="../../index.html">Course index</a>
            <a href="../../week14container.html">Week 14 hub</a>
            <a href="../../portfolio.html#node-work">Personal page</a>
            <a href="../14.1/index.html">Part 1 · GitHub API →</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
