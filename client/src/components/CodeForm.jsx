import { useState } from 'react';

export default function CodeForm({ id, start = '' }) {
  const [code, setCode] = useState(start);
  return (
    <form className="code-form" onSubmit={(e) => { e.preventDefault(); if (code.length === 6) location.hash = `#/join/${code}`; }}>
      <label htmlFor={id}>Got a quiz code?</label>
      <div><input id={id} inputMode="numeric" autoComplete="off" placeholder="6 numbers" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} /><button className="btn sun-b" disabled={code.length < 6}>Join</button></div>
    </form>
  );
}
