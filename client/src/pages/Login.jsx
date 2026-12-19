import { useState } from 'react';
import CodeForm from '../components/CodeForm.jsx';
import { Art } from '../components/Icons.jsx';
import SiteHeader from '../components/SiteHeader.jsx';
import { DEMO_LOGIN, signIn } from '../lib/store.js';

const ROLES = [['teacher', 'Teacher', 'teacher'], ['org', 'Organisation', 'school'], ['student', 'Student', 'student']];

export default function Login({ start = 'teacher' }) {
  const [role, setRole] = useState(start);
  const [email, setEmail] = useState(DEMO_LOGIN[start].email);
  const [password, setPassword] = useState(DEMO_LOGIN[start].password);
  const [error, setError] = useState('');

  const submit = (e) => {
    e.preventDefault();
    if (signIn(role, email, password)) {
      if (location.hash === `#/${role}`) dispatchEvent(new HashChangeEvent('hashchange')); // already at this address
      else location.hash = `#/${role}`;
    }
    else setError('This demo only accepts the demo login. Please don’t enter a real password.');
  };
  const choose = (r) => { setRole(r); setError(''); if (DEMO_LOGIN[r]) { setEmail(DEMO_LOGIN[r].email); setPassword(DEMO_LOGIN[r].password); } };

  return (
    <div className="login-page">
      <SiteHeader />
      <main className="wrap login-in">
        <Art file={ROLES.find(([r]) => r === role)[2]} className="login-art" />
        <div className="login-card">
          <h1>Log in</h1>
          <div className="seg wide" role="group" aria-label="I am a">
            {ROLES.map(([r, label]) => <button key={r} aria-pressed={role === r} onClick={() => choose(r)}>{label}</button>)}
          </div>
          {role !== 'student' ? (
            <form onSubmit={submit}>
              <label htmlFor="login-email">Email</label>
              <input id="login-email" type="email" autoComplete="off" required value={email} onChange={(e) => setEmail(e.target.value)} />
              <label htmlFor="login-password">Password</label>
              <input id="login-password" type="password" autoComplete="off" required value={password} onChange={(e) => setPassword(e.target.value)} />
              {error && <p className="error" role="alert">{error} <button type="button" className="link" onClick={() => choose(role)}>Use the demo login</button></p>}
              <button className="btn ink">{role === 'org' ? 'Open the organisation panel' : 'Open the teacher panel'}</button>
              <p>{role === 'org' ? 'For schools, clubs and companies. Run Olympiads and bring your teachers together.' : 'For teachers working alone or within an organisation.'}</p>
              <p className="note">This is a demo, so the login is filled in for you. Nothing you type is sent anywhere.</p>
            </form>
          ) : (
<div className="soon"><p>Type the code your teacher gave you, pick a nickname and play. You don’t need an email.</p><CodeForm id="login-code" /><a href="#/olympiads">Browse open Olympiads</a></div>
          )}
        </div>
      </main>
    </div>
  );
}
