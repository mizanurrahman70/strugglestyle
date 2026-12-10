'use client';

import { useId, useState } from 'react';

// Underlined fields on the paper background: no boxes, so the form reads as part of the page.
const input =
  'w-full rounded-none font-[inherit] border-0 border-b border-rule bg-transparent px-0 pt-1 pb-3 text-[17px] text-text outline-none [transition:border-color_.25s,box-shadow_.25s] focus:border-green-700 focus:shadow-[0_1px_0_0_var(--color-green-700)]';
const label = 'mb-1 block text-[12px] font-semibold tracking-[.08em] text-muted uppercase';

// Posts to the API through the site's /cms rewrite, so the session cookies stay on this site's origin.
export function LoginForm() {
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
        // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- the whole page state must reset
        window.location.assign('/');
        return;
      }
      const body = await res.json().catch(() => null);
      setError(
        res.status === 429
          ? 'Too many attempts. Try again in a few minutes.'
          : (body?.error?.message ?? 'Sign-in failed. Try again.'),
      );
    } catch {
      setError('Could not reach the server. Try again.');
    }
    setBusy(false);
  }

  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor={`${id}-u`} className={label}>
        Username
      </label>
      <input
        id={`${id}-u`}
        name="username"
        type="text"
        autoComplete="username"
        autoCapitalize="none"
        spellCheck={false}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-e`}
        className={error ? input.replace('border-rule', 'border-error') : input}
      />
      <label htmlFor={`${id}-p`} className={`${label} mt-8`}>
        Password
      </label>
      <input
        id={`${id}-p`}
        name="password"
        type="password"
        autoComplete="current-password"
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={`${id}-e`}
        className={error ? input.replace('border-rule', 'border-error') : input}
      />
      <p id={`${id}-e`} role="alert" className="mt-4 mb-0 min-h-[22px] text-[14px] text-error">
        {error}
      </p>
      <button
        type="submit"
        disabled={busy}
        className="mt-3 inline-flex h-[52px] w-full cursor-pointer items-center justify-center gap-[10px] rounded-[999px] border-0 bg-[linear-gradient(180deg,#D6B262,#C49B45)] px-6 text-[15px] font-semibold whitespace-nowrap text-green-900 [transition:box-shadow_.25s,transform_.25s_var(--ease)] hover:shadow-[0_10px_24px_-10px_rgba(140,107,39,.6)] disabled:cursor-wait disabled:opacity-70"
      >
        {busy ? 'Signing in…' : 'Sign in'}
      </button>
    </form>
  );
}
