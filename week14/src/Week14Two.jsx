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
  { id: 202537233, name: 'Malika Yusupova', scores: [88, 83, 86] },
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

const SERVER_JS = `import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const PORT = process.env.PORT || 3000;

async function readJson(file) {
  const raw = await readFile(new URL('./data/' + file, import.meta.url), 'utf8');
  return JSON.parse(raw);
}

const routes = {
  '/':            () => ({ name: 'Week 14 API', endpoints: ['/api/students', '/api/grades', '/api/projects'] }),
  '/api/students': () => readJson('students.json'),
  '/api/grades':   () => readJson('grades.json'),
  '/api/projects': () => readJson('projects.json'),
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://' + request.headers.host);
  const path = url.pathname.replace(/\\/+$/, '') || '/';
  response.setHeader('Content-Type', 'application/json; charset=utf-8');
  response.setHeader('Access-Control-Allow-Origin', '*');

  const handler = request.method === 'GET' ? routes[path] : undefined;
  if (!handler) {
    response.writeHead(404);
    response.end(JSON.stringify({ error: 'Not found', path }, null, 2));
    return;
  }

  try {
    response.writeHead(200);
    response.end(JSON.stringify(await handler(), null, 2));
  } catch (error) {
    response.writeHead(500);
    response.end(JSON.stringify({ error: error.message }, null, 2));
  }
}).listen(PORT, () => console.log('API on http://localhost:' + PORT));`;

const GRADES_JS = `const students = JSON.parse(await readFile(studentsPath, 'utf8'));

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
  return { ...student, average: +average.toFixed(1), letter: letterFor(average) };
});

await writeFile(gradesPath, JSON.stringify({ students: graded }, null, 2));`;

const FALLBACK_CODE = `const [projects, setProjects] = useState(BUNDLED_PROJECTS);

async function requestProjects() {
  setStatus('GET /api/projects …');

  try {
    const response = await fetch('/api/projects');
    if (!response.ok) throw new Error(response.status + ' ' + response.statusText);
    setProjects(await response.json());
    setStatus('200 OK — live Node server');
  } catch (error) {
    // GitHub Pages has no Node process: keep the bundled list and say why.
    setProjects(BUNDLED_PROJECTS);
    setStatus('fallback: ' + error.message);
  }
}`;

const FS_SNIPPETS = [
  {
    id: 'sync',
    label: 'Sync read',
    file: 'read-sync.js',
    description:
      'readFileSync blocks the whole process until the bytes are on disk. Fine for a CLI script that has nothing else to do; wrong inside a server that could be answering someone else.',
    code: `import { readFileSync } from 'node:fs';

const raw = readFileSync('./data/students.json', 'utf8');
const students = JSON.parse(raw);

console.log(students.length + ' students'); // 6 students`,
    output: `6 students\n\n# nothing else could run while this line waited`,
  },
  {
    id: 'async',
    label: 'Async read',
    file: 'read-async.js',
    description:
      'The promise version yields the event loop while the disk works, so the server keeps answering other requests. This is what grades.js uses.',
    code: `import { readFile } from 'node:fs/promises';

const raw = await readFile('./data/students.json', 'utf8');
const students = JSON.parse(raw);

const average = students
  .map((student) => student.scores.reduce((a, b) => a + b, 0) / student.scores.length)
  .reduce((a, b) => a + b, 0) / students.length;

console.log(average.toFixed(1)); // 82.7`,
    output: `82.7`,
  },
  {
    id: 'modules',
    label: 'Modules',
    file: 'letters.js',
    description:
      'A module exports exactly what the rest of the program needs. Keep the mapping in one file and both grades.js and the tests import the same rule.',
    code: `/* letters.js */
export function letterFor(average) {
  if (average >= 90) return 'A';
  if (average >= 80) return 'B';
  if (average >= 70) return 'C';
  if (average >= 60) return 'D';
  return 'F';
}

/* grades.js */
import { letterFor } from './letters.js';
console.log(letterFor(91.7)); // A`,
    output: `A`,
  },
  {
    id: 'list',
    label: 'List files',
    file: 'list.js',
    description:
      'readdir gives names, stat gives sizes. Together they rebuild the directory listing an editor shows — without any dependency.',
    code: `import { readdir, stat } from 'node:fs/promises';

const files = await readdir('./data');

for (const file of files) {
  const info = await stat('./data/' + file);
  console.log(file.padEnd(16) + (info.size / 1024).toFixed(1) + ' KB');
}`,
    output: `grades.json      0.9 KB\nprojects.json    1.2 KB\nstudents.json    0.5 KB`,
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
   Exercise 1 — routes, with a request simulator
   ========================================================================== */

const ROUTE_OPTIONS = [
  { path: '/', label: 'GET  /' },
  { path: '/api/students', label: 'GET  /api/students' },
  { path: '/api/grades', label: 'GET  /api/grades' },
  { path: '/api/projects', label: 'GET  /api/projects' },
  { path: '/api/missing', label: 'GET  /api/missing' },
];

function RoutesDemo({ report }) {
  const [active, setActive] = useState('/api/students');

  const responses = useMemo(
    () => ({
      '/': {
        status: 200,
        body: {
          name: 'Week 14 API',
          student: 'Mahmudjon Okhunov',
          endpoints: ['/api/students', '/api/grades', '/api/projects'],
        },
      },
      '/api/students': {
        status: 200,
        body: INITIAL_STUDENTS,
      },
      '/api/grades': { status: 200, body: report },
      '/api/projects': { status: 200, body: PROJECTS },
      '/api/missing': {
        status: 404,
        body: { error: 'Not found', path: '/api/missing', method: 'GET' },
      },
    }),
    [report],
  );

  const answer = responses[active];

  return (
    <div className="split">
      <div>
        <div className="routes" role="group" aria-label="Choose a route to request">
          {ROUTE_OPTIONS.map((route) => (
            <button
              key={route.path}
              type="button"
              className="route-btn"
              aria-pressed={active === route.path}
              onClick={() => setActive(route.path)}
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
            <span className="status-meta">content-type: application/json; charset=utf-8</span>
          </div>
          <pre>
            <code>{JSON.stringify(answer.body, null, 2)}</code>
          </pre>
        </div>
        <p className="tagline" style={{ marginTop: '12px' }}>
          The 404 is JSON too, so <code>response.json()</code> never crashes on an unknown path.
        </p>
      </div>

      <div>
        <CodeCard file="server/server.js" code={SERVER_JS} />
      </div>
    </div>
  );
}

/* ==========================================================================
   Exercise 2 — grade calculator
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
        <CodeCard file="server/grades.js" code={GRADES_JS} />
      </div>
    </>
  );
}

/* ==========================================================================
   Exercise 3 — fs and modules, as tabs
   ========================================================================== */

function FsTabs() {
  const [active, setActive] = useState(FS_SNIPPETS[0].id);
  const activeIndex = FS_SNIPPETS.findIndex((snippet) => snippet.id === active);
  const snippet = FS_SNIPPETS[activeIndex];

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const next =
      event.key === 'ArrowRight'
        ? (activeIndex + 1) % FS_SNIPPETS.length
        : (activeIndex - 1 + FS_SNIPPETS.length) % FS_SNIPPETS.length;
    setActive(FS_SNIPPETS[next].id);
    document.getElementById(`tab-${FS_SNIPPETS[next].id}`)?.focus();
  };

  return (
    <>
      <div className="tabs" role="tablist" aria-label="File system exercises" onKeyDown={onKeyDown}>
        {FS_SNIPPETS.map((item) => (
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
        id={`panel-${snippet.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${snippet.id}`}
      >
        <p className="lead" style={{ margin: '16px 0', fontSize: '.9rem' }}>
          {snippet.description}
        </p>
        <div className="split">
          <CodeCard file={snippet.file} code={snippet.code} />
          <div className="terminal">
            <div className="term-head">
              <span className="term-dots" aria-hidden="true">
                <i /><i /><i />
              </span>
              <span>node {snippet.file}</span>
            </div>
            <pre>
              <code>{snippet.output}</code>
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
      await response.json();
      setState({ kind: 'live', message: '200 OK — the page is being served by the Node server.' });
    } catch (requestError) {
      if (requestError.name === 'AbortError') return;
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
        <span>{detail}</span>
      </p>

      <div className="projects-4">
        {PROJECTS.map((project) => (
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
      classAverage: 82.7,
    }),
    [],
  );

  const navItems = [
    { href: '#routes', label: 'Routes' },
    { href: '#grades', label: 'Grades' },
    { href: '#fs', label: 'fs & modules' },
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
                A server on Node&rsquo;s built-in <code>http</code> module with four routes and a
                JSON 404, a grade calculator that reads and writes files with{' '}
                <code>fs/promises</code>, and a React page that reads{' '}
                <code>GET /api/projects</code> — with bundled data when the server is offline.
              </p>
              <div className="btn-row">
                <a className="btn primary" href="#routes">Try the routes →</a>
                <a className="btn" href="#server">Server files</a>
              </div>
            </div>

            <aside className="hero-note">
              <strong>Server vs. page</strong>
              GitHub Pages cannot run Node.js, so this page is the report and the server that
              produced it ships in <code>week14/server/</code>. Start it with{' '}
              <code>node server.js</code> and the same JSON appears on{' '}
              <code>localhost:3000</code>.
            </aside>
          </div>

          <dl className="stats">
            <div className="stat accent">
              <dt>Routes</dt>
              <dd>4<small>plus a JSON 404 fallback</small></dd>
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

        <section className="section" id="routes" aria-labelledby="routes-title">
          <SectionHead
            id="routes-title"
            title="E1 · Four routes and a JSON 404"
            note="node server.js"
          />
          <p className="lead" style={{ marginBottom: '22px', fontSize: '.95rem' }}>
            Every path answers with JSON, including the failure. Pick a route to see the exact
            status line and body the server returns.
          </p>
          <RoutesDemo report={initialReport} />
        </section>

        <section className="section" id="grades" aria-labelledby="grades-title">
          <SectionHead
            id="grades-title"
            title="E2 · Grade calculator with fs"
            note="node grades.js"
          />
          <GradesDemo />
        </section>

        <section className="section" id="fs" aria-labelledby="fs-title">
          <SectionHead
            id="fs-title"
            title="E3 · fs and modules"
            note="4 snippets"
          />
          <FsTabs />
        </section>

        <section className="section" id="homework" aria-labelledby="homework-title">
          <SectionHead
            id="homework-title"
            title="Homework · React portfolio on GET /api/projects"
            note="graceful fallback"
          />
          <p className="lead" style={{ marginBottom: '18px', fontSize: '.95rem' }}>
            The client can ask the API for its project list. Press <strong>Send GET /api/projects</strong>{' '}
            to watch the request fail on GitHub Pages, where no Node process is running — the same
            component then keeps rendering the bundled JSON instead of an error screen.
          </p>
          <ProjectsFromApi />
        </section>

        <section className="section" id="server" aria-labelledby="server-title">
          <SectionHead id="server-title" title="The server, for real" note="week14/server/" />
          <div className="split">
            <div>
              <ul className="tree" aria-label="Server file tree">
                <li><a href="../server/server.js">server.js</a><span className="size">http server</span></li>
                <li><a href="../server/grades.js">grades.js</a><span className="size">fs · JSON</span></li>
                <li><span className="dir">data/</span><span className="size">3 JSON files</span></li>
                <li><a href="../server/data/students.json">students.json</a><span className="size">raw scores</span></li>
                <li><a href="../server/data/grades.json">grades.json</a><span className="size">computed</span></li>
                <li><a href="../server/data/projects.json">projects.json</a><span className="size">4 projects</span></li>
                <li><a href="../server/README.md">README.md</a><span className="size">how to run</span></li>
              </ul>
            </div>
            <div>
              <CodeCard
                file="terminal"
                language="bash"
                code={`cd all/week14/server\nnode server.js\n\ncurl http://localhost:3000/api/grades\n\n# PORT=8080 node server.js\n# $env:PORT=8080; node server.js   # PowerShell`}
              />
              <p className="tagline" style={{ marginTop: '12px' }}>
                No dependencies, no framework: only <code>node:http</code>, <code>node:fs</code>{' '}
                and <code>node:path</code>.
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
          <p>Week 14 · Part 2 — Node.js server, fs and JSON</p>
          <nav className="footer-nav" aria-label="Footer">
            <a href="../../index.html">Course index</a>
            <a href="../../week14container.html">Week 14 hub</a>
            <a href="../14.1/index.html">Part 1 · GitHub API →</a>
          </nav>
        </div>
      </footer>
    </div>
  );
}
