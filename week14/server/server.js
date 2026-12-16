/* ==========================================================================
   Week 14 · Part 2 — the Node.js lab server
   Built on the built-in http module, with the port read from .env via dotenv.

   Setup:  npm install        (installs dotenv from package.json)
   Run:    npm start          (node server.js, PORT from .env, 3000 default)
   Try:    GET /              -> 200 text "Welcome …"
           GET /time          -> 200 { "time": "2026-…" }
           GET /data          -> 200 students.json (bonus: JSON via fs)
           GET /api/projects  -> 200 projects.json (read by the React client)
           GET /nope          -> 404 JSON, never a crash
   ========================================================================== */

import 'dotenv/config'; // must load before anything reads process.env
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const JSON_TYPE = 'application/json; charset=utf-8';
const TEXT_TYPE = 'text/plain; charset=utf-8';

/* JSON files are read on every request on purpose: editing data/students.json
   and refreshing the browser shows the change without restarting the server. */
async function readJson(file) {
  const raw = await readFile(join(here, 'data', file), 'utf8');
  return JSON.parse(raw);
}

const routes = {
  '/': {
    type: TEXT_TYPE,
    body: () => "Welcome to Mahmudjon's Node.js server",
  },
  '/time': {
    type: JSON_TYPE,
    body: () => ({ time: new Date().toISOString() }),
  },
  '/data': {
    type: JSON_TYPE,
    body: () => readJson('students.json'),
  },
  '/api/students': {
    type: JSON_TYPE,
    body: () => readJson('students.json'),
  },
  '/api/grades': {
    type: JSON_TYPE,
    body: () => readJson('grades.json'),
  },
  '/api/projects': {
    type: JSON_TYPE,
    body: () => readJson('projects.json'),
  },
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  const path = url.pathname.replace(/\/+$/, '') || '/';

  /* The React page may be opened from another origin (vite dev server or
     GitHub Pages), so every answer is readable across origins. */
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (request.method === 'OPTIONS') {
    response.writeHead(204);
    response.end();
    return;
  }

  const route = request.method === 'GET' ? routes[path] : undefined;

  if (!route) {
    /* A JSON 404, not an HTML error page: the client always gets JSON back.
       writeHead is called once per branch so headers are never sent twice. */
    response.writeHead(404, { 'Content-Type': JSON_TYPE });
    response.end(
      JSON.stringify({ error: 'Not found', path, method: request.method }, null, 2),
    );
    console.log(`${request.method} ${path} → 404`);
    return;
  }

  try {
    const body = await route.body();
    response.writeHead(200, { 'Content-Type': route.type });
    response.end(typeof body === 'string' ? body : JSON.stringify(body, null, 2));
    console.log(`${request.method} ${path} → 200`);
  } catch (error) {
    response.writeHead(500, { 'Content-Type': JSON_TYPE });
    response.end(
      JSON.stringify({ error: 'Could not read the data file', detail: error.message }, null, 2),
    );
    console.log(`${request.method} ${path} → 500`);
  }
});

server.listen(PORT, () => {
  console.log(`Week 14 lab listening on http://localhost:${PORT}`);
  console.log('  GET /              Welcome (text)');
  console.log('  GET /time          current server time (JSON)');
  console.log('  GET /data          students.json read with fs (JSON)');
  console.log('  GET /api/students  raw scores');
  console.log('  GET /api/grades    computed averages and letters');
  console.log('  GET /api/projects  portfolio entries for the React client');
});
