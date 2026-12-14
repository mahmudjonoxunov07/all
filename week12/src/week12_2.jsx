import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './week12_2.css';
import './effects-design.css';

function CodeDisclosure({ children }) {
  return (
    <details className="code-disclosure">
      <summary>View code</summary>
      <pre><code>{children}</code></pre>
    </details>
  );
}

function Exercise({ number, id, title, description, code, children }) {
  return (
    <article className="exercise-card" id={id}>
      <div className="exercise-heading">
        <span className="exercise-number">{number}</span>
        <div>
          <p className="exercise-origin">WEEK 12_2 · FRIDAY</p>
          <h3>{title}</h3>
        </div>
      </div>
      <p className="exercise-description">{description}</p>
      <div className="exercise-demo">{children}</div>
      <CodeDisclosure>{code}</CodeDisclosure>
    </article>
  );
}

function DependencyMount() {
  const [runs, setRuns] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    setRuns((value) => value + 1);
  }, []);

  return (
    <div className="small-demo">
      <p><strong>{runs}</strong> effect run(s) after mount</p>
      <button type="button" onClick={() => setCount((value) => value + 1)}>
        Re-render: {count}
      </button>
      <small>With [], the effect does not run again.</small>
    </div>
  );
}

function DependencyChange() {
  const [name, setName] = useState('Min');
  const [runs, setRuns] = useState(0);

  useEffect(() => {
    setRuns((value) => value + 1);
  }, [name]);

  return (
    <div className="small-demo">
      <label>
        Name
        <input value={name} onChange={(event) => setName(event.target.value)} />
      </label>
      <p><strong>{runs}</strong> effect run(s)</p>
      <small>With [name], it runs only when name changes.</small>
    </div>
  );
}

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const intervalId = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(intervalId);
  }, []);

  return (
    <div className="clock-demo" aria-live="polite">
      <span>Live clock</span>
      <strong>{time.toLocaleTimeString('en-US')}</strong>
      <small>Cleanup clears the interval on unmount.</small>
    </div>
  );
}

function ThemeSync() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('week12-theme') || 'light',
  );

  useEffect(() => {
    localStorage.setItem('week12-theme', theme);
    document.documentElement.dataset.effectTheme = theme;
  }, [theme]);

  return (
    <div className="theme-demo">
      <p>Current theme: <strong>{theme}</strong></p>
      <button
        type="button"
        onClick={() => setTheme((value) => (value === 'light' ? 'dark' : 'light'))}
      >
        Toggle theme
      </button>
      <small>Reload to restore this value from localStorage.</small>
    </div>
  );
}

function TitleEditor() {
  const [text, setText] = useState('');
  const originalTitle = useRef(document.title);

  useEffect(() => {
    document.title = text.trim() || originalTitle.current;
    return () => {
      document.title = originalTitle.current;
    };
  }, [text]);

  return (
    <div className="title-demo">
      <label htmlFor="title-text">Tab title</label>
      <input
        id="title-text"
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Type to change the browser tab…"
      />
      <small>Empty input restores “{originalTitle.current}”. Cleanup runs on unmount.</small>
    </div>
  );
}

function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1', {
          signal: controller.signal,
        });
        if (!response.ok) throw new Error('Failed to fetch the user');
        const data = await response.json();
        setUser(data);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') setError(requestError.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchUser();
    return () => controller.abort();
  }, []);

  if (loading) return <p className="status" role="status">Loading…</p>;
  if (error) return <p className="error" role="alert">Error: {error}</p>;

  return (
    <div className="user-demo">
      <span className="user-avatar" aria-hidden="true">{user.name.slice(0, 1)}</span>
      <div>
        <h4>{user.name}</h4>
        <p>{user.email}</p>
        <small>{user.company?.name} · {user.address?.city}</small>
      </div>
    </div>
  );
}

function Stopwatch() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const remainder = String(seconds % 60).padStart(2, '0');

  return (
    <div className="stopwatch-demo">
      <p className="stopwatch-time" aria-live="polite">{minutes}:{remainder}</p>
      <div className="stopwatch-actions">
        <button type="button" onClick={() => setRunning(true)}>Start</button>
        <button type="button" onClick={() => setRunning(false)}>Stop</button>
        <button type="button" onClick={() => { setRunning(false); setSeconds(0); }}>Reset</button>
      </div>
      <small>setInterval lives inside useEffect; cleanup clears it on stop and unmount.</small>
    </div>
  );
}


function GitHubLookup() {
  const [username, setUsername] = useState('octocat');
  const [submittedName, setSubmittedName] = useState('octocat');
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchUser() {
      setLoading(true);
      setError('');
      setUser(null);

      try {
        const response = await fetch(
          `https://api.github.com/users/${encodeURIComponent(submittedName)}`,
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(response.status === 404 ? 'User not found (404)' : 'Could not load this user');
        }
        const data = await response.json();
        setUser(data);
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message);
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    fetchUser();
    return () => controller.abort();
  }, [submittedName]);

  function search(event) {
    event.preventDefault();
    const cleanName = username.trim();
    if (cleanName) setSubmittedName(cleanName);
  }

  return (
    <div className="github-demo">
      <form onSubmit={search}>
        <label htmlFor="github-name">GitHub username</label>
        <div>
          <input
            id="github-name"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            placeholder="octocat"
          />
          <button type="submit">Search</button>
        </div>
      </form>
      {loading && <p className="status" role="status">Loading…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {user && (
        <div className="github-result">
          <img src={user.avatar_url} alt="" />
          <div>
            <h4>{user.name || user.login}</h4>
            <p>{user.bio || 'No bio provided.'}</p>
            <span>{user.followers} followers · {user.public_repos} repositories</span>
          </div>
        </div>
      )}
    </div>
  );
}

function DerivedName() {
  const [first, setFirst] = useState('Ada');
  const [last, setLast] = useState('Lovelace');
  const fullName = `${first} ${last}`.trim();

  return (
    <div className="derived-demo">
      <label>First <input value={first} onChange={(event) => setFirst(event.target.value)} /></label>
      <label>Last <input value={last} onChange={(event) => setLast(event.target.value)} /></label>
      <p>Derived value: <strong>{fullName}</strong></p>
      <small>No extra state and no effect are needed.</small>
    </div>
  );
}

const WEATHER_CODES = {
  0: ['Clear sky', '☀'],
  1: ['Mainly clear', '🌤'],
  2: ['Partly cloudy', '⛅'],
  3: ['Overcast', '☁'],
  45: ['Fog', '🌫'],
  48: ['Rime fog', '🌫'],
  51: ['Light drizzle', '🌦'],
  53: ['Drizzle', '🌦'],
  55: ['Dense drizzle', '🌧'],
  56: ['Freezing drizzle', '🌧'],
  57: ['Freezing drizzle', '🌧'],
  61: ['Light rain', '🌦'],
  63: ['Rain', '🌧'],
  65: ['Heavy rain', '🌧'],
  66: ['Freezing rain', '🌧'],
  67: ['Freezing rain', '🌧'],
  71: ['Light snow', '🌨'],
  73: ['Snow', '🌨'],
  75: ['Heavy snow', '❄'],
  77: ['Snow grains', '🌨'],
  80: ['Rain showers', '🌦'],
  81: ['Rain showers', '🌧'],
  82: ['Violent showers', '⛈'],
  85: ['Snow showers', '🌨'],
  86: ['Snow showers', '❄'],
  95: ['Thunderstorm', '⛈'],
  96: ['Thunderstorm with hail', '⛈'],
  99: ['Thunderstorm with hail', '⛈'],
};

function describeWeather(code) {
  return WEATHER_CODES[code] || ['Unknown conditions', '◌'];
}

function WeatherDashboard() {
  // The homework widget: city search → geocoding → forecast inside useEffect.
  // Initial coordinates keep live data on screen before the first interaction.
  const [query, setQuery] = useState('Seongnam');
  const [place, setPlace] = useState('Seongnam, Republic of Korea');
  const [coords, setCoords] = useState({ lat: 37.4201, lon: 127.1265 });
  const [weather, setWeather] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    if (!coords) return undefined;
    const controller = new AbortController();

    async function loadWeather() {
      setStatus('loading');
      setError('');
      try {
        const params = new URLSearchParams({
          latitude: coords.lat,
          longitude: coords.lon,
          current: 'temperature_2m,wind_speed_10m,weather_code',
          timezone: 'auto',
        });
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?${params}`,
          { signal: controller.signal },
        );
        if (!response.ok) throw new Error('The weather service is unavailable');
        const data = await response.json();
        setWeather(data.current);
        setStatus('success');
      } catch (requestError) {
        if (requestError.name !== 'AbortError') {
          setError(requestError.message);
          setStatus('error');
        }
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [coords]);

  async function search(event) {
    event.preventDefault();
    const name = query.trim();
    if (!name) return;

    setStatus('loading');
    setError('');
    try {
      const params = new URLSearchParams({ name, count: '1', language: 'en', format: 'json' });
      const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?${params}`);
      if (!response.ok) throw new Error('Could not search for that city');
      const data = await response.json();
      const hit = data.results?.[0];
      if (!hit) throw new Error('City not found. Try another spelling.');
      setPlace([hit.name, hit.admin1, hit.country].filter(Boolean).join(', '));
      setCoords({ lat: hit.latitude, lon: hit.longitude });
    } catch (requestError) {
      setError(requestError.message);
      setStatus('error');
    }
  }

  function useMyLocation() {
    if (!navigator.geolocation) {
      setError('Geolocation is not available in this browser');
      setStatus('error');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocating(false);
        setPlace('My current location');
        setCoords({
          lat: position.coords.latitude.toFixed(3),
          lon: position.coords.longitude.toFixed(3),
        });
      },
      () => {
        setLocating(false);
        setError('Location permission denied. Search for a city instead.');
        setStatus('error');
      },
      { timeout: 10000 },
    );
  }

  const [label, icon] = weather ? describeWeather(weather.weather_code) : ['', ''];

  return (
    <div className="weather-demo">
      <form className="weather-form" onSubmit={search}>
        <label htmlFor="weather-city">City</label>
        <div>
          <input
            id="weather-city"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Seoul, Tashkent, London…"
          />
          <button type="submit">Search</button>
        </div>
        <button className="weather-locate" type="button" onClick={useMyLocation} disabled={locating}>
          {locating ? 'Locating…' : 'Use my location'}
        </button>
      </form>

      <div className="weather-card" aria-live="polite">
        <p className="weather-place">{place}</p>
        {status === 'loading' && <p className="status" role="status">Loading weather…</p>}
        {status === 'error' && <p className="error" role="alert">{error}</p>}
        {status === 'success' && weather && (
          <>
            <div className="weather-main">
              <span className="weather-icon" aria-hidden="true">{icon}</span>
              <p className="weather-temp">{Math.round(weather.temperature_2m * 10) / 10}<small>°C</small></p>
            </div>
            <p className="weather-label">{label}</p>
            <dl className="weather-meta">
              <div><dt>Wind</dt><dd>{weather.wind_speed_10m} km/h</dd></div>
              <div><dt>Updated</dt><dd>{new Date(weather.time).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}</dd></div>
            </dl>
            <small>Open-Meteo · no API key · fetched in useEffect</small>
          </>
        )}
      </div>
    </div>
  );
}

function App() {
  // Deep links from the week container (…/week12_2.html#weather) arrive before
  // the React tree mounts, so jump to the anchor after the first render.
  useEffect(() => {
    if (!window.location.hash) return;
    document.querySelector(window.location.hash)?.scrollIntoView({ block: 'start' });
  }, []);

  return (
    <div className="page-shell">
      <header className="site-header">
        <a className="wordmark" href="../../index.html">MO<span>.</span><span className="visually-hidden">Coursework home</span></a>
        <nav aria-label="Page navigation">
          <a href="#samples">Samples</a>
          <a href="#exercises">Exercises</a>
          <a href="#weather">Homework</a>
        </nav>
        <a className="header-link" href="./index.html">Shopping cart <span aria-hidden="true">↗</span></a>
      </header>

      <main id="main-content">
        <section className="lesson-hero" aria-labelledby="lesson-title">
          <p className="eyebrow">WEEK 12_2 <span>/</span> FRIDAY</p>
          <h1 id="lesson-title">React Effects<br /><em>&amp; useEffect</em></h1>
          <p className="lesson-intro">
            Use effects for work outside the render: browser APIs, timers, subscriptions, and network requests.
          </p>
          <p className="author-credit">MAHMUDJON OKHUNOV <span>·</span> WEB PROGRAMMING</p>
          <div className="render-flow" aria-label="React effect render flow">
            <span><b>1</b> Render</span>
            <i>→</i>
            <span><b>2</b> Paint</span>
            <i>→</i>
            <span><b>3</b> Effect</span>
          </div>
        </section>

        <section className="section" id="samples" aria-labelledby="samples-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">SAMPLES</p>
              <h2 id="samples-title">See the effect lifecycle.</h2>
            </div>
            <p className="section-note">Each sample is small enough to connect the code with the behavior.</p>
          </div>
          <div className="sample-grid">
            <article className="sample-card">
              <p className="sample-label">MOUNT · []</p>
              <h3>Run once</h3>
              <DependencyMount />
              <CodeDisclosure>{`useEffect(() => {
  setRuns(value => value + 1);
}, []);`}</CodeDisclosure>
            </article>
            <article className="sample-card">
              <p className="sample-label">CHANGE · [name]</p>
              <h3>Run on a change</h3>
              <DependencyChange />
              <CodeDisclosure>{`useEffect(() => {
  setRuns(value => value + 1);
}, [name]);`}</CodeDisclosure>
            </article>
            <article className="sample-card">
              <p className="sample-label">CLEANUP · TIMER</p>
              <h3>Stop resources</h3>
              <LiveClock />
              <CodeDisclosure>{`useEffect(() => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
}, []);`}</CodeDisclosure>
            </article>
            <article className="sample-card">
              <p className="sample-label">LOCAL STORAGE</p>
              <h3>Sync browser storage</h3>
              <ThemeSync />
              <CodeDisclosure>{`useEffect(() => {
  localStorage.setItem('theme', theme);
}, [theme]);`}</CodeDisclosure>
            </article>
            <article className="sample-card">
              <p className="sample-label">DERIVED VALUE</p>
              <h3>No effect needed</h3>
              <DerivedName />
              <CodeDisclosure>{`const fullName = \`\${first} \${last}\`.trim();`}</CodeDisclosure>
            </article>
          </div>
        </section>

        <section className="section exercise-section" id="exercises" aria-labelledby="exercise-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">EXERCISES</p>
              <h2 id="exercise-title">Practice on a working page.</h2>
            </div>
            <p className="section-note">Try every demo, then inspect and modify the effect code.</p>
          </div>

          <div className="exercise-grid">
            <Exercise
              number="E1"
              id="document-title"
              title="Sync the document title"
              description="A controlled input writes to document.title through useEffect; cleanup restores the original title."
              code={`useEffect(() => {
  document.title = text || 'WebPro';
  return () => { document.title = 'WebPro'; };
}, [text]);`}
            >
              <TitleEditor />
            </Exercise>

            <Exercise
              number="E2"
              id="fetch-user"
              title="Fetch a user from an API"
              description="Load JSONPlaceholder once on mount, with Loading… and error states around the request."
              code={`useEffect(() => {
  async function load() {
    const res = await fetch(url);
    setUser(await res.json());
  }
  load();
}, []);`}
            >
              <UserProfile />
            </Exercise>

            <Exercise
              number="E3"
              id="stopwatch"
              title="Stopwatch with cleanup"
              description="Start, stop, and reset a timer. The interval is created inside the effect and cleared by its cleanup."
              code={`useEffect(() => {
  if (!running) return;
  const id = setInterval(() => setSeconds(s => s + 1), 1000);
  return () => clearInterval(id);
}, [running]);`}
            >
              <Stopwatch />
            </Exercise>

            <Exercise
              number="C1"
              id="github-lookup"
              title="Challenge · GitHub user lookup"
              description="Search the GitHub API with abort cleanup, a loading indicator, and a 404 error state."
              code={`useEffect(() => {
  const controller = new AbortController();
  fetch(url, { signal: controller.signal });
  return () => controller.abort();
}, [submittedName]);`}
            >
              <GitHubLookup />
            </Exercise>
          </div>

          <article className="homework-card" id="weather" aria-labelledby="weather-title">
            <div className="homework-heading">
              <span className="exercise-number">HW</span>
              <div>
                <p className="exercise-origin">HOMEWORK · WEATHER DASHBOARD</p>
                <h3 id="weather-title">Live weather from Open-Meteo</h3>
              </div>
            </div>
            <p className="exercise-description">
              Search any city, geocode it, then fetch current temperature, wind, and conditions
              in a <code>useEffect</code> keyed on the coordinates. Includes loading, error, and
              browser-geolocation states.
            </p>
            <WeatherDashboard />
            <CodeDisclosure>{`useEffect(() => {
  const controller = new AbortController();
  fetch(forecastUrl, { signal: controller.signal })
    .then(res => res.json())
    .then(data => setWeather(data.current));
  return () => controller.abort();
}, [coords]);`}</CodeDisclosure>
          </article>
        </section>

        <section className="takeaways" aria-labelledby="takeaway-title">
          <p className="eyebrow">KEY TAKEAWAYS</p>
          <h2 id="takeaway-title">Five rules to remember</h2>
          <ol>
            <li><b>01</b><span>Effects run after rendering.</span></li>
            <li><b>02</b><span>[] runs once; [value] runs on change.</span></li>
            <li><b>03</b><span>Include every component value the effect reads.</span></li>
            <li><b>04</b><span>Return cleanup for timers and subscriptions.</span></li>
            <li><b>05</b><span>Put async work inside the effect callback.</span></li>
          </ol>
        </section>
      </main>

      <footer className="site-footer">
        <a href="../../index.html">Coursework home <span aria-hidden="true">↑</span></a>
        <a href="./index.html">Week 12 · Shopping cart <span aria-hidden="true">↗</span></a>
        <span>MAHMUDJON OKHUNOV · WEEK 12_2</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
