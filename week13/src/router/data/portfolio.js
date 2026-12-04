// Week 13 Friday — React Router code challenge
// Four-page portfolio: the project archive data lives in one place so both
// /projects (grid) and /projects/:id (detail) read from the same source.

export const profile = {
  name: 'Mahmudjon Okhunov',
  studentId: '202537229',
  role: 'Computer Engineering student',
  location: 'Seongnam, Republic of Korea',
  university: 'Gachon University',
  programme: 'B.Eng. Computer Engineering',
  years: '2025 — present',
  focus: 'Front-end engineering, accessible interfaces, and Web APIs.',
  bio: 'I am a computer engineering student at Gachon University. I learn by rebuilding ideas from scratch: first the markup, then the styles, then the behaviour. This archive collects the projects from that process — each one started as a lecture exercise and was pushed until it became something I would actually use.',
  skills: [
    'Semantic HTML',
    'Modern CSS',
    'JavaScript (ES2022)',
    'React 19',
    'Vite',
    'React Router',
    'Fetch & REST APIs',
    'Accessibility (WCAG)',
    'Git & GitHub',
  ],
  education: [
    {
      period: '2025 — present',
      title: 'B.Eng. Computer Engineering',
      place: 'Gachon University, Seongnam',
      note: 'Coursework in web programming (K0126002), data structures, and computer systems.',
    },
    {
      period: '2022 — 2024',
      title: 'Secondary education',
      place: 'Tashkent, Uzbekistan',
      note: 'Mathematics and physics track; first contact with programming through Python.',
    },
  ],
};

export const stats = [
  { id: 'projects', value: '06', label: 'projects in the archive' },
  { id: 'technologies', value: '09', label: 'technologies practised' },
  { id: 'weeks', value: '14', label: 'weeks of coursework' },
];

export const projects = [
  {
    id: 'coursework-workbook',
    number: '01',
    title: 'Coursework Workbook',
    year: '2026',
    role: 'Design & front-end',
    summary:
      'A single hub that indexes fourteen weeks of web-programming practice, with a shared design system and one entry point per lesson.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Rebuilt the weekly lesson index around one reusable card pattern.',
      'Introduced a shared type scale and colour tokens across all weeks.',
      'Kept every page keyboard reachable with a skip link and visible focus rings.',
    ],
    link: 'https://mahmudjonoxunov07.github.io/all/',
  },
  {
    id: 'book-finder',
    number: '02',
    title: 'Book Finder',
    year: '2026',
    role: 'JavaScript & API work',
    summary:
      'A search interface over the Open Library API that keeps loading, empty, and error states visually distinct.',
    stack: ['JavaScript', 'Fetch API', 'Open Library'],
    highlights: [
      'Debounced the search field so a request fires only after typing settles.',
      'Normalised inconsistent API records into one card shape.',
      'Made every result keyboard-focusable with an explicit empty state.',
    ],
    link: 'https://mahmudjonoxunov07.github.io/all/week7/index.html',
  },
  {
    id: 'form-studio',
    number: '03',
    title: 'Form Studio',
    year: '2026',
    role: 'Interaction design',
    summary:
      'A validation playground that pairs native HTML constraints with custom messages, so errors are never colour-only.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Forms'],
    highlights: [
      'Wired aria-describedby to each field so screen readers announce errors.',
      'Validated on submit, then re-validated on input once a field was touched.',
      'Designed a success state that confirms what was sent without a reload.',
    ],
    link: 'https://mahmudjonoxunov07.github.io/all/week8/index.html',
  },
  {
    id: 'market-cart',
    number: '04',
    title: 'Market Cart',
    year: '2026',
    role: 'React state',
    summary:
      'A small storefront where quantity, subtotal, and cart count are derived from one state object instead of kept in sync by hand.',
    stack: ['React', 'useState', 'useMemo'],
    highlights: [
      'Moved every derived number into useMemo to avoid duplicate state.',
      'Made add, decrement, and remove operate on immutable copies.',
      'Kept the cart usable with a keyboard-only checkout flow.',
    ],
    link: 'https://mahmudjonoxunov07.github.io/all/week12/dist/index.html',
  },
  {
    id: 'access-lab',
    number: '05',
    title: 'Access Lab',
    year: '2026',
    role: 'Accessibility audit',
    summary:
      'An audit page that documents seven concrete fixes — from contrast to landmarks — with a before/after for each one.',
    stack: ['HTML', 'CSS', 'Accessibility'],
    highlights: [
      'Replaced icon-only controls with labelled buttons.',
      'Added landmarks and a logical heading order to every section.',
      'Verified the fixes with keyboard-only navigation and Lighthouse.',
    ],
    link: 'https://mahmudjonoxunov07.github.io/all/week9_2/index.html',
  },
  {
    id: 'router-archive',
    number: '06',
    title: 'Router Archive',
    year: '2026',
    role: 'React Router',
    summary:
      'This page. A multi-page portfolio built with client-side routing, URL parameters, and a shared layout route.',
    stack: ['React', 'React Router', 'Vite'],
    highlights: [
      'Nested routes render inside one Layout through <Outlet />.',
      'Project detail pages read their record from useParams().',
      'Unknown URLs land on a designed 404 instead of a blank screen.',
    ],
    link: 'https://mahmudjonoxunov07.github.io/all/week13/dist/week13_2.html',
  },
];

export const technologies = [
  'All',
  ...Array.from(new Set(projects.flatMap((project) => project.stack))).sort(),
];

export function findProject(id) {
  return projects.find((project) => project.id === id);
}
