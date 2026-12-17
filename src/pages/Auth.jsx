import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useShop } from '../store.jsx';

const valid = (e) => /\S+@\S+\.\S+/.test(e);
const nameFromEmail = (e) => e.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

function Field({ label, error, children }) {
  return <div className="field"><label>{label}</label>{children}{error && <div className="err">{error}</div>}</div>;
}

export function Login() {
  const { login } = useShop();
  const nav = useNavigate();
  const loc = useLocation();
  const [f, setF] = useState({ email: '', password: '', remember: false });
  const [show, setShow] = useState(false);
  const [err, setErr] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!valid(f.email)) er.email = 'Enter a valid email address.';
    if (f.password.length < 6) er.password = 'Password must be at least 6 characters.';
    setErr(er);
    if (Object.keys(er).length) return;
    login(nameFromEmail(f.email), f.email);
    nav(loc.state?.from || '/account');
  };
  return (
    <div className="box">
      <h1>Welcome Back</h1>
      <p className="sub">Sign in to your ShopEase account to continue shopping.</p>
      <form onSubmit={submit} noValidate>
        <Field label="Email Address" error={err.email}>
          <input value={f.email} placeholder="clara@example.com" onChange={(e) => setF({ ...f, email: e.target.value })} />
        </Field>
        <Field label="Password" error={err.password}>
          <div style={{ position: 'relative' }}>
            <input type={show ? 'text' : 'password'} placeholder="Enter your password" value={f.password}
              onChange={(e) => setF({ ...f, password: e.target.value })} />
            <button type="button" onClick={() => setShow(!show)} style={{ position: 'absolute', right: 10, top: 10, border: 0, background: 'none', cursor: 'pointer' }}>{show ? 'Hide' : 'Show'}</button>
          </div>
        </Field>
        <div className="links">
          <label><input type="checkbox" checked={f.remember} onChange={(e) => setF({ ...f, remember: e.target.checked })} /> Remember Me</label>
          <Link to="/forgot-password">Forgot Password?</Link>
        </div>
        <button className="btn-dark block" type="submit">Sign In</button>
      </form>
      <p className="foot">Don't have an account? <Link to="/signup">Create Account</Link></p>
    </div>
  );
}

export function SignUp() {
  const { signup } = useShop();
  const nav = useNavigate();
  const [f, setF] = useState({ name: '', email: '', password: '', confirm: '', terms: false });
  const [err, setErr] = useState({});
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = 'Please enter your full name.';
    if (!valid(f.email)) er.email = 'Enter a valid email address.';
    if (f.password.length < 8) er.password = 'Minimum 8 characters.';
    if (f.confirm !== f.password) er.confirm = 'Passwords do not match.';
    if (!f.terms) er.terms = 'Please accept the terms to continue.';
    setErr(er);
    if (Object.keys(er).length) return;
    signup(f.name.trim(), f.email);
    nav('/account');
  };
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="box">
      <h1>Create Your Account</h1>
      <p className="sub">Register in moments to unlock member privileges.</p>
      <form onSubmit={submit} noValidate>
        <Field label="Full Name" error={err.name}><input placeholder="Clara Bennett" value={f.name} onChange={set('name')} /></Field>
        <Field label="Email Address" error={err.email}><input placeholder="clara@example.com" value={f.email} onChange={set('email')} /></Field>
        <Field label="Password" error={err.password}><input type="password" placeholder="Minimum 8 characters" value={f.password} onChange={set('password')} /></Field>
        <Field label="Confirm Password" error={err.confirm}><input type="password" placeholder="Re-enter your password" value={f.confirm} onChange={set('confirm')} /></Field>
        <label className="small" style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
          <input type="checkbox" checked={f.terms} onChange={(e) => setF({ ...f, terms: e.target.checked })} />
          I agree to ShopEase's <Link to="/policy/terms" style={{ textDecoration: 'underline' }}>Terms &amp; Conditions</Link> and <Link to="/policy/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>.
        </label>
        {err.terms && <div className="err small" style={{ color: 'var(--red)', marginBottom: 10 }}>{err.terms}</div>}
        <button className="btn-dark block" type="submit" style={{ marginTop: 14 }}>Create Account</button>
      </form>
      <p className="foot">Already have an account? <Link to="/login">Sign In</Link></p>
    </div>
  );
}

export function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [err, setErr] = useState('');
  const [sent, setSent] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!valid(email)) return setErr('Enter a valid email address.');
    setErr(''); setSent(true);
  };
  return (
    <div className="reset-wrap">
      <div className="reset-card">
        <Link to="/" className="logo"><span className="logo-mark">S</span>ShopEase</Link>
        <div className="big-ico">↺</div>
        <h1 style={{ fontSize: 36 }}>Reset Your Password</h1>
        <p>Enter the email associated with your ShopEase account and we will send a secure reset link.</p>
        {sent ? (
          <div className="notice" style={{ marginTop: 24 }}>If an account exists for <b>{email}</b>, a reset link is on its way.</div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="field"><label>Email Address</label>
              <input placeholder="clara@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              {err && <div className="err">{err}</div>}</div>
            <button className="btn-dark block" type="submit">Send Reset Link</button>
          </form>
        )}
        <Link to="/login" className="foot">← Back to Sign In</Link>
      </div>
    </div>
  );
}
