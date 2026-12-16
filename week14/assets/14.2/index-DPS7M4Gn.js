import{r as c,j as e,c as N}from"../github-CnkQRMdQ.js";const x=[{id:202537229,name:"Mahmudjon Okhunov",scores:[92,88,95]},{id:202537228,name:"Asadbek Nosirjonov",scores:[85,91,79]},{id:202537216,name:"Diyorbek Khasanov",scores:[74,68,81]},{id:202537204,name:"Sevinch Karimova",scores:[98,94,97]},{id:202537241,name:"Javohir Tursunov",scores:[61,58,70]}],b=[{id:"all",name:"Web programming workbook",stack:"HTML · CSS · React",description:"Every lecture task from weeks 2–14, with week hubs and small React apps per topic.",url:"https://mahmudjonoxunov07.github.io/all/"},{id:"task11",name:"Student directory",stack:"JavaScript · DOM",description:"Searchable student cards built with plain JavaScript and a small data module.",url:"https://mahmudjonoxunov07.github.io/all/task11/"},{id:"week12",name:"Shopping cart and effects",stack:"React · useState · useEffect",description:"A storefront with quantities, plus fetch, stopwatch and weather demos.",url:"https://mahmudjonoxunov07.github.io/all/week12/dist/index.html"},{id:"week13",name:"Forms and router",stack:"React · Router",description:"Controlled forms with validation and a small course catalogue SPA.",url:"https://mahmudjonoxunov07.github.io/all/week13/dist/week13_2.html"}];function y(i){return i>=90?"A":i>=80?"B":i>=70?"C":i>=60?"D":"F"}function w(i){const l=i.map((n,r)=>({index:String(r),name:`'${n.name}'`,scores:`'${n.scores.join(" / ")}'`,average:n.average.toFixed(1),letter:`'${n.letter}'`})),t={index:"(index)",name:"name",scores:"scores",average:"average",letter:"letter"},o=["index","name","scores","average","letter"],d=o.map(n=>Math.max(t[n].length,...l.map(r=>r[n].length))),s=(n,r,p)=>n+d.map(f=>"─".repeat(f+2)).join(r)+p,a=n=>"│ "+o.map((r,p)=>n[r].padEnd(d[p])).join(" │ ")+" │";return[s("┌","┬","┐"),a(t),s("├","┼","┤"),...l.map(a),s("└","┴","┘")].join(`
`)}const k=`import 'dotenv/config'; // loads server/.env before process.env is read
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
}).listen(PORT, () => console.log('Week 14 lab listening on http://localhost:' + PORT));`,S=`# server/.env — copied from .env.example, never committed (.gitignore)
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
npm start`,T=`import { readFile, writeFile } from 'node:fs/promises';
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
console.log('Class average: ' + classAverage.toFixed(1) + ' — written to data/grades.json');`,E=`const BUNDLED_PROJECTS = [/* the same projects.json shipped in the bundle */];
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
}`,u=[{id:"ex1",label:"1 · Sync vs async",title:"Exercise 1 — What is the main difference between readFileSync and readFile?",answer:"readFileSync is synchronous: it blocks the whole Node.js process until every byte is read, so no other code runs meanwhile. readFile starts the read and returns immediately, handing control back to the event loop so a server can keep answering other requests. Use async reads in servers; a sync read is only acceptable in a short CLI or startup script.",file:"read-async.js",code:`import { readFile, readFileSync } from 'node:fs';

// Blocking: nothing else runs until the file is fully on disk.
const raw = readFileSync('./data/students.json', 'utf8');
console.log('sync read:', JSON.parse(raw).length, 'students');

// Non-blocking: the order of these lines proves the loop kept going.
console.log('1 before readFile');
readFile('./data/students.json', 'utf8', (error, data) => {
  if (error) throw error;
  console.log('3 readFile finished:', JSON.parse(data).length, 'students');
});
console.log('2 after readFile — other code ran first');`,output:`sync read: 5 students
1 before readFile
2 after readFile — other code ran first
3 readFile finished: 5 students`},{id:"ex2",label:"2 · exports",title:"Exercise 2 — What is the difference between module.exports and exports in CommonJS?",answer:"exports is only a shortcut reference to module.exports. Adding properties through exports works, but assigning a new value to exports breaks that reference and exports nothing. When a module exports a single value — one function or object — assign module.exports = ... directly.",file:"app.js",code:`/* student.js — several named properties: exports.x works */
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

/* Broken: exports = function () {} stays local and exports nothing. */`,output:`Mahmudjon 2
Hello, Mahmudjon!

# exports.add = ...        ✓ adds a property to module.exports
# exports = singleFn       ✗ breaks the reference — use module.exports = singleFn`},{id:"ex3",label:"3 · List files",title:"Exercise 3 — Write a Node.js script that reads all files in the current directory and prints their names and sizes.",answer:"readdir gives the names in a folder and stat gives the details of one entry. Await them inside an async function (or with top-level await in an ES module), join paths with path.join and skip folders with stat.isFile().",file:"list-files.js",code:`import { readdir, stat } from 'node:fs/promises';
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

listFiles('./data');`,output:`grades.json          967 bytes
projects.json       1071 bytes
students.json        382 bytes`},{id:"ex4",label:"4 · .gitignore",title:"Exercise 4 — Why should node_modules be added to .gitignore?",answer:"node_modules can contain hundreds of thousands of files and hundreds of megabytes, and it is completely reproducible: npm install rebuilds it from package.json and package-lock.json. Committing it bloats the repository, slows clones and may store platform-specific binaries. Commit package.json, package-lock.json and .env.example; ignore node_modules and the real .env.",file:".gitignore",code:`# server/.gitignore — never commit installed packages or secrets
node_modules/
.env

# What you DO commit instead:
# package.json        "dependencies": { "dotenv": "^16.4.5" }
# package-lock.json   exact versions for reproducible installs
# .env.example        placeholder values for teammates (PORT=3000)

# Recreate node_modules anywhere with:
# npm install`,output:`$ npm install
added 1 package in 1s

$ git status --short
# clean — node_modules/ and .env are ignored
# package.json, package-lock.json and .env.example are tracked`}];function g({file:i,code:l,language:t="js"}){const[o,d]=c.useState(!1),s=c.useRef(null);c.useEffect(()=>()=>clearTimeout(s.current),[]);const a=async()=>{try{await navigator.clipboard.writeText(l),d(!0),clearTimeout(s.current),s.current=setTimeout(()=>d(!1),1600)}catch{d(!1)}};return e.jsxs("div",{className:"code",children:[e.jsxs("div",{className:"code-head",children:[e.jsxs("span",{className:"code-file",children:[i," ",e.jsxs("span",{style:{color:"var(--dim)"},children:["· ",t]})]}),e.jsx("button",{type:"button",className:"copy",onClick:a,children:o?"Copied":"Copy"})]}),e.jsx("pre",{children:e.jsx("code",{children:l})})]})}function j({id:i,title:l,note:t}){return e.jsxs("div",{className:"section-head",children:[e.jsx("h2",{id:i,children:l}),e.jsx("p",{children:t})]})}const P=[{path:"/",label:"GET  /"},{path:"/time",label:"GET  /time"},{path:"/data",label:"GET  /data"},{path:"/api/grades",label:"GET  /api/grades"},{path:"/api/projects",label:"GET  /api/projects"},{path:"/api/missing",label:"GET  /api/missing"}];function C({report:i}){const[l,t]=c.useState("/time"),[o,d]=c.useState(()=>new Date().toISOString()),s=r=>{t(r),r==="/time"&&d(new Date().toISOString())},n=c.useMemo(()=>({"/":{status:200,type:"text/plain; charset=utf-8",text:!0,body:"Welcome to Mahmudjon's Node.js server"},"/time":{status:200,type:"application/json; charset=utf-8",body:{time:o}},"/data":{status:200,type:"application/json; charset=utf-8",body:x},"/api/students":{status:200,type:"application/json; charset=utf-8",body:x},"/api/grades":{status:200,type:"application/json; charset=utf-8",body:i},"/api/projects":{status:200,type:"application/json; charset=utf-8",body:b},"/api/missing":{status:404,type:"application/json; charset=utf-8",body:{error:"Not found",path:"/api/missing",method:"GET"}}}),[i,o])[l];return e.jsx(e.Fragment,{children:e.jsxs("div",{className:"split",children:[e.jsxs("div",{children:[e.jsx("div",{className:"routes",role:"group","aria-label":"Choose a route to request",children:P.map(r=>e.jsx("button",{type:"button",className:"route-btn","aria-pressed":l===r.path,onClick:()=>s(r.path),children:r.label},r.path))}),e.jsxs("div",{className:"terminal",children:[e.jsxs("div",{className:"term-head",children:[e.jsxs("span",{className:"term-dots","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]}),e.jsx("span",{children:"bash · localhost:3000"})]}),e.jsxs("p",{className:"prompt",children:[e.jsx("b",{children:"$"})," curl -i http://localhost:3000",l]}),e.jsxs("div",{className:"status-line",children:[e.jsxs("span",{className:n.status===200?"status-ok":"status-err",children:["HTTP/1.1 ",n.status," ",n.status===200?"OK":"Not Found"]}),e.jsxs("span",{className:"status-meta",children:["content-type: ",n.type]})]}),e.jsx("pre",{children:e.jsx("code",{children:n.text?n.body:JSON.stringify(n.body,null,2)})})]}),e.jsxs("p",{className:"tagline",style:{marginTop:"12px"},children:[e.jsx("code",{children:"GET /"})," is plain text, everything else is JSON — including the 404, so a client never crashes on an unknown path. The port comes from ",e.jsx("code",{children:".env"})," through"," ",e.jsx("code",{children:"dotenv"}),"."]})]}),e.jsxs("div",{children:[e.jsx(g,{file:"server/server.js",code:k}),e.jsx("div",{style:{marginTop:"14px"},children:e.jsx(g,{file:".env + package.json",code:S,language:"bash"})})]})]})})}function F(){const[i,l]=c.useState(x),t=c.useMemo(()=>i.map(a=>{const n=a.scores.reduce((r,p)=>r+p,0)/a.scores.length;return{...a,average:Number(n.toFixed(1)),letter:y(n)}}),[i]),o=c.useMemo(()=>{const a=t.reduce((n,r)=>n+r.average,0);return Number((a/t.length).toFixed(1))},[t]),d=c.useMemo(()=>({generatedAt:"2026-12-14T09:00:00.000Z",students:t,classAverage:o}),[t,o]),s=(a,n,r)=>{const p=Math.max(0,Math.min(100,Number(r)||0));l(f=>f.map(h=>h.id===a?{...h,scores:h.scores.map((m,v)=>v===n?p:m)}:h))};return e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"table-wrap",children:[e.jsxs("table",{className:"grades",children:[e.jsx("caption",{children:"Editable copy of students.json — change a score and the report recalculates with the same rule as grades.js (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60)."}),e.jsx("thead",{children:e.jsxs("tr",{children:[e.jsx("th",{scope:"col",children:"Student"}),e.jsx("th",{scope:"col",children:"ID"}),e.jsx("th",{scope:"col",children:"Test 1"}),e.jsx("th",{scope:"col",children:"Test 2"}),e.jsx("th",{scope:"col",children:"Exam"}),e.jsx("th",{scope:"col",children:"Average"}),e.jsx("th",{scope:"col",children:"Letter"})]})}),e.jsx("tbody",{children:t.map(a=>e.jsxs("tr",{children:[e.jsx("td",{className:"who",children:a.name}),e.jsx("td",{className:"id",children:a.id}),a.scores.map((n,r)=>e.jsx("td",{children:e.jsx("input",{className:"score-input",type:"number",min:"0",max:"100",value:n,"aria-label":`${a.name}, score ${r+1}`,onChange:p=>s(a.id,r,p.target.value)})},r)),e.jsx("td",{className:"average",children:a.average.toFixed(1)}),e.jsx("td",{children:e.jsx("span",{className:`letter ${a.letter.toLowerCase()}`,children:a.letter})})]},a.id))})]}),e.jsxs("div",{className:"table-foot",children:[e.jsxs("span",{children:["Class average ",e.jsx("strong",{children:o.toFixed(1)})," · ",t.length," students"]}),e.jsx("button",{type:"button",className:"copy",onClick:()=>l(x),children:"Reset scores"})]})]}),e.jsxs("div",{className:"split",style:{marginTop:"18px"},children:[e.jsxs("div",{children:[e.jsxs("div",{className:"terminal",style:{marginBottom:"14px"},children:[e.jsxs("div",{className:"term-head",children:[e.jsxs("span",{className:"term-dots","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]}),e.jsx("span",{children:"node grades.js · console output"})]}),e.jsx("pre",{children:e.jsxs("code",{children:[w(t),`

`,`Class average: ${o.toFixed(1)} — written to data/grades.json`]})})]}),e.jsxs("div",{className:"section-head",style:{marginBottom:"10px"},children:[e.jsx("h3",{style:{font:"700 .72rem var(--mono)",letterSpacing:".12em",textTransform:"uppercase",color:"var(--dim)"},children:"data/grades.json — written by the script"}),e.jsx("p",{style:{font:"500 .66rem var(--mono)"},children:"live preview"})]}),e.jsx("pre",{className:"json-preview",children:e.jsx("code",{children:JSON.stringify(d,null,2)})})]}),e.jsx("div",{children:e.jsx(g,{file:"server/grades.js",code:T})})]})]})}function A(){const[i,l]=c.useState(u[0].id),t=u.findIndex(s=>s.id===i),o=u[t],d=s=>{if(s.key!=="ArrowRight"&&s.key!=="ArrowLeft")return;s.preventDefault();const a=s.key==="ArrowRight"?(t+1)%u.length:(t-1+u.length)%u.length;l(u[a].id),document.getElementById(`tab-${u[a].id}`)?.focus()};return e.jsxs(e.Fragment,{children:[e.jsx("div",{className:"tabs",role:"tablist","aria-label":"Practice exercises 1 to 4",onKeyDown:d,children:u.map(s=>e.jsx("button",{id:`tab-${s.id}`,type:"button",role:"tab",className:"tab","aria-selected":i===s.id,"aria-controls":`panel-${s.id}`,tabIndex:i===s.id?0:-1,onClick:()=>l(s.id),children:s.label},s.id))}),e.jsxs("div",{className:"tab-panel",id:`panel-${o.id}`,role:"tabpanel","aria-labelledby":`tab-${o.id}`,children:[e.jsxs("div",{className:"practice-head",children:[e.jsx("h3",{children:o.title}),e.jsx("p",{className:"lead",children:o.answer})]}),e.jsxs("div",{className:"split",children:[e.jsx(g,{file:o.file,code:o.code}),e.jsxs("div",{className:"terminal",children:[e.jsxs("div",{className:"term-head",children:[e.jsxs("span",{className:"term-dots","aria-hidden":"true",children:[e.jsx("i",{}),e.jsx("i",{}),e.jsx("i",{})]}),e.jsxs("span",{children:["node ",o.file]})]}),e.jsx("pre",{children:e.jsx("code",{children:o.output})})]})]})]})]})}function O(){const[i,l]=c.useState(!1),[t,o]=c.useState(b),[d,s]=c.useState({kind:"idle",message:"No request sent yet — the grid below is the bundled copy of projects.json."}),a=c.useRef(null);c.useEffect(()=>()=>a.current?.abort(),[]);const n=async()=>{a.current?.abort();const h=new AbortController;a.current=h,s({kind:"loading",message:"GET /api/projects …"});try{const m=await fetch("./api/projects",{signal:h.signal});if(!m.ok)throw new Error(`${m.status} ${m.statusText}`);const v=await m.json();if(!Array.isArray(v))throw new Error("Unexpected payload");o(v),s({kind:"live",message:"200 OK — the page is being served by the Node server."})}catch(m){if(m.name==="AbortError")return;o(b),s({kind:"fallback",message:`Request failed (${m.message}). The bundled copy stays on screen — that is the fallback.`})}},r=i?"live":d.kind,p=r==="live"?"source: live API":r==="fallback"?"source: bundled fallback":r==="loading"?"requesting…":"bundled · no request yet",f=i?"200 OK — simulated answer, exactly what server.js returns.":d.message;return e.jsxs("div",{children:[e.jsxs("div",{className:"switch-row",children:[e.jsxs("label",{className:"switch",htmlFor:"simulate-server",children:[e.jsx("input",{id:"simulate-server",type:"checkbox",checked:i,onChange:h=>l(h.target.checked)}),e.jsx("span",{className:"switch-track","aria-hidden":"true"}),e.jsx("span",{className:"switch-label",children:"Pretend the Node server answered"})]}),e.jsx("span",{className:`source-badge ${r==="live"?"live":r==="fallback"?"fallback":""}`,children:p})]}),e.jsxs("p",{className:"tagline",style:{padding:"10px 0",display:"flex",flexWrap:"wrap",gap:"12px",alignItems:"center"},children:[e.jsx("button",{type:"button",className:"btn",onClick:n,disabled:i,children:"Send GET /api/projects"}),e.jsx("span",{role:"status",children:f})]}),e.jsx("div",{className:"projects-4",children:t.map(h=>e.jsxs("article",{className:"project-mini",children:[e.jsx("span",{className:"stack",children:h.stack}),e.jsx("h3",{children:h.name}),e.jsx("p",{children:h.description}),e.jsx("a",{href:h.url,target:"_blank",rel:"noopener noreferrer",children:"Open project ↗"})]},h.id))}),e.jsx("div",{style:{marginTop:"18px"},children:e.jsx(g,{file:"client/projects.jsx",code:E})})]})}function R(){c.useEffect(()=>{document.title="Week 14_2 — Node.js | Mahmudjon Okhunov"},[]);const i=c.useMemo(()=>({generatedAt:"2026-12-14T09:00:00.000Z",students:x.map(t=>{const o=t.scores.reduce((d,s)=>d+s,0)/t.scores.length;return{...t,average:Number(o.toFixed(1)),letter:y(o)}}),classAverage:82.1}),[]),l=[{href:"#rubric",label:"Checklist"},{href:"#routes",label:"Lab server"},{href:"#grades",label:"Grade CLI"},{href:"#fs",label:"Practice 1–4"},{href:"#homework",label:"Homework"},{href:"#server",label:"Server files"}];return e.jsxs("div",{className:"app",children:[e.jsx("a",{className:"skip-link",href:"#main",children:"Skip to content"}),e.jsx("header",{className:"topbar",children:e.jsxs("div",{className:"topbar-inner",children:[e.jsxs("a",{className:"brand",href:"../../index.html",children:[e.jsx("span",{className:"brand-mark","aria-hidden":"true",children:"[14]"}),e.jsxs("span",{className:"brand-text",children:[e.jsx("strong",{children:"Mahmudjon Okhunov"}),e.jsx("small",{children:"Node.js · week 14"})]})]}),e.jsx("nav",{className:"nav","aria-label":"Page navigation",children:l.map(t=>e.jsx("a",{href:t.href,children:t.label},t.href))}),e.jsx("div",{className:"top-actions",children:e.jsxs("span",{className:"pill warn",children:[e.jsx("span",{className:"dot","aria-hidden":"true"}),"Node.js · static demo"]})})]})}),e.jsxs("main",{className:"shell",id:"main",children:[e.jsxs("nav",{className:"crumbs","aria-label":"Breadcrumb",children:[e.jsx("a",{href:"../../index.html",children:"Web programming"}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx("a",{href:"../../week14container.html",children:"Week 14"}),e.jsx("span",{"aria-hidden":"true",children:"/"}),e.jsx("span",{"aria-current":"page",children:"Part 2 · Node.js"})]}),e.jsxs("section",{className:"hero",children:[e.jsxs("div",{className:"hero-grid",children:[e.jsxs("div",{children:[e.jsx("p",{className:"kicker",children:"Homework · Node.js"}),e.jsxs("h1",{className:"display",children:["JavaScript on the ",e.jsx("em",{children:"other side"})," of fetch()."]}),e.jsxs("p",{className:"lead",children:["A Node.js lab on the built-in ",e.jsx("code",{children:"http"})," module — ",e.jsx("code",{children:"GET /"})," welcome,"," ",e.jsx("code",{children:"/time"}),", the bonus ",e.jsx("code",{children:"/data"})," read with ",e.jsx("code",{children:"fs"}),", JSON routes and a JSON 404, with the port coming from ",e.jsx("code",{children:".env"})," through"," ",e.jsx("code",{children:"dotenv"}),". Plus the grade-calculator CLI, four practice exercises and a React client for ",e.jsx("code",{children:"GET /api/projects"}),"."]}),e.jsxs("div",{className:"btn-row",children:[e.jsx("a",{className:"btn primary",href:"#rubric",children:"This week’s checklist →"}),e.jsx("a",{className:"btn",href:"#server",children:"Server files"})]})]}),e.jsxs("aside",{className:"hero-note",children:[e.jsx("strong",{children:"Server vs. page"}),"GitHub Pages cannot run Node.js, so this page is the report and the runnable server ships in ",e.jsx("code",{children:"week14/server/"}),". Run ",e.jsx("code",{children:"npm install"}),", copy"," ",e.jsx("code",{children:".env.example"})," to ",e.jsx("code",{children:".env"})," and ",e.jsx("code",{children:"npm start"})," — the same JSON appears on ",e.jsx("code",{children:"localhost:3000"}),"."]})]}),e.jsxs("dl",{className:"stats",children:[e.jsxs("div",{className:"stat accent",children:[e.jsx("dt",{children:"Routes"}),e.jsxs("dd",{children:["6",e.jsx("small",{children:"welcome · time · data · API · 404"})]})]}),e.jsxs("div",{className:"stat",children:[e.jsx("dt",{children:"Data files"}),e.jsxs("dd",{children:["3",e.jsx("small",{children:"students · grades · projects"})]})]}),e.jsxs("div",{className:"stat",children:[e.jsx("dt",{children:"Students graded"}),e.jsxs("dd",{children:[x.length,e.jsx("small",{children:"three scores each, A–F"})]})]}),e.jsxs("div",{className:"stat",children:[e.jsx("dt",{children:"Client"}),e.jsxs("dd",{style:{fontSize:"1.1rem"},children:["React",e.jsx("small",{children:"reads the API, falls back gracefully"})]})]})]})]}),e.jsxs("section",{className:"section",id:"rubric","aria-labelledby":"rubric-title",children:[e.jsx(j,{id:"rubric-title",title:"Friday’s deliverables",note:"grading slide · 4 × 25%"}),e.jsxs("div",{className:"rubric-grid",children:[e.jsxs("a",{className:"rubric-card",href:"#grades",children:[e.jsx("span",{className:"rubric-weight",children:"25%"}),e.jsx("strong",{children:"Practice Challenge"}),e.jsxs("span",{children:["Student grade calculator CLI: reads ",e.jsx("code",{children:"students.json"}),", averages three scores, assigns A–F, writes ",e.jsx("code",{children:"grades.json"})," and prints a console table."]})]}),e.jsxs("a",{className:"rubric-card",href:"#fs",children:[e.jsx("span",{className:"rubric-weight",children:"25%"}),e.jsx("strong",{children:"Practice Exercises 1–4"}),e.jsxs("span",{children:["Sync vs async reads, ",e.jsx("code",{children:"module.exports"})," vs ",e.jsx("code",{children:"exports"}),", listing files with sizes, and why ",e.jsx("code",{children:"node_modules"})," stays out of git."]})]}),e.jsxs("a",{className:"rubric-card",href:"#routes",children:[e.jsx("span",{className:"rubric-weight",children:"25%"}),e.jsx("strong",{children:"Node.js Server"}),e.jsxs("span",{children:["Lab server on ",e.jsx("code",{children:"http"}),": ",e.jsx("code",{children:"/"})," Welcome, ",e.jsx("code",{children:"/time"})," current time, 404 for others, bonus ",e.jsx("code",{children:"/data"}),", ",e.jsx("code",{children:"npm start"}),", dotenv"," ",e.jsx("code",{children:"PORT"}),"."]})]}),e.jsxs("a",{className:"rubric-card",href:"../../portfolio.html#node-work",children:[e.jsx("span",{className:"rubric-weight",children:"25%"}),e.jsx("strong",{children:"Personal page update"}),e.jsx("span",{children:"A “Node.js on the server” section on my personal page with the lab routes, the grade CLI and links to the real code."})]})]})]}),e.jsxs("section",{className:"section",id:"routes","aria-labelledby":"routes-title",children:[e.jsx(j,{id:"routes-title",title:"Lab · Node.js server on the http module",note:"npm start · PORT from .env"}),e.jsxs("p",{className:"lead",style:{marginBottom:"22px",fontSize:".95rem"},children:["Target from the lab slide: ",e.jsx("code",{children:"GET /"})," returns Welcome, ",e.jsx("code",{children:"GET /time"})," ","returns the current time, and anything else gets a 404 instead of crashing — plus the bonus ",e.jsx("code",{children:"GET /data"})," built from ",e.jsx("code",{children:"fs"}),". Pick a route to see the exact status line, content type and body the server returns."]}),e.jsx(C,{report:i})]}),e.jsxs("section",{className:"section",id:"grades","aria-labelledby":"grades-title",children:[e.jsx(j,{id:"grades-title",title:"Practice challenge · Student grade calculator CLI",note:"npm run grades"}),e.jsxs("p",{className:"lead",style:{marginBottom:"18px",fontSize:".95rem"},children:[e.jsx("code",{children:"grades.js"})," reads ",e.jsx("code",{children:"data/students.json"}),", averages each student’s three scores, assigns a letter grade (A ≥ 90, B ≥ 80, C ≥ 70, D ≥ 60, F below 60), writes"," ",e.jsx("code",{children:"data/grades.json"})," and prints a formatted table. Edit a score below and the console output recalculates with the same rule."]}),e.jsx(F,{})]}),e.jsxs("section",{className:"section",id:"fs","aria-labelledby":"fs-title",children:[e.jsx(j,{id:"fs-title",title:"Practice exercises 1–4",note:"question · answer · code"}),e.jsx("p",{className:"lead",style:{marginBottom:"18px",fontSize:".95rem"},children:"The four study-guide exercises with a full answer, a runnable snippet and its terminal output. Use the arrow keys to move between tabs."}),e.jsx(A,{})]}),e.jsxs("section",{className:"section",id:"homework","aria-labelledby":"homework-title",children:[e.jsx(j,{id:"homework-title",title:"Homework · React client on GET /api/projects",note:"loading · fallback"}),e.jsxs("p",{className:"lead",style:{marginBottom:"18px",fontSize:".95rem"},children:["The client asks the API for its project list. Press ",e.jsx("strong",{children:"Send GET /api/projects"})," ","to watch the request fail on GitHub Pages, where no Node process is running — the same component keeps rendering the bundled JSON instead of an error screen."]}),e.jsx(O,{})]}),e.jsxs("section",{className:"section",id:"server","aria-labelledby":"server-title",children:[e.jsx(j,{id:"server-title",title:"The server, for real",note:"week14/server/"}),e.jsxs("div",{className:"split",children:[e.jsx("div",{children:e.jsxs("ul",{className:"tree","aria-label":"Server file tree",children:[e.jsxs("li",{children:[e.jsx("a",{href:"../server/server.js",children:"server.js"}),e.jsx("span",{className:"size",children:"http · /time · 404"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/grades.js",children:"grades.js"}),e.jsx("span",{className:"size",children:"fs · JSON · console.table"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/package.json",children:"package.json"}),e.jsx("span",{className:"size",children:"start · grades · dotenv"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/.env.example",children:".env.example"}),e.jsx("span",{className:"size",children:"PORT=3000"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/.gitignore",children:".gitignore"}),e.jsx("span",{className:"size",children:"node_modules · .env"})]}),e.jsxs("li",{children:[e.jsx("span",{className:"dir",children:"data/"}),e.jsx("span",{className:"size",children:"3 JSON files"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/data/students.json",children:"students.json"}),e.jsx("span",{className:"size",children:"5 students"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/data/grades.json",children:"grades.json"}),e.jsx("span",{className:"size",children:"computed"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/data/projects.json",children:"projects.json"}),e.jsx("span",{className:"size",children:"4 projects"})]}),e.jsxs("li",{children:[e.jsx("a",{href:"../server/README.md",children:"README.md"}),e.jsx("span",{className:"size",children:"how to run"})]})]})}),e.jsxs("div",{children:[e.jsx(g,{file:"terminal",language:"bash",code:`cd all/week14/server
npm install
cp .env.example .env      # PowerShell: Copy-Item .env.example .env
npm start

curl http://localhost:3000/
curl http://localhost:3000/time
curl http://localhost:3000/data
curl -i http://localhost:3000/nope

npm run grades            # grade calculator CLI`}),e.jsxs("p",{className:"tagline",style:{marginTop:"12px"},children:["Only ",e.jsx("code",{children:"dotenv"})," is installed from npm; the rest is Node’s built-in"," ",e.jsx("code",{children:"node:http"}),", ",e.jsx("code",{children:"node:fs"})," and ",e.jsx("code",{children:"node:path"}),". The real"," ",e.jsx("code",{children:".env"})," is git-ignored and ",e.jsx("code",{children:".env.example"})," documents it."]})]})]})]}),e.jsxs("nav",{className:"pager","aria-label":"Week 14 parts",children:[e.jsxs("a",{href:"../14.1/index.html",children:[e.jsx("span",{children:"Previous"}),"← Part 1 · GitHub API"]}),e.jsxs("a",{href:"../../week14container.html",children:[e.jsx("span",{children:"Week 14"}),"All parts →"]})]})]}),e.jsx("footer",{className:"footer",children:e.jsxs("div",{className:"footer-inner",children:[e.jsx("p",{children:"Week 14 · Part 2 — Node.js lab, file system CLI and JSON API"}),e.jsxs("nav",{className:"footer-nav","aria-label":"Footer",children:[e.jsx("a",{href:"../../index.html",children:"Course index"}),e.jsx("a",{href:"../../week14container.html",children:"Week 14 hub"}),e.jsx("a",{href:"../../portfolio.html#node-work",children:"Personal page"}),e.jsx("a",{href:"../14.1/index.html",children:"Part 1 · GitHub API →"})]})]})})]})}N.createRoot(document.getElementById("root")).render(e.jsx(c.StrictMode,{children:e.jsx(R,{})}));
