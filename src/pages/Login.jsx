import { useState } from 'react';
import { useAuth } from '../auth.jsx';
import { Snow, Santa, Scene } from '../components/LoginArt.jsx';

export default function Login() {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [show, setShow] = useState(false);
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setErr('Enter a valid email');
    if (!password) return setErr('Enter your password');
    setBusy(true);
    try {
      await login(email, password);
    } catch (ex) {
      setErr(ex.message);
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <Snow />
      <Santa />
      <section className="hero">
        <Scene />
        <div className="hero-text">
          <h1>HMS Hospital</h1>
          <p>Caring for every patient, every day.</p>
        </div>
      </section>
      <section className="login-side">
        <form className="login-card" onSubmit={submit} noValidate>
          <div className="logo"><span className="cross" />HMS</div>
          <h2>Welcome back</h2>
          <p className="muted">Sign in to your account</p>
          <label>Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="username" />
          <label>Password</label>
          <div className="pw">
            <input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" />
            <button type="button" className="link" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
          </div>
          {err && <div className="error">{err}</div>}
          <button className="btn" disabled={busy}>{busy ? 'Signing in...' : 'Sign in'}</button>
          <p className="greet">Merry Christmas from the HMS team</p>
        </form>
      </section>
    </div>
  );
}