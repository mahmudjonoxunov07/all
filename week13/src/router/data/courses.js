// Week 13 Friday — course catalog data.
// One array feeds the catalog grid and the /courses/:code detail route, so the
// two pages can never drift apart.

export const courses = [
  {
    code: 'K0126002',
    title: 'Web Programming',
    term: 'Spring 2026',
    credits: 3,
    instructor: 'Prof. Toshpulatov',
    level: 'Core',
    summary:
      'Semantic HTML, modern CSS, JavaScript, and React. Every concept is taught twice: once as a lecture demo and once as a page you build and publish.',
    topics: ['HTML & CSS', 'JavaScript', 'React', 'React Router', 'GitHub Pages'],
  },
  {
    code: 'K0131004',
    title: 'Data Structures',
    term: 'Spring 2026',
    credits: 3,
    instructor: 'Prof. Kim',
    level: 'Core',
    summary:
      'Arrays, lists, trees, and graphs implemented from scratch in C, with an emphasis on choosing the right structure for the problem.',
    topics: ['Arrays', 'Linked lists', 'Trees', 'Graphs', 'Complexity'],
  },
  {
    code: 'K0142011',
    title: 'Computer Systems',
    term: 'Spring 2026',
    credits: 3,
    instructor: 'Prof. Park',
    level: 'Core',
    summary:
      'How code becomes machine instructions: binary representation, memory layout, caching, and the cost of a function call.',
    topics: ['Binary data', 'Memory', 'Caching', 'Assembly basics'],
  },
  {
    code: 'K0153020',
    title: 'Human–Computer Interaction',
    term: 'Autumn 2026',
    credits: 2,
    instructor: 'Prof. Lee',
    level: 'Elective',
    summary:
      'Designing interfaces people can actually use: affordances, feedback, accessibility, and small-scale usability testing.',
    topics: ['Affordances', 'Accessibility', 'Usability tests', 'Prototyping'],
  },
  {
    code: 'K0160033',
    title: 'Database Systems',
    term: 'Autumn 2026',
    credits: 3,
    instructor: 'Prof. Choi',
    level: 'Core',
    summary:
      'Relational modelling, SQL, indexes, and transactions — with a small application built on top of a normalised schema.',
    topics: ['SQL', 'Normalisation', 'Indexes', 'Transactions'],
  },
  {
    code: 'K0171042',
    title: 'Algorithms',
    term: 'Autumn 2026',
    credits: 3,
    instructor: 'Prof. Jung',
    level: 'Elective',
    summary:
      'Sorting, searching, greedy choices, and dynamic programming, analysed by growth rate rather than stopwatch.',
    topics: ['Sorting', 'Greedy', 'Dynamic programming', 'Proofs'],
  },
];

export function findCourse(code) {
  return courses.find((course) => course.code.toLowerCase() === String(code).toLowerCase());
}
