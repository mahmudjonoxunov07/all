import { useEffect, useRef, useState } from 'react';
import { useDocumentTitle } from '../lib/github.js';

/* ==========================================================================
   Practice Exercises 1–4 — API Integration with React (Study Guide)
   ========================================================================== */

const EXERCISES = [
  {
    id: 'ex1',
    number: '01',
    title: "Why can't you mark the useEffect callback itself as async?",
    answer: [
      'An async function always returns a Promise. React expects an effect callback to return either nothing or a cleanup function — if it receives a Promise, it ignores it, so the cleanup function never runs. That leaks in-flight requests and can cause "setState on an unmounted component" warnings.',
      'The fix: define an inner async function and call it immediately inside the effect, so the effect callback itself returns the cleanup function synchronously.',
    ],
    blocks: [
      {
        file: 'wrong.jsx',
        tone: 'bad',
        code: `// ✗ Wrong: the effect returns a Promise, so the cleanup is ignored
useEffect(async () => {
  const controller = new AbortController();
  const res = await fetch('/api/posts', { signal: controller.signal });
  setPosts(await res.json());

  return () => controller.abort(); // never called by React
}, []);`,
      },
      {
        file: 'right.jsx',
        tone: 'good',
        code: `// ✓ Right: cleanup is returned synchronously by the effect
useEffect(() => {
  const controller = new AbortController();

  const load = async () => {
    try {
      const res = await fetch('/api/posts', { signal: controller.signal });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setPosts(await res.json());
    } catch (e) {
      if (e.name !== 'AbortError') setError(e.message);
    } finally {
      if (!controller.signal.aborted) setLoading(false);
    }
  };

  load();
  return () => controller.abort(); // called on unmount / re-run
}, []);`,
      },
    ],
  },
  {
    id: 'ex2',
    number: '02',
    title: 'Write a component that fetches post #1 from JSONPlaceholder when it mounts, and shows the title or an error message.',
    answer: [
      'Run the async work inside an inner function, check res.ok yourself (fetch does not reject on 4xx or 5xx), abort on unmount and render all three states: loading, error and data.',
      'The live preview below runs that same effect in your browser and makes a real request to JSONPlaceholder.',
    ],
    blocks: [
      {
        file: 'PostDetail.jsx',
        tone: 'good',
        code: `import { useEffect, useState } from 'react';

function PostDetail() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
          { signal: controller.signal },
        );
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setPost(await res.json());
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  return <h2>{post.title}</h2>;
}`,
      },
    ],
    demo: 'post',
  },
  {
    id: 'ex3',
    number: '03',
    title: 'What is the difference between JSON.parse(text) and response.json()?',
    answer: [
      'response.json() is a Fetch API method on a Response: it reads the response body stream asynchronously and parses it as JSON, returning a Promise that you await.',
      'JSON.parse(text) is the synchronous built-in parser for a string you already have in memory. In a fetch workflow use await res.json(); JSON.parse(await res.text()) also works, but it is verbose and unnecessary.',
    ],
    blocks: [
      {
        file: 'compare.js',
        tone: 'good',
        code: `// 1) Preferred: response.json() reads and parses the stream, returns a Promise
const res = await fetch('https://jsonplaceholder.typicode.com/posts/1');
if (!res.ok) throw new Error('HTTP ' + res.status);
const post = await res.json();
console.log(post.title);

// 2) JSON.parse(text) is synchronous — the string must already exist
const other = await fetch('https://jsonplaceholder.typicode.com/posts/1');
const raw = await other.text();        // read the body as a string first
const samePost = JSON.parse(raw);      // plain synchronous call, no Promise
console.log(samePost.title === post.title); // true`,
      },
    ],
  },
  {
    id: 'ex4',
    number: '04',
    title: 'Your fetch succeeds (HTTP 200) but the data looks wrong. How would you check the status code and content-type programmatically?',
    answer: [
      'Read res.status (or res.ok) and res.headers.get("content-type") before parsing. res.ok is true only for 2xx status codes; a 200 response with an HTML content-type means the URL returned a web page instead of JSON, and res.json() would throw a SyntaxError.',
      'The live inspector below fetches each URL and shows exactly what the code checks — try the HTML page and the 404 case.',
    ],
    blocks: [
      {
        file: 'check-response.js',
        tone: 'good',
        code: `const res = await fetch('/api/data');

console.log(res.status);                       // 200, 404, 500 …
console.log(res.ok);                           // true only for 200–299
console.log(res.headers.get('content-type'));  // 'application/json; charset=utf-8'

if (!res.ok) throw new Error('HTTP error: ' + res.status);

const type = res.headers.get('content-type') || '';
if (!type.includes('application/json')) {
  const text = await res.text();
  throw new Error('Expected JSON, got ' + (type || 'unknown') + ': ' + text.slice(0, 60));
}

const data = await res.json();`,
      },
    ],
    demo: 'inspector',
  },
];

/* ---------- copyable code block ---------- */

function Snippet({ file, code, tone }) {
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
    <figure className={`snippet ${tone || ''}`}>
      <figcaption className="snippet-head">
        <span>{file}</span>
        <button type="button" className="snippet-copy" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </figcaption>
      <pre tabIndex={0}>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/* ---------- Exercise 2 live demo ---------- */

function PostOne() {
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        setPost(await res.json());
      } catch (e) {
        if (e.name !== 'AbortError') {
          setError(e.message === 'Failed to fetch' ? 'Network error — could not reach JSONPlaceholder.' : e.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <div className="state loading-state" role="status">
        <span className="spinner" aria-hidden="true" />
        <span>Loading post #1…</span>
      </div>
    );
  }
  if (error) {
    return (
      <div className="error-box" role="alert">
        <strong>Request failed</strong>
        {error}
      </div>
    );
  }
  if (!post) return null;

  return (
    <article className="post-preview">
      <span className="handle">GET /posts/1 · {post.id} · userId {post.userId}</span>
      <h4>{post.title}</h4>
      <p>{post.body}</p>
    </article>
  );
}

function PostOneDemo() {
  const [attempt, setAttempt] = useState(0);

  return (
    <div className="demo-box">
      <div className="demo-head">
        <span className="demo-label">Live result · JSONPlaceholder</span>
        <button type="button" className="chip" onClick={() => setAttempt((value) => value + 1)}>
          Run again
        </button>
      </div>
      <PostOne key={attempt} />
    </div>
  );
}

/* ---------- Exercise 4 live demo ---------- */

const INSPECT_TARGETS = [
  {
    id: 'post',
    label: 'JSON · JSONPlaceholder post #1',
    url: () => 'https://jsonplaceholder.typicode.com/posts/1',
  },
  {
    id: 'github',
    label: 'JSON · GitHub profile',
    url: () => 'https://api.github.com/users/mahmudjonoxunov07',
  },
  {
    id: 'missing',
    label: 'JSON · GitHub unknown user (404)',
    url: () => 'https://api.github.com/users/this-user-does-not-exist-404',
  },
  {
    id: 'html',
    label: 'HTML · this page (200)',
    url: () => window.location.href.split('#')[0],
  },
];

function ResponseInspector() {
  const [targetId, setTargetId] = useState('post');
  const [result, setResult] = useState({
    loading: true,
    error: null,
    status: null,
    ok: null,
    type: '',
    isJson: null,
    preview: '',
  });

  useEffect(() => {
    const target = INSPECT_TARGETS.find((item) => item.id === targetId) || INSPECT_TARGETS[0];
    const controller = new AbortController();

    setResult({ loading: true, error: null, status: null, ok: null, type: '', isJson: null, preview: '' });

    fetch(target.url(), { signal: controller.signal })
      .then(async (res) => {
        const type = res.headers.get('content-type') || '(missing)';
        const text = await res.text();
        let isJson = true;
        try {
          JSON.parse(text);
        } catch {
          isJson = false;
        }
        if (controller.signal.aborted) return;
        setResult({
          loading: false,
          error: null,
          status: res.status,
          ok: res.ok,
          type,
          isJson,
          preview: text.replace(/\s+/g, ' ').slice(0, 180),
        });
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        setResult({
          loading: false,
          error:
            requestError.message === 'Failed to fetch'
              ? 'Network error — check your internet connection.'
              : requestError.message,
          status: null,
          ok: null,
          type: '',
          isJson: null,
          preview: '',
        });
      });

    return () => controller.abort();
  }, [targetId]);

  return (
    <div className="demo-box">
      <div className="demo-head">
        <label className="select-field" htmlFor="inspect-target">
          <span>Live inspector</span>
          <select
            id="inspect-target"
            value={targetId}
            onChange={(event) => setTargetId(event.target.value)}
          >
            {INSPECT_TARGETS.map((target) => (
              <option key={target.id} value={target.id}>
                {target.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {result.loading && (
        <div className="state loading-state" role="status">
          <span className="spinner" aria-hidden="true" />
          <span>Fetching and inspecting the response…</span>
        </div>
      )}

      {result.error && (
        <div className="error-box" role="alert">
          <strong>Request failed</strong>
          {result.error}
        </div>
      )}

      {!result.loading && !result.error && (
        <>
          <dl className="inspector-grid">
            <div>
              <dt>res.status</dt>
              <dd>{result.status}</dd>
            </div>
            <div>
              <dt>res.ok</dt>
              <dd style={{ color: result.ok ? 'var(--mint)' : 'var(--rose)' }}>{String(result.ok)}</dd>
            </div>
            <div>
              <dt>content-type</dt>
              <dd>{result.type}</dd>
            </div>
            <div>
              <dt>body parses as JSON?</dt>
              <dd style={{ color: result.isJson ? 'var(--mint)' : 'var(--rose)' }}>
                {result.isJson ? 'yes — res.json() works' : 'no — res.json() would throw'}
              </dd>
            </div>
          </dl>
          <pre className="snippet-body" tabIndex={0}>
            <code>{result.preview || '(empty body)'}</code>
          </pre>
        </>
      )}
    </div>
  );
}

/* ---------- page ---------- */

export default function Exercises({ Crumbs }) {
  useDocumentTitle('Practice Exercises 1–4 · API Integration | Mahmudjon Okhunov');

  return (
    <>
      <Crumbs part="Part 1 · Exercises" />

      <section className="hero" style={{ paddingBottom: 0 }}>
        <p className="kicker">Practice Exercises 1–4 · Study Guide</p>
        <h1 className="display" style={{ fontSize: 'clamp(2.2rem, 4.4vw, 3.3rem)' }}>
          Four questions, <em>worked through</em>.
        </h1>
        <p className="lead">
          The four API-integration exercises from the study guide: async callbacks in useEffect,
          a component that fetches a post, <code>response.json()</code> versus{' '}
          <code>JSON.parse</code>, and checking status and content-type. Each one has the question,
          the answer, the code and — where it makes sense — a live demo.
        </p>
      </section>

      <div className="exercise-list">
        {EXERCISES.map((exercise) => (
          <article
            className="exercise"
            id={exercise.id}
            key={exercise.id}
            aria-labelledby={`${exercise.id}-title`}
          >
            <div className="exercise-head">
              <span className="exercise-num" aria-hidden="true">
                {exercise.number}
              </span>
              <h2 id={`${exercise.id}-title`}>{exercise.title}</h2>
            </div>

            <div className="exercise-answer">
              {exercise.answer.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {exercise.blocks.map((block) => (
              <Snippet key={block.file} file={block.file} code={block.code} tone={block.tone} />
            ))}

            {exercise.demo === 'post' && <PostOneDemo />}
            {exercise.demo === 'inspector' && <ResponseInspector />}
          </article>
        ))}
      </div>
    </>
  );
}
