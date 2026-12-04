/* Week 4 — JavaScript Event Lab
   Three independent widgets. Each one is small on purpose: one pattern per card. */

const STORE = {
  theme: 'week4:theme',
  todos: 'week4:todos',
};

/* ---------------------------------------------------------------
   01 · Dark mode toggle card
   --------------------------------------------------------------- */

function initThemeToggle() {
  const card = document.querySelector('#theme-preview');
  const button = document.querySelector('#theme-toggle');
  const label = document.querySelector('#theme-toggle-label');
  if (!card || !button) return;

  let theme = 'light';

  try {
    theme = localStorage.getItem(STORE.theme) === 'dark' ? 'dark' : 'light';
  } catch {
    theme = 'light'; // storage can be blocked; the toggle still works for this visit
  }

  function paint(nextTheme) {
    const isDark = nextTheme === 'dark';
    card.dataset.theme = nextTheme;
    button.setAttribute('aria-pressed', String(isDark));
    button.setAttribute('aria-label', isDark ? 'Switch this card to light mode' : 'Switch this card to dark mode');
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
  }

  paint(theme);

  button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    paint(theme);
    try {
      localStorage.setItem(STORE.theme, theme);
    } catch {
      /* ignore write failures (private mode) */
    }
  });
}

/* ---------------------------------------------------------------
   02 · To-do list
   --------------------------------------------------------------- */

function initTodoList() {
  const form = document.querySelector('#todo-form');
  const input = document.querySelector('#todo-input');
  const list = document.querySelector('#todo-list');
  const empty = document.querySelector('#todo-empty');
  const count = document.querySelector('#todo-count');
  const template = document.querySelector('#todo-template');
  if (!form || !input || !list || !template) return;

  let todos = loadTodos();
  let nextId = todos.reduce((max, todo) => Math.max(max, todo.id), 0) + 1;

  function loadTodos() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE.todos) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw.filter((todo) => todo && typeof todo.text === 'string');
    } catch {
      return [];
    }
  }

  function saveTodos() {
    try {
      localStorage.setItem(STORE.todos, JSON.stringify(todos));
    } catch {
      /* storage may be unavailable */
    }
  }

  function render() {
    list.replaceChildren();

    todos.forEach((todo) => {
      const node = template.content.firstElementChild.cloneNode(true);
      const check = node.querySelector('.todo-check');
      const text = node.querySelector('.todo-text');
      const remove = node.querySelector('.todo-remove');

      node.dataset.id = String(todo.id);
      text.textContent = todo.text;
      check.checked = todo.done;
      node.classList.toggle('is-done', todo.done);
      remove.setAttribute('aria-label', `Remove task: ${todo.text}`);

      check.addEventListener('change', () => {
        todo.done = check.checked;
        saveTodos();
        render();
      });

      remove.addEventListener('click', () => {
        todos = todos.filter((item) => item.id !== todo.id);
        saveTodos();
        render();
      });

      list.append(node);
    });

    const done = todos.filter((todo) => todo.done).length;
    count.textContent = `${todos.length} ${todos.length === 1 ? 'task' : 'tasks'} · ${done} done`;
    empty.hidden = todos.length > 0;
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) {
      input.focus();
      return;
    }

    todos.push({ id: nextId, text, done: false });
    nextId += 1;
    input.value = '';
    input.focus();
    saveTodos();
    render();
  });

  render();
}

/* ---------------------------------------------------------------
   03 · Live search filter
   --------------------------------------------------------------- */

const TOPICS = [
  { code: 'W02', name: 'HTML structure and semantic landmarks' },
  { code: 'W03', name: 'CSS selectors, colour, and the box model' },
  { code: 'W03', name: 'Flexbox and responsive navigation' },
  { code: 'W04', name: 'Positioning, transitions, and keyframe animation' },
  { code: 'W04', name: 'CSS Grid and mobile-first breakpoints' },
  { code: 'W05', name: 'DOM selection and classList' },
  { code: 'W05', name: 'Event listeners and event delegation' },
  { code: 'W06', name: 'Functions, scope, and closures' },
  { code: 'W07', name: 'Fetch API and async/await' },
  { code: 'W08', name: 'Form validation patterns' },
];

function initSearch() {
  const input = document.querySelector('#search-input');
  const list = document.querySelector('#search-list');
  const count = document.querySelector('#search-count');
  const empty = document.querySelector('#search-empty');
  if (!input || !list) return;

  function highlight(text, query) {
    const fragment = document.createDocumentFragment();
    if (!query) {
      fragment.append(document.createTextNode(text));
      return fragment;
    }

    const lower = text.toLowerCase();
    let cursor = 0;
    let found = lower.indexOf(query);

    while (found !== -1) {
      if (found > cursor) {
        fragment.append(document.createTextNode(text.slice(cursor, found)));
      }
      const mark = document.createElement('mark');
      mark.textContent = text.slice(found, found + query.length);
      fragment.append(mark);
      cursor = found + query.length;
      found = lower.indexOf(query, cursor);
    }

    if (cursor < text.length) {
      fragment.append(document.createTextNode(text.slice(cursor)));
    }

    return fragment;
  }

  function render(query) {
    const needle = query.trim().toLowerCase();
    const matches = needle
      ? TOPICS.filter((topic) => topic.name.toLowerCase().includes(needle))
      : TOPICS;

    list.replaceChildren();

    matches.forEach((topic) => {
      const item = document.createElement('li');
      item.className = 'search-item';

      const code = document.createElement('code');
      code.textContent = topic.code;

      const label = document.createElement('span');
      label.append(highlight(topic.name, needle));

      item.append(code, label);
      list.append(item);
    });

    count.textContent = `${matches.length} ${matches.length === 1 ? 'topic' : 'topics'}`;
    empty.hidden = matches.length > 0;
  }

  input.addEventListener('input', (event) => {
    render(event.target.value);
  });

  render('');
}

initThemeToggle();
initTodoList();
initSearch();
