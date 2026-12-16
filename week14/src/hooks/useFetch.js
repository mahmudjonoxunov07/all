import { useEffect, useRef, useState } from 'react';

/* ==========================================================================
   src/hooks/useFetch.js
   One reusable data-fetching hook for every screen in Week 14.

   useFetch(url, options) -> { data, loading, error }

   - runs the request inside useEffect keyed on [url]
   - returns { data, loading, error } (the three-state pattern)
   - checks res.ok before parsing, and returns null for 204 No Content
   - aborts the in-flight request in the cleanup function when the url
     changes or the component unmounts (no race conditions, no leaks)
   - optionally caches GET answers in sessionStorage to stay inside
     GitHub's 60-requests-per-hour anonymous limit
   ========================================================================== */

const DEFAULT_CACHE_MS = 5 * 60 * 1000;
const DEFAULT_CACHE_PREFIX = 'wk14fetch:';

function readCache(key, maxAge) {
  if (!key) return undefined;
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return undefined;
    const entry = JSON.parse(raw);
    if (!entry || Date.now() - entry.time > maxAge) return undefined;
    return entry.data;
  } catch {
    return undefined;
  }
}

function writeCache(key, data) {
  if (!key) return;
  try {
    sessionStorage.setItem(key, JSON.stringify({ time: Date.now(), data }));
  } catch {
    /* private mode or a full store: the app still works, it just re-fetches */
  }
}

export function clearFetchCache(prefix = DEFAULT_CACHE_PREFIX) {
  try {
    Object.keys(sessionStorage)
      .filter((key) => key.startsWith(prefix))
      .forEach((key) => sessionStorage.removeItem(key));
  } catch {
    /* nothing stored */
  }
}

export function useFetch(url, options = {}) {
  const optionsRef = useRef(options);
  optionsRef.current = options;

  const initialCacheKey = options.cacheKey === null ? null : options.cacheKey || DEFAULT_CACHE_PREFIX + url;
  const [state, setState] = useState(() => {
    if (!url) return { data: null, loading: false, error: null };
    const cached = readCache(initialCacheKey, options.cacheMs ?? DEFAULT_CACHE_MS);
    return cached !== undefined
      ? { data: cached, loading: false, error: null }
      : { data: null, loading: true, error: null };
  });

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return undefined;
    }

    const current = optionsRef.current || {};
    const cacheKey = current.cacheKey === null ? null : current.cacheKey || DEFAULT_CACHE_PREFIX + url;
    const maxAge = current.cacheMs ?? DEFAULT_CACHE_MS;

    const cached = readCache(cacheKey, maxAge);
    if (cached !== undefined) {
      setState({ data: cached, loading: false, error: null });
      return undefined;
    }

    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetch(url, { signal: controller.signal, headers: current.headers })
      .then((response) => {
        if (!response.ok) {
          const message =
            typeof current.describeError === 'function'
              ? current.describeError(response.status, response.statusText)
              : `Request failed with HTTP ${response.status} ${response.statusText || ''}`.trim() + '.';
          const error = new Error(message);
          error.status = response.status;
          throw error;
        }
        /* 204 No Content has an empty body: res.json() would throw a SyntaxError. */
        if (response.status === 204) return null;
        return response.json();
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        writeCache(cacheKey, data);
        setState({ data, loading: false, error: null });
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        const message =
          requestError.message === 'Failed to fetch'
            ? current.networkError || 'No connection. Check your internet and try again.'
            : requestError instanceof SyntaxError
              ? 'The server answered with something that is not valid JSON.'
              : requestError.message;
        setState({ data: null, loading: false, error: message });
      });

    return () => controller.abort();
  }, [url]);

  return state;
}
