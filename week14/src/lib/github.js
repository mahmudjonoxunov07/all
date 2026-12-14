import { useEffect, useState } from 'react';

/* ================= GitHub REST API, one hook for every screen ================= */

export const GITHUB_USER = 'mahmudjonoxunov07';
export const API = 'https://api.github.com';

/* GitHub allows 60 anonymous requests an hour, so answers are cached for five
   minutes in sessionStorage. Reopening a page inside that window costs nothing. */
const CACHE_MS = 5 * 60 * 1000;
const CACHE_PREFIX = 'wk14gh:';

export const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Python: '#3572a5',
  Java: '#b07219',
  Shell: '#89e051',
  Other: '#8b94a3',
};

export function languageColor(name) {
  return LANG_COLORS[name] || LANG_COLORS.Other;
}

function friendlyError(status) {
  if (status === 404) return 'GitHub has nothing at this address. Check the repository name in the URL.';
  if (status === 403 || status === 429) {
    return 'GitHub rate limit reached: 60 anonymous requests an hour. Answers already loaded stay visible; try again in a few minutes.';
  }
  return `GitHub answered with status ${status}. Nothing was changed, so reloading is safe.`;
}

function readCache(path) {
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + path);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (!entry || Date.now() - entry.time > CACHE_MS) return null;
    return entry.data;
  } catch {
    return null;
  }
}

function writeCache(path, data) {
  try {
    sessionStorage.setItem(CACHE_PREFIX + path, JSON.stringify({ time: Date.now(), data }));
  } catch {
    /* private mode or a full store: the app still works, it just re-fetches */
  }
}

export function clearGitHubCache() {
  try {
    Object.keys(sessionStorage)
      .filter((key) => key.startsWith(CACHE_PREFIX))
      .forEach((key) => sessionStorage.removeItem(key));
  } catch {
    /* nothing to clear */
  }
}

/**
 * useGitHub(path) → { data, loading, error }
 *
 * The effect depends on [path]. Its cleanup aborts the request, so navigating
 * away or opening another repository cancels the old one instead of racing it.
 */
export function useGitHub(path) {
  const [state, setState] = useState(() => {
    if (!path) return { data: null, loading: false, error: null };
    const cached = readCache(path);
    return cached
      ? { data: cached, loading: false, error: null }
      : { data: null, loading: true, error: null };
  });

  useEffect(() => {
    if (!path) {
      setState({ data: null, loading: false, error: null });
      return undefined;
    }

    const cached = readCache(path);
    if (cached) {
      setState({ data: cached, loading: false, error: null });
      return undefined;
    }

    const controller = new AbortController();
    setState({ data: null, loading: true, error: null });

    fetch(API + path, {
      signal: controller.signal,
      headers: { Accept: 'application/vnd.github+json' },
    })
      .then((response) => {
        if (!response.ok) {
          const error = new Error(friendlyError(response.status));
          error.status = response.status;
          throw error;
        }
        return response.json();
      })
      .then((data) => {
        writeCache(path, data);
        if (!controller.signal.aborted) setState({ data, loading: false, error: null });
      })
      .catch((requestError) => {
        if (requestError.name === 'AbortError') return;
        const message =
          requestError.message === 'Failed to fetch'
            ? 'No connection to GitHub. Check your internet and try again.'
            : requestError.message;
        setState({ data: null, loading: false, error: message });
      });

    return () => controller.abort();
  }, [path]);

  return state;
}

/* ================= small helpers used across screens ================= */

export function useDocumentTitle(title) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

export function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function timeAgo(iso) {
  if (!iso) return '—';
  const seconds = Math.round((Date.now() - new Date(iso).getTime()) / 1000);
  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['week', 604800],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ];
  for (const [unit, size] of units) {
    const value = Math.floor(seconds / size);
    if (value >= 1) return `${value} ${unit}${value > 1 ? 's' : ''} ago`;
  }
  return 'just now';
}

export function repoSummary(repos) {
  const list = Array.isArray(repos) ? repos : [];
  const languages = new Set(list.map((repo) => repo.language || 'Other'));
  const stars = list.reduce((total, repo) => total + (repo.stargazers_count || 0), 0);
  const forks = list.reduce((total, repo) => total + (repo.forks_count || 0), 0);
  const lastPush = list.reduce((latest, repo) => {
    if (!repo.pushed_at) return latest;
    return !latest || repo.pushed_at > latest ? repo.pushed_at : latest;
  }, null);
  return { count: list.length, languageCount: languages.size, stars, forks, lastPush };
}
