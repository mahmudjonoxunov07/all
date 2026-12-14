# Week 14 · Part 2 — Node.js

The real server code for the Node.js homework. It is plain Node.js: no framework,
no dependencies, so `npm install` is not needed here.

```
server/
├─ server.js          http server: 4 routes, CORS, JSON 404 fallback
├─ grades.js          reads students.json, writes grades.json
├─ data/
│  ├─ students.json   raw scores
│  ├─ grades.json     computed output (regenerate with node grades.js)
│  └─ projects.json   data the React page reads from GET /api/projects
└─ README.md
```

## Run it

```bash
cd all/week14/server
node server.js
# Week 14 API listening on http://localhost:3000
```

In a second terminal:

```bash
curl http://localhost:3000/
curl http://localhost:3000/api/students
curl http://localhost:3000/api/grades
curl http://localhost:3000/api/projects
curl http://localhost:3000/api/missing     # JSON 404
```

Set a different port with `PORT=8080 node server.js` (PowerShell:
`$env:PORT=8080; node server.js`).

## Grade calculator

```bash
node grades.js
```

It prints a table and rewrites `data/grades.json`:

| name | scores | average | letter |
| --- | --- | --- | --- |
| Mahmudjon Okhunov | 92 / 88 / 95 | 91.7 | A |
| Asadbek Nosirjonov | 85 / 91 / 79 | 85.0 | B |
| Sevinch Karimova | 98 / 94 / 97 | 96.3 | A |

Letters: A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60, F below 60.

## How the page uses it

The React page at `../dist/week14_2.html` tries `GET /api/projects` on mount.
On GitHub Pages there is no Node process, so the request fails and the page falls
back to the same JSON bundled into the build — the "source" badge on the page shows
which path was used. Start this server and the same code reads live data instead.
