import { useEffect, useState } from 'react';
import Designer from '../components/Designer.jsx';
import GamePlay from '../components/GamePlay.jsx';
import { Art, Logo } from '../components/Icons.jsx';
import { SlideArt } from '../components/SlideArt.jsx';
import { LEVELS, ME, MY_ORG, account, blankQuiz, byline, makers, blankSlide, datesWrong, isReady, load, newCode, newJoinCode, newUsername, onSavedElsewhere, problem, sample, save, signOut, status, toGame, uid } from '../lib/store.js';

const NAV = {
  teacher: [['', 'Overview', 'school'], ['quizzes', 'Quizzes', 'puzzle_piece'], ['olympiads', 'Olympiads', 'sports_medal'], ['students', 'Students', 'student'], ['results', 'Results', 'trophy'], ['profile', 'Profile', 'teacher']],
  org: [['', 'Overview', 'school'], ['teachers', 'Teachers', 'teacher'], ['quizzes', 'Quizzes', 'puzzle_piece'], ['olympiads', 'Olympiads', 'sports_medal'], ['results', 'Results', 'trophy'], ['profile', 'Profile', 'classical_building']],
};
const link = (to) => `#/${account()}/${to}`;
const go = (to) => { location.hash = link(to); };
// An organisation can play and copy its teachers' quizzes, but only change its own.
const canEdit = (quiz) => account() === 'teacher' || quiz.teacher === null;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : word === 'quiz' ? 'zes' : 's'}`;

function QuizCard({ quiz, act }) {
  const ready = isReady(quiz), mine = canEdit(quiz);
  return (
    <article className="quiz-card">
      <a href={link(`${mine ? 'quizzes' : 'preview'}/${quiz.id}`)} aria-label={`${mine ? 'Edit' : 'Play'} ${quiz.title}`}><SlideArt slide={quiz.slides[0]} className="thumb" /></a>
      <div className="quiz-info">
        <h3>{quiz.title || 'Untitled quiz'}</h3>
        <p className="by">{act.by(quiz)}</p>
        <p><span className={`pill ${quiz.published ? 'on' : ''}`}>{quiz.published ? 'Published' : 'Draft'}</span> {plural(quiz.slides.length, 'question')}{quiz.published && <>, code <strong>{quiz.code}</strong></>}</p>
        <div className="actions">
          {mine && <button onClick={() => go(`quizzes/${quiz.id}`)}>Edit</button>}
          <button disabled={!ready} title={ready ? '' : 'Finish every question first'} onClick={() => go(`preview/${quiz.id}`)}>Play</button>
          <button onClick={() => act.copyQuiz(quiz)}>Copy</button>
          {mine && <button className="danger" onClick={() => act.deleteQuiz(quiz)}>Delete</button>}
        </div>
      </div>
    </article>
  );
}

const average = (rows) => (rows.length ? Math.round((rows.reduce((n, r) => n + r.right / r.total, 0) / rows.length) * 100) : null);

function Overview({ data, act }) {
  const avg = average(data.results), org = account() === 'org';
  return <>
    <div className="top"><div><h1>Welcome, {act.me.name}</h1><p>{org ? 'Run Olympiads and see what your teachers have published.' : act.org ? `You’re teaching with ${act.org.name}.` : 'You’re teaching independently.'}</p></div><button className="btn ink" onClick={() => act.addQuiz(org ? 'olympiad' : 'quiz')}>{org ? 'Create an Olympiad' : 'Create a quiz'}</button></div>
    <div className="stats">
      <a href={link('quizzes')}><Art file="puzzle_piece" /><strong>{data.quizzes.filter((q) => q.kind === 'quiz').length}</strong>Quizzes</a>
      <a href={link('olympiads')}><Art file="sports_medal" /><strong>{data.quizzes.filter((q) => q.kind === 'olympiad').length}</strong>Olympiads</a>
      {org ? <a href={link('teachers')}><Art file="teacher" /><strong>{act.team.length}</strong>{act.team.length === 1 ? 'Teacher' : 'Teachers'}</a>
        : <a href={link('students')}><Art file="student" /><strong>{data.students.length}</strong>{data.students.length === 1 ? 'Student' : 'Students'}</a>}
      <a href={link('results')}><Art file="trophy" /><strong>{avg === null ? 'None yet' : `${avg}%`}</strong>{data.results.some((x) => x.sample) ? 'Average (with samples)' : 'Average score'}</a>
    </div>
    <h2>Latest</h2>
    {data.quizzes.length ? <div className="quizzes">{data.quizzes.slice(0, 2).map((q) => <QuizCard key={q.id} quiz={q} act={act} />)}</div> : <Empty art="pencil" text="You have no quizzes yet." />}
  </>;
}

const Empty = ({ art, text, children }) => <div className="empty"><Art file={art} /><p>{text}</p>{children}</div>;

function Quizzes({ data, act, kind }) {
  const list = data.quizzes.filter((q) => q.kind === kind);
  const olympiad = kind === 'olympiad';
  return <>
    <div className="top"><div><h1>{olympiad ? 'Olympiads' : 'Quizzes'}</h1><p>{olympiad ? 'Bigger challenges with an organiser, an age group and dates. Published ones appear on the public Olympiads page.' : 'Drafts are only for you. Published quizzes get a join code and appear on the public quizzes page.'}</p></div><button className="btn ink" onClick={() => act.addQuiz(kind)}>{olympiad ? 'Create an Olympiad' : 'Create a quiz'}</button></div>
    {list.length ? <div className="quizzes">{list.map((q) => <QuizCard key={q.id} quiz={q} act={act} />)}</div> : <Empty art="pencil" text={olympiad ? 'No Olympiads yet. Create your first one.' : 'No quizzes yet. Create your first one.'} />}
  </>;
}

function Details({ quiz, edit, act }) {
  const set = (patch) => edit((q) => ({ ...q, ...patch }));
  return (
    <section className="under details" aria-label="Details">
      {account() === 'teacher' && act.org && <div><label htmlFor="quiz-org">Publish as</label><select id="quiz-org" value={quiz.org ?? ''} onChange={(e) => set({ org: e.target.value || null })}><option value="">{act.me.name}, on my own</option><option value={act.org.id}>{act.me.name}, {act.org.name}</option></select></div>}
      <div><label htmlFor="quiz-about">Short description</label><input id="quiz-about" maxLength={90} value={quiz.about} placeholder="Optional" onChange={(e) => set({ about: e.target.value })} /></div>
      <div><label htmlFor="quiz-level">Age group</label><select id="quiz-level" value={quiz.level} onChange={(e) => set({ level: e.target.value })}>{LEVELS.map((l) => <option key={l}>{l}</option>)}</select></div>
      <div><label htmlFor="quiz-seconds">Time for each question</label><select id="quiz-seconds" value={quiz.seconds} onChange={(e) => set({ seconds: +e.target.value })}>{[10, 15, 20, 30, 60].map((n) => <option key={n} value={n}>{n} seconds</option>)}</select></div>
      {quiz.kind === 'olympiad' && <>
        <div><label htmlFor="quiz-opens">Opens on</label><input id="quiz-opens" type="date" value={quiz.opens ?? ''} onChange={(e) => set({ opens: e.target.value })} /></div>
        <div><label htmlFor="quiz-closes">Closes on</label><input id="quiz-closes" type="date" value={quiz.closes ?? ''} onChange={(e) => set({ closes: e.target.value })} /></div>
      </>}
    </section>
  );
}

function Editor({ quiz, act }) {
  const [at, setAt] = useState(0);
  const i = Math.min(at, quiz.slides.length - 1);
  const slide = quiz.slides[i];
  const ready = isReady(quiz);
  const edit = (fn) => act.editQuiz(quiz.id, fn);
  const editSlide = (fn) => edit((q) => ({ ...q, slides: q.slides.map((s) => (s.id === slide.id ? fn(s) : s)) }));
  const shift = (by) => {
    edit((q) => { const l = [...q.slides]; [l[i], l[i + by]] = [l[i + by], l[i]]; return { ...q, slides: l }; });
    setAt(i + by);
  };
  const todo = [datesWrong(quiz) && 'The closing date is before the opening date', ...quiz.slides.map((s, n) => problem(s) && `Question ${n + 1} ${problem(s)}`)].filter(Boolean);

  return <>
    <a className="crumb" href={link(quiz.kind === 'olympiad' ? 'olympiads' : 'quizzes')}>{quiz.kind === 'olympiad' ? 'All Olympiads' : 'All quizzes'}</a>
    <div className="top">
      <input id="quiz-title" className="title" aria-label="Title" maxLength={60} value={quiz.title} placeholder="Title" onChange={(e) => edit((q) => ({ ...q, title: e.target.value }))} />
      <div className="row">
        <button className="btn paper" disabled={!ready} onClick={() => go(`preview/${quiz.id}`)}>Play</button>
        <button className="btn ink" disabled={!ready && !quiz.published} onClick={() => edit((q) => ({ ...q, published: !q.published }))}>{quiz.published ? 'Unpublish' : 'Publish'}</button>
      </div>
    </div>
    <p className="state" role="status"><span className={`pill ${quiz.published ? 'on' : ''}`}>{quiz.published ? 'Published' : 'Draft'}</span> {todo.length ? `${todo[0]}.` : 'Ready to play. Changes save as you go.'}</p>
    {quiz.published && <div className="share"><span>Join code</span><strong>{quiz.code}</strong><span>{status(quiz) === 'soon' ? 'Students can join once it opens.' : status(quiz) === 'closed' ? 'This has closed, so nobody can join.' : 'Students type this on the Join page.'}</span><button onClick={() => act.copyCode(quiz.code)}>Copy code</button><a href={`#/join/${quiz.code}`}>Open as a student</a></div>}
    <Details quiz={quiz} edit={edit} act={act} />
    <div className="strip">
      {quiz.slides.map((s, n) => <button key={s.id} aria-pressed={n === i} onClick={() => setAt(n)}><b>{n + 1}</b><span>{s.question || 'New question'}</span></button>)}
      <button className="plus" disabled={quiz.slides.length >= 20} onClick={() => { edit((q) => ({ ...q, slides: [...q.slides, blankSlide()] })); setAt(quiz.slides.length); }}>Add question</button>
    </div>
    <Designer key={slide.id} slide={slide} onChange={editSlide} />
    <div className="under">
      <label htmlFor="slide-fact">Fun fact, shown after the answer</label>
      <input id="slide-fact" maxLength={140} value={slide.fact} placeholder="Optional" onChange={(e) => editSlide((s) => ({ ...s, fact: e.target.value }))} />
      <div className="actions">
        <button disabled={i === 0} onClick={() => shift(-1)}>Move earlier</button>
        <button disabled={i === quiz.slides.length - 1} onClick={() => shift(1)}>Move later</button>
        <button className="danger" disabled={quiz.slides.length === 1} onClick={() => act.deleteSlide(quiz, slide, i)}>Delete question</button>
      </div>
    </div>
  </>;
}

function Students({ data, act }) {
  const [name, setName] = useState('');
  const submit = (e) => { e.preventDefault(); if (name.trim()) { act.addStudent(name.trim()); setName(''); } };
  return <>
    <div className="top"><div><h1>Students</h1><p>Each student gets a username and a secret code. They never need an email. These logins start working when the server is built. For now, students join with a quiz code and a nickname.</p></div></div>
    <form className="add" onSubmit={submit}>
      <label htmlFor="student-name">First name or nickname only</label>
      <div><input id="student-name" maxLength={24} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} placeholder="For example, Sam" /><button className="btn ink" disabled={!name.trim()}>Add student</button></div>
    </form>
    {data.students.length ? (
      <div className="sheet"><table><thead><tr><th>Student</th><th>Username</th><th>Secret code</th><th><span className="sr">Actions</span></th></tr></thead>
        <tbody>{data.students.map((s) => (
          <tr key={s.id}><td data-l="Student"><strong>{s.name}</strong></td><td data-l="Username">{s.username}</td><td data-l="Secret code"><code>{s.code}</code></td>
            <td><div className="actions"><button aria-label={`New code for ${s.name}`} onClick={() => act.resetCode(s.id)}>New code</button><button className="danger" aria-label={`Remove ${s.name}`} onClick={() => act.deleteStudent(s)}>Remove</button></div></td></tr>
        ))}</tbody></table></div>
    ) : <Empty art="student" text="No students yet. Add the first one above." />}
  </>;
}

function Teachers({ act }) {
  const { me: org, team } = act;
  return <>
    <div className="top"><div><h1>Teachers</h1><p>Teachers keep their own account and their own students. You see the quizzes and Olympiads they publish with {org.name}.</p></div></div>
    <div className="share"><span>Invite code</span><strong>{org.invite}</strong><span>Teachers type this on their Profile page to join.</span><button onClick={() => act.copyCode(org.invite)}>Copy code</button></div>
    {team.length ? (
      <div className="sheet"><table><thead><tr><th>Teacher</th><th>Published with you</th><th><span className="sr">Actions</span></th></tr></thead>
        <tbody>{team.map((t) => (
          <tr key={t.id}><td data-l="Teacher"><strong>{t.name}</strong>{t.sample && <span className="pill tag">Sample</span>}</td><td data-l="Published with you">{act.publishedBy(t.id)}</td>
            <td><div className="actions"><button className="danger" aria-label={`Remove ${t.name}`} onClick={() => act.setOrg(t, null, `Removed ${t.name} from ${org.name}.`)}>Remove</button></div></td></tr>
        ))}</tbody></table></div>
    ) : <Empty art="teacher" text="No teachers have joined yet. Share your invite code with them." />}
  </>;
}

function Profile({ act }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const isOrg = account() === 'org';
  const join = (e) => {
    e.preventDefault();
    const org = act.findOrg(code);
    if (!org) return setError('We can’t find that invite code. Check it with your organisation.');
    setError(''); setCode('');
    act.setOrg(act.me, org.id, `You joined ${org.name}.`);
  };
  return <>
    <div className="top"><div><h1>Profile</h1><p>{isOrg ? 'This name is shown on everything your organisation publishes.' : 'This name is shown to students on the quizzes you publish.'}</p></div></div>
    <section className="under"><label htmlFor="profile-name">{isOrg ? 'Organisation name' : 'Your name'}</label><input id="profile-name" maxLength={40} value={act.me.name} onChange={(e) => act.rename(e.target.value)} /></section>
    {!isOrg && (act.org ? (
      <section className="under"><h3>You’re part of {act.org.name}</h3><p>They can see the quizzes you publish with them, but not your drafts or your students. If you leave, your quizzes stay with you.</p>
        <div className="actions"><button className="danger" onClick={() => act.setOrg(act.me, null, `You left ${act.org.name}.`)}>Leave {act.org.name}</button></div></section>
    ) : (
      <form className="add" onSubmit={join}><h3>Join an organisation</h3><label htmlFor="invite">Invite code from your school, club or company</label>
        <div><input id="invite" autoComplete="off" maxLength={20} value={code} onChange={(e) => setCode(e.target.value)} placeholder="For example, GREEN-4827" /><button className="btn ink" disabled={!code.trim()}>Join</button></div>
        {error && <p className="error" role="alert">{error}</p>}<p className="note">You can also keep teaching on your own.</p></form>
    ))}
  </>;
}

function Results({ data }) {
  const played = data.quizzes.filter((q) => data.results.some((r) => r.quiz === q.id));
  const [id, setId] = useState(played[0]?.id);
  const quiz = played.find((q) => q.id === id) ?? played[0];
  const rows = quiz ? data.results.filter((r) => r.quiz === quiz.id).map((r) => ({ ...r, name: r.name ?? data.students.find((s) => s.id === r.student)?.name })).filter((r) => r.name).sort((a, b) => b.xp - a.xp) : [];
  return <>
    <div className="top"><div><h1>Results</h1><p>Anyone who joins with a code in this browser is added here. Scores marked Sample are made up.</p></div>
      {played.length > 1 && <select id="results-quiz" aria-label="Quiz" value={quiz.id} onChange={(e) => setId(e.target.value)}>{played.map((q) => <option key={q.id} value={q.id}>{q.title}</option>)}</select>}</div>
    {rows.length ? (
      <section className="scores">
        <div className="scores-head"><h2>{quiz.title}</h2><p><strong>{average(rows)}%</strong> class average</p></div>
        <ol>{rows.map((r) => <li key={r.student}><span className="who">{r.name}{r.sample && <span className="pill">Sample</span>}</span><span className="meter"><i style={{ width: `${(r.right / r.total) * 100}%` }} /></span><span>{r.right} of {r.total} right</span><strong>{r.xp} XP</strong></li>)}</ol>
      </section>
    ) : <Empty art="trophy" text="No results yet." />}
  </>;
}

export default function Panel({ role, path }) {
  const [all, setData] = useState(load);
  const [saved, setSaved] = useState(true);
  const [toast, setToast] = useState(null); // { text, undo }
  const [section = '', id] = path;

  useEffect(() => { setSaved(save(all)); }, [all]);
  useEffect(() => onSavedElsewhere(setData), []);
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 9000); return () => clearTimeout(t); }, [toast]);

  const isOrg = role === 'org';
  const me = isOrg ? all.orgs.find((o) => o.id === MY_ORG) : all.teachers.find((t) => t.id === ME);
  const org = isOrg ? me : all.orgs.find((o) => o.id === me.org);
  // Teachers see their own work. Organisations see their own, plus what their teachers have published with them.
  const quizzes = all.quizzes.filter((q) => (isOrg ? q.org === MY_ORG && (q.teacher === null || q.published) : q.teacher === ME));
  const data = { ...all, quizzes, results: all.results.filter((x) => quizzes.some((q) => q.id === x.quiz)) };
  const owner = isOrg ? { teacher: null, org: MY_ORG } : { teacher: ME, org: org?.id ?? null };

  const insert = (list, i, item) => [...list.slice(0, i), item, ...list.slice(i)];
  const act = {
    me, org, team: all.teachers.filter((t) => t.org === MY_ORG),
    by: (q) => byline(makers(all, q)),
    publishedBy: (tid) => all.quizzes.filter((q) => q.teacher === tid && q.org === MY_ORG && q.published).length,
    findOrg: (code) => all.orgs.find((o) => o.invite === code.trim().toUpperCase()),
    rename: (name) => setData((d) => (isOrg ? { ...d, orgs: d.orgs.map((o) => (o.id === me.id ? { ...o, name } : o)) } : { ...d, teachers: d.teachers.map((t) => (t.id === me.id ? { ...t, name } : t)) })),
    // Moving a teacher out of an organisation takes its name off their quizzes. The quizzes stay with the teacher.
    setOrg: (teacher, to, text) => {
      const before = teacher.org, moved = to ? [] : all.quizzes.filter((q) => q.teacher === teacher.id && q.org).map((q) => q.id);
      const put = (value, ids) => (d) => ({ ...d, teachers: d.teachers.map((t) => (t.id === teacher.id ? { ...t, org: value } : t)), quizzes: d.quizzes.map((q) => (ids.includes(q.id) ? { ...q, org: value } : q)) });
      setData(put(to, moved));
      setToast({ text, undo: to ? undefined : put(before, moved) });
    },
    addQuiz: (kind) => { const q = blankQuiz(kind, all.quizzes.map((x) => x.code), owner); setData((d) => ({ ...d, quizzes: [q, ...d.quizzes] })); go(`quizzes/${q.id}`); },
    editQuiz: (qid, fn) => setData((d) => ({ ...d, quizzes: d.quizzes.map((q) => {
      if (q.id !== qid) return q;
      const next = fn(q);
      return next.published && !isReady(next) ? { ...next, published: false } : next; // an unfinished quiz goes back to draft
    }) })),
    copyQuiz: (q) => {
      const copy = { ...q, ...owner, id: uid(), sample: false, code: newJoinCode(all.quizzes.map((x) => x.code)), title: `${q.title} copy`.slice(0, 60), published: false, slides: q.slides.map((s) => ({ ...s, id: uid() })) };
      setData((d) => ({ ...d, quizzes: insert(d.quizzes, d.quizzes.findIndex((x) => x.id === q.id) + 1, copy) }));
      setToast({ text: `Copied “${q.title}”.` });
    },
    deleteQuiz: (q) => {
      const i = all.quizzes.indexOf(q), results = all.results.filter((r) => r.quiz === q.id);
      setData((d) => ({ ...d, quizzes: d.quizzes.filter((x) => x.id !== q.id), results: d.results.filter((r) => r.quiz !== q.id) }));
      setToast({ text: `Deleted “${q.title}”.`, undo: (d) => ({ ...d, quizzes: insert(d.quizzes, i, q), results: [...d.results, ...results] }) });
    },
    deleteSlide: (q, s, i) => {
      act.editQuiz(q.id, (x) => ({ ...x, slides: x.slides.filter((y) => y.id !== s.id) }));
      setToast({ text: 'Question deleted.', undo: (d) => ({ ...d, quizzes: d.quizzes.map((x) => (x.id === q.id ? { ...x, published: false, slides: insert(x.slides, i, s) } : x)) }) });
    },
    copyCode: async (code) => { try { await navigator.clipboard.writeText(code); setToast({ text: `Copied ${code}.` }); } catch { setToast({ text: `Couldn’t copy. The code is ${code}.` }); } },
    addStudent: (name) => setData((d) => ({ ...d, students: [...d.students, { id: uid(), name, username: newUsername(d.students.map((s) => s.username)), code: newCode() }] })),
    resetCode: (sid) => setData((d) => ({ ...d, students: d.students.map((s) => (s.id === sid ? { ...s, code: newCode() } : s)) })),
    deleteStudent: (s) => {
      const i = all.students.indexOf(s), results = all.results.filter((r) => r.student === s.id);
      setData((d) => ({ ...d, students: d.students.filter((x) => x.id !== s.id), results: d.results.filter((r) => r.student !== s.id) }));
      setToast({ text: `Removed ${s.name}.`, undo: (d) => ({ ...d, students: insert(d.students, i, s), results: [...d.results, ...results] }) });
    },
  };
  const reset = () => { if (confirm('Reset the demo? This replaces your quizzes and students with the samples.')) { setData(sample()); setToast(null); go(''); } };

  const quiz = id && quizzes.find((q) => q.id === id);
  const after = quiz && (canEdit(quiz) ? `quizzes/${quiz.id}` : quiz.kind === 'olympiad' ? 'olympiads' : 'quizzes');
  const backLabel = quiz && canEdit(quiz) ? 'Back to editing' : 'Back to the list';
  let view;
  if (section === 'quizzes' && quiz && canEdit(quiz)) view = <Editor key={quiz.id} quiz={quiz} act={act} />;
  else if (section === 'preview' && quiz && isReady(quiz)) view = <><a className="crumb" href={link(after)}>{backLabel}</a><GamePlay title={quiz.title} questions={toGame(quiz)} seconds={quiz.seconds} onExit={() => go(after)} exitLabel="Stop" doneLabel={backLabel} /></>;
  else if (section === 'quizzes' || section === 'preview') view = <Quizzes data={data} act={act} kind="quiz" />;
  else if (section === 'olympiads') view = <Quizzes data={data} act={act} kind="olympiad" />;
  else if (section === 'profile') view = <Profile act={act} />;
  else if (section === 'teachers' && isOrg) view = <Teachers act={act} />;
  else if (section === 'students' && !isOrg) view = <Students data={data} act={act} />;
  else if (section === 'results') view = <Results data={data} />;
  else view = <Overview data={data} act={act} />;

  const here = quiz ? (quiz.kind === 'olympiad' ? 'olympiads' : 'quizzes') : section;
  return (
    <div className="panel">
      <aside>
        <a href="#/" aria-label="Osmoq home"><Logo /></a>
        <p className="whoami">{isOrg ? 'Organisation' : 'Teacher'}<strong>{me.name}</strong></p>
        <nav aria-label={isOrg ? 'Organisation panel' : 'Teacher panel'}>{NAV[role].map(([to, label, art]) => <a key={to} href={link(to)} aria-current={here === to ? 'page' : undefined}><Art file={art} />{label}</a>)}</nav>
        <div className="side-end"><button onClick={reset}>Reset demo</button><button onClick={() => { signOut(); location.hash = '#/login'; }}>Log out</button></div>
      </aside>
      <main>
        <p className={`demo ${saved ? '' : 'bad'}`} role={saved ? undefined : 'alert'}>{saved ? 'Demo: your work is saved only in this browser. Please don’t enter real children’s details.' : 'This browser couldn’t save your latest changes. Its storage may be full, so try removing a photo.'}</p>
        {view}
      </main>
      <div className="toast-area" role="status">{toast && <div className="toast">{toast.text}{toast.undo && <button onClick={() => { setData(toast.undo); setToast(null); }}>Undo</button>}</div>}</div>
    </div>
  );
}
