/* ==========================================================================
   Week 14 · Part 2 — a Node.js server on the built-in `http` module
   Run:   node server.js            (PORT comes from the environment, 3000 default)
   Try:   curl http://localhost:3000/api/students
   ========================================================================== */

import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

/* JSON files are read on every request on purpose: editing data/students.json
   and refreshing the browser shows the change without restarting the server. */
async function readJson(file) {
  const raw = await readFile(join(here, 'data', file), 'utf8');
  return JSON.parse(raw);
}

const routes = {
  '/': () => ({
    name: 'Week 14 API',
    student: 'Mahmudjon Okhunov',
    endpoints: ['/api/students', '/api/grades', '/api/projects'],
  }),
  '/api/students': () => readJson('students.json'),
  '/api/grades': () => readJson('grades.json'),
  '/api/projects': () => readJson('projects.json'),
};

const server = createServer(async (request, response) => {
  const url = new URL(request.url, `http://${request.headers.host || 'localhost'}`);
  const path = url.pathname.replace(/\/+$/, '') || '/';

  /* The React page may be opened from another origin (vite dev server or
     GitHub Pages), so every answer is readable across origins. */
  response.setHeader('Access-Control-Allow-Origin', '*');
  response.setHeader('Content-Type', 'application/json; charset=utf-8');

  if (request.method === 'OPTIONS') {
    response.writeHead(204);
    response.end();
    return;
  }

  const handler = request.method === 'GET' ? routes[path] : undefined;

  if (!handler) {
    /* A JSON 404, not an HTML error page: the client always gets JSON back. */
    response.writeHead(404);
    response.end(
      JSON.stringify({ error: 'Not found', path, method: request.method }, null, 2),
    );
    console.log(`${request.method} ${path} → 404`);
    return;
  }

  try {
    const body = await handler();
    response.writeHead(200);
    response.end(JSON.stringify(body, null, 2));
    console.log(`${request.method} ${path} → 200`);
  } catch (error) {
    response.writeHead(500);
    response.end(
      JSON.stringify({ error: 'Could not read the data file', detail: error.message }, null, 2),
    );
    console.log(`${request.method} ${path} → 500`);
  }
});

server.listen(PORT, () => {
  console.log(`Week 14 API listening on http://localhost:${PORT}`);
  console.log('  GET /              routes list');
  console.log('  GET /api/students  raw scores');
  console.log('  GET /api/grades    computed averages and letters');
  console.log('  GET /api/projects  portfolio entries');
});
