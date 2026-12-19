// DEMO STORAGE. Everything here lives in the visitor's own browser, because GitHub Pages has no server.
// When the Express and MongoDB API exists, replace the functions in this file with calls to it.
const KEY = 'osmoq-demo-v1';
const SESSION = 'osmoq-demo-account';

// Two kinds of account make quizzes. A teacher can belong to one organisation, or to none.
export const DEMO_LOGIN = {
  teacher: { email: 'teacher@osmoq.example', password: 'osmoq-demo' },
  org: { email: 'school@osmoq.example', password: 'osmoq-demo' },
};
export const ME = 'demo-teacher'; // the teacher the demo signs in as
export const MY_ORG = 'green-valley'; // the organisation the demo signs in as

// Not security: it only opens the demo. Real accounts need the server.
export const signIn = (role, email, password) => {
  const ok = email.trim().toLowerCase() === DEMO_LOGIN[role].email && password === DEMO_LOGIN[role].password;
  if (ok) sessionStorage.setItem(SESSION, role);
  return ok;
};
export const account = () => sessionStorage.getItem(SESSION); // 'teacher', 'org' or null
export const signOut = () => sessionStorage.removeItem(SESSION);

export const uid = () => crypto.randomUUID();
const random = (n) => {
  const limit = Math.floor(2 ** 32 / n) * n;
  const a = new Uint32Array(1);
  do crypto.getRandomValues(a); while (a[0] >= limit);
  return a[0] % n;
};
const pick = (list) => list[random(list.length)];

export const newCode = () => String(random(1_000_000)).padStart(6, '0');
export const newUsername = (taken) => {
  let name;
  do name = `${pick(['sunny', 'brave', 'clever', 'happy', 'jolly', 'lucky', 'mighty', 'swift'])}-${pick(['tiger', 'panda', 'comet', 'dolphin', 'falcon', 'rocket', 'otter', 'koala'])}-${10 + random(90)}`;
  while (taken.includes(name));
  return name;
};

export const blankSlide = () => ({ id: uid(), question: '', answers: ['', '', '', ''], right: 0, ground: '#a9c4ff', items: [], fact: '' });
// The 6 numbers a student types to join. `used` lists the codes already taken.
export const newJoinCode = (used) => {
  let code;
  do code = String(100_000 + random(900_000)); while (used.includes(code));
  return code;
};
// `owner` is { teacher, org }. A quiz made by an organisation itself has no teacher.
export const blankQuiz = (kind, used, owner) => ({ id: uid(), kind, ...owner, title: kind === 'olympiad' ? 'Untitled Olympiad' : 'Untitled quiz', about: '', level: LEVELS[0], seconds: 20, code: newJoinCode(used), published: false, slides: [blankSlide()] });

// What still has to be filled in before a question can be played. Empty when it is ready.
export const problem = (s) => {
  const a = s.answers.map((x) => x.trim().toLowerCase());
  if (!s.question.trim()) return 'needs a question';
  if (a.some((x) => !x)) return 'needs all four answers';
  if (new Set(a).size < 4) return 'has two answers that are the same';
  return '';
};
export const datesWrong = (quiz) => Boolean(quiz.opens && quiz.closes && quiz.closes < quiz.opens);
export const isReady = (quiz) => quiz.slides.every((s) => !problem(s)) && !datesWrong(quiz);

// The player expects the right answer first.
export const toGame = (quiz) => quiz.slides.map((s) => ({
  q: s.question, a: [s.answers[s.right], ...s.answers.filter((_, i) => i !== s.right)].map((x) => x.trim()), fact: s.fact, slide: s,
}));

export const LEVELS = ['All ages', 'Ages 7 to 9', 'Ages 10 to 12', 'Ages 13 and up'];

const pad = (n) => String(n).padStart(2, '0');
export const day = (plus = 0) => { const d = new Date(); d.setDate(d.getDate() + plus); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
// '' when it can be played now, otherwise 'soon' or 'closed'. Both dates are included.
export const status = (q) => (q.opens && q.opens > day() ? 'soon' : q.closes && q.closes < day() ? 'closed' : '');

const slide = (id, question, answers, right, ground, items, fact, more) => ({ id, question, answers, right, ground, fact, ...more, items: items.map(([name, x, y, more2], i) => ({ id: i + 1, name, x, y, size: 14, ...more2 })) });

const samplePeople = () => ({
  orgs: [{ id: MY_ORG, name: 'Green Valley School', invite: 'GREEN-4827' }, { id: 'bright-minds', name: 'Bright Minds Academy', invite: 'BRIGHT-6153' }],
  teachers: [{ id: ME, name: 'Demo Teacher', org: MY_ORG }, { id: 't-sam', name: 'Sam Carter', org: MY_ORG, sample: true }, { id: 't-priya', name: 'Priya Das', org: MY_ORG, sample: true }],
});
const sampleOlympiads = () => [
  { id: 'nature-cup', kind: 'olympiad', sample: true, title: 'Little Explorers Nature Cup', teacher: ME, org: MY_ORG, about: 'Animals, plants and wild weather.', level: LEVELS[1], seconds: 30, code: '135790', published: true, slides: [
    slide('n1', 'Which animal is the largest on Earth?', ['Blue whale', 'Elephant', 'Giraffe', 'Great white shark'], 0, 'linear-gradient(180deg, #a5e8ff, #3a7bd5)', [['dolphin', 14, 74, { anim: 'float', size: 18 }], ['octopus', 86, 26, { anim: 'wiggle' }]], 'A blue whale can be about 30 metres long.', { qAnim: 'zoom' }),
    slide('n2', 'What do caterpillars turn into?', ['Beetles', 'Butterflies or moths', 'Spiders', 'Worms'], 1, 'linear-gradient(180deg, #bfe9ff 55%, #8fd16a 55%)', [['butterfly', 84, 24, { anim: 'float', size: 18 }], ['sunflower', 13, 70, { anim: 'wiggle', size: 18 }]], 'The change is called metamorphosis.'),
    slide('n3', 'What comes out of a volcano?', ['Lava', 'Honey', 'Snow', 'Sand'], 0, 'linear-gradient(160deg, #ffb347, #ff6f91)', [['volcano', 50, 82, { size: 22 }], ['fire', 88, 24, { anim: 'pulse' }]], 'Under the ground, the hot melted rock is called magma.'),
  ] },
  { id: 'space-olympiad', kind: 'olympiad', sample: true, title: 'Young Astronomers Olympiad', teacher: null, org: MY_ORG, about: 'A harder space challenge with less time to think.', level: LEVELS[2], seconds: 15, code: '271828', published: true, slides: [
    slide('o1', 'Which planet is the hottest?', ['Mercury', 'Venus', 'Mars', 'Jupiter'], 1, '#2a2870', [['ringed_planet', 86, 26, { anim: 'float', size: 20 }], ['star', 12, 72, { anim: 'pulse' }]], 'Thick clouds on Venus trap heat, so it is hotter than Mercury.', { box: 'dark', qAnim: 'zoom' }),
    slide('o2', 'How long does light from the Sun take to reach Earth?', ['8 seconds', 'About 8 minutes', '8 hours', '8 days'], 1, '#ffc928', [['sun_with_face', 14, 28, { anim: 'spin', size: 20 }], ['globe', 87, 76]], 'Light travels about 300,000 km every second.'),
    slide('o3', 'What is our galaxy called?', ['Andromeda', 'The Milky Way', 'Orion', 'The Big Dipper'], 1, '#2a2870', [['telescope', 13, 74, { size: 18 }], ['flying_saucer', 86, 24, { anim: 'float', size: 18 }]], 'On a dark night it looks like a milky band across the sky.', { box: 'dark' }),
  ] },
  { id: 'logic-league', kind: 'olympiad', sample: true, title: 'Logic League', teacher: null, org: 'bright-minds', about: 'Patterns and puzzles for sharp thinkers.', level: LEVELS[3], seconds: 30, code: '314159', opens: day(14), closes: day(28), published: true, slides: [
    slide('l1', 'What comes next? 1, 1, 2, 3, 5, …', ['6', '7', '8', '9'], 2, '#ffc2d6', [['brain', 86, 26, { anim: 'pulse', size: 18 }], ['puzzle_piece', 13, 74, { anim: 'wiggle' }]], 'Each number is the sum of the two before it.'),
  ] },
];

export const sample = () => ({
  ...samplePeople(),
  quizzes: [
    { id: 'space', kind: 'quiz', sample: true, teacher: ME, org: null, about: 'A quick trip around the solar system.', level: LEVELS[0], seconds: 20, code: '246810', title: 'Planets and space', published: true, slides: [
      slide('s1', 'Which planet has the most famous rings?', ['Mars', 'Saturn', 'Venus', 'Mercury'], 1, '#8fe3da', [['rocket', 13, 72, { anim: 'float', size: 17 }], ['star', 86, 26, { anim: 'pulse' }]], "Saturn's rings are mostly made of ice."),
      slide('s2', 'What is the closest star to Earth?', ['The Sun', 'Sirius', 'The North Star', 'Vega'], 0, '#ffc928', [['globe', 86, 74]], 'Sunlight takes about eight minutes to reach us.'),
      slide('s3', 'Which planet is known as the Red Planet?', ['Jupiter', 'Neptune', 'Mars', 'Uranus'], 2, '#ffc2d6', [['rocket', 86, 28]], 'Mars looks red because of rusty iron in its soil.'),
    ] },
    { id: 'world', kind: 'quiz', teacher: ME, org: null, about: '', level: LEVELS[0], seconds: 20, code: '975318', title: 'Around the world', published: false, slides: [
      slide('w1', 'Which is the largest ocean?', ['Atlantic', 'Indian', 'Arctic', 'Pacific'], 3, '#a9c4ff', [['plane', 85, 26], ['globe', 14, 72]], 'The Pacific covers about a third of the planet.'),
      slide('w2', 'In which country are the pyramids of Giza?', ['Mexico', 'Egypt', 'Greece', 'India'], 1, '#ffc928', [['temple', 86, 74]], 'The Great Pyramid is about 4,500 years old.'),
    ] },
    ...sampleOlympiads(),
  ],
  students: [['ayaan', 'Ayaan', 'sunny-tiger-12'], ['maya', 'Maya', 'brave-comet-47'], ['leo', 'Leo', 'swift-otter-83'], ['zara', 'Zara', 'clever-panda-26'], ['noah', 'Noah', 'lucky-falcon-61']]
    .map(([id, name, username]) => ({ id, name, username, code: newCode() })),
  results: [['maya', 3, 271], ['zara', 3, 258], ['ayaan', 2, 176], ['leo', 2, 169], ['noah', 1, 82]]
    .map(([student, right, xp]) => ({ quiz: 'space', student, right, total: 3, xp, sample: true })),
  v: 3,
});

// Work saved by an earlier version of the demo is kept and given the newer fields.
const upgrade = (d) => {
  const olympiads = sampleOlympiads();
  const own = d.quizzes.filter((q) => !olympiads.some((o) => o.id === q.id));
  const used = [...olympiads, ...own].map((q) => q.code);
  const quizzes = own.map(({ by, ...q }) => ({ kind: 'quiz', about: '', level: LEVELS[0], seconds: 20, ...q, teacher: ME, org: null, code: q.code ?? (q.id === 'space' ? '246810' : newJoinCode(used)) }));
  return { ...samplePeople(), ...d, v: 3, quizzes: [...quizzes, ...olympiads], results: d.results.map((r) => (r.name ? r : { ...r, sample: true })) };
};
export const load = () => {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (Array.isArray(d?.quizzes) && Array.isArray(d.students) && Array.isArray(d.results)) return d.v === 3 ? d : upgrade(d);
  } catch { /* fall back to the sample */ }
  return sample();
};
export const save = (data) => {
  try { localStorage.setItem(KEY, JSON.stringify(data)); return true; } catch { return false; }
};
// Runs `fn` when another tab saves, for example a student finishing a quiz.
export const onSavedElsewhere = (fn) => {
  const on = (e) => { if (e.key === KEY && e.newValue) fn(load()); };
  addEventListener('storage', on);
  return () => removeEventListener('storage', on);
};

// Who a quiz is from: the teacher, the organisation, or a teacher within one.
export const makers = (d, q) => ({ teacher: d.teachers.find((t) => t.id === q.teacher)?.name, org: d.orgs.find((o) => o.id === q.org)?.name });
export const byline = ({ teacher, org }) => (teacher && org ? `${teacher}, ${org}` : teacher || org || 'a teacher');

// What anyone can see without logging in.
export const listed = () => { const d = load(); return d.quizzes.filter((q) => q.published && isReady(q)).map((q) => ({ ...q, by: byline(makers(d, q)) })); };
export const findByCode = (code) => listed().find((q) => q.code === code) ?? null;
export const addResult = (r) => { const d = load(); save({ ...d, results: [...d.results, { ...r, student: `guest-${uid()}` }] }); };
