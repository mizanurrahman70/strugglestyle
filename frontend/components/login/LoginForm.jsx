'use client';

import { useId, useState } from 'react';

const input =
  'w-full rounded-md border border-[#d8d2c4] bg-white px-3 py-2.5 text-[15px] text-text outline-none focus:border-green-700 focus:ring-2 focus:ring-green-700/20';

// Posts to the API through the site's /cms rewrite, so the session cookies stay on this site's origin.
export function LoginForm({ next }) {
  const id = useId();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setBusy(true);
    setError(null);
    try {
      const res = await fetch('/cms/auth/login', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ username: data.get('username'), password: data.get('password') }),
      });
      if (res.ok) {
        // A full navigation, so the proxy and the page both see the new cookies.
        window.location.assign(next);
        return;
      }
      const body = await res.json().catch(() => null);
      setError(res.status === 429 ? 'Too many attempts. Try again in a few minutes.' : (body?.error?.message ?? 'Sign-in failed. Try again.'));
    } catch {
      setError('Could not reach the server. Try again.');
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={`${id}-u`} className="mb-1 block text-[13px] font-medium text-text">Username</label>
      <input id={`${id}-u`} name="username" type="text" autoComplete="username" autoCapitalize="none" spellCheck={false} required className={input} />
      <label htmlFor={`${id}-p`} className="mt-4 mb-1 block text-[13px] font-medium text-text">Password</label>
      <input id={`${id}-p`} name="password" type="password" autoComplete="current-password" required className={input} />
      <p role="alert" className="mt-3 mb-0 min-h-[20px] text-[13px] text-[#b3261e]">{error}</p>
      <button
        type="submit"
        disabled={busy}
        className="mt-2 w-full cursor-pointer rounded-full bg-green-800 px-5 py-3 text-[15px] font-medium text-white hover:bg-green-700 disabled:cursor-wait disabled:opacity-70"
      >
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
