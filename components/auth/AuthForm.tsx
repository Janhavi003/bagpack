'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Brand from '@/components/Brand';
import { createAccount, signIn } from '@/lib/auth';
import { useAuth } from '@/hooks/useAuth';

interface AuthFormProps { mode: 'login' | 'signup'; }

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const { authenticated, ready } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isSignup = mode === 'signup';

  useEffect(() => {
    if (ready && authenticated) router.replace('/dashboard');
  }, [authenticated, ready, router]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) return setError('Username is required.');
    if (trimmed.length < 3) return setError('Username must be at least 3 characters.');
    if (password.length < 6) return setError('Password must be at least 6 characters.');
    if (isSignup && password !== confirmPassword) return setError("Passwords don't match.");

    setLoading(true);
    setError('');
    const result = isSignup ? await createAccount(trimmed, password) : await signIn(trimmed, password);
    if (!result.ok) { setError(result.error); setLoading(false); return; }
    router.replace('/dashboard');
  }

  return (
    <main className="auth-page">
      <div className="auth-card card">
        <Brand />
        <span className="eyebrow">{isSignup ? 'Get started' : 'Welcome back'}</span>
        <h1>{isSignup ? 'Create your Bagpack account.' : 'Sign in to Bagpack.'}</h1>
        <p className="muted">{isSignup ? 'Use a local username and password to keep your lists separate on this browser.' : 'Sign in to continue managing your packing lists.'}</p>
        <form onSubmit={submit} noValidate>
          <div className="field">
            <label htmlFor="username">Username</label>
            <input id="username" value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" autoFocus placeholder="Your username" aria-invalid={!!error} />
          </div>
          <div className="field">
            <label htmlFor="password">Password</label>
            <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={isSignup ? 'new-password' : 'current-password'} placeholder="At least 6 characters" />
          </div>
          {isSignup && <div className="field">
            <label htmlFor="confirm-password">Confirm password</label>
            <input id="confirm-password" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" placeholder="Repeat your password" />
          </div>}
          {error && <p className="error auth-error" role="alert">{error}</p>}
          <button type="submit" className="btn primary auth-submit" disabled={loading}>
            {loading ? 'Please wait…' : isSignup ? 'Create account' : 'Sign in'}
          </button>
        </form>
        <p className="auth-switch">{isSignup ? 'Already have an account?' : 'New to Bagpack?'} <Link href={isSignup ? '/login' : '/signup'}>{isSignup ? 'Sign in' : 'Create an account'}</Link></p>
      </div>
    </main>
  );
}
