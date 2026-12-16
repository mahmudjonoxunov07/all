# Week 14 · Part 2 — Node.js lab

The runnable server and grade calculator for Friday's Node.js lecture. Only one
npm dependency: `dotenv`, so `PORT` is read from `.env` the way the lab asks.

```
server/
├─ server.js          http server: /, /time, /data, 3 JSON API routes, JSON 404
├─ grades.js          reads students.json, averages scores, writes grades.json
├─ package.json       "start": node server.js · "grades": node grades.js · dotenv
├─ .env.example       copy to .env (PORT=3000) — the real .env is git-ignored
├─ .gitignore         node_modules/ and .env
├─ data/
│  ├─ students.json   raw scores for 5 students
│  ├─ grades.json     computed output (regenerate with npm run grades)
│  └─ projects.json   data the React page reads from GET /api/projects
└─ README.md
```

## Setup and run

```bash
cd all/week14/server
npm install                 # installs dotenv from package.json
cp .env.example .env        # Windows PowerShell: Copy-Item .env.example .env
npm start                   # node server.js
# Week 14 lab listening on http://localhost:3000
```

`server.js` loads `import 'dotenv/config'` at the very top, before `process.env.PORT`
is read. Change the port by editing `.env` (`PORT=8080`) — no code change needed.
In PowerShell, `$env:PORT=8080; node server.js` also overrides it for one run.

## Routes

| Method | Path | Answer |
| --- | --- | --- |
| GET | `/` | `200` text/plain — Welcome to Mahmudjon's Node.js server |
| GET | `/time` | `200` JSON — `{ "time": "2026-…T…Z" }` current server time |
| GET | `/data` | `200` JSON — `data/students.json` read with `fs/promises` (bonus) |
| GET | `/api/students` | `200` JSON — raw scores |
| GET | `/api/grades` | `200` JSON — averages, letters and class average |
| GET | `/api/projects` | `200` JSON — portfolio entries for the React client |
| any | anything else | `404` JSON — `{ "error": "Not found", "path": "/nope" }` |

```bash
curl http://localhost:3000/
curl http://localhost:3000/time
curl http://localhost:3000/data
curl http://localhost:3000/api/projects
curl -i http://localhost:3000/nope     # 404, server keeps running
```

Status headers are written once per branch (`writeHead` + `end`), so an unknown
path gets a clean 404 instead of `ERR_HTTP_HEADERS_SENT`.

## Practice challenge — grade calculator CLI

```bash
npm run grades            # node grades.js
```

It reads `data/students.json`, averages each student's three scores, assigns
A (90+), B (80+), C (70+), D (60+), F (below 60), prints a `console.table`
and rewrites `data/grades.json` with the timestamp and class average.

## How the page uses it

The React report at `../14.2/index.html` shows the same routes and calculation
in the browser. Its homework section sends `GET /api/projects`: on GitHub Pages
there is no Node process, so the request fails and the page keeps the bundled
copy of `projects.json` instead of showing an error.
