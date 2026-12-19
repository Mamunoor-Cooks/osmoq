import { useEffect, useRef } from 'react';
import { Icon } from './Icons.jsx';

// Placeholder until the login page and its API are built.
export default function LoginDialog({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()} aria-labelledby="login-title">
      <div className="login">
        <h2 id="login-title">Accounts are coming soon</h2>
        <p>Students and teachers will each get their own login. Until then, everything on this page is open to try.</p>
        <div className="roles">
          <a href="#play" onClick={onClose}><Icon name="student" /><strong>I&apos;m a student</strong>Play a quiz now</a>
          <a href="#teachers" onClick={onClose}><Icon name="teacher" /><strong>I&apos;m a teacher</strong>Try the quiz designer</a>
        </div>
        <button className="btn ink" onClick={onClose}>Close</button>
      </div>
    </dialog>
  );
}
