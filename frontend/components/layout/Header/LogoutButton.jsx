'use client';

import { useEffect, useState } from 'react';
import { pick } from '@/utils/pick';

// "Log out", shown only to a signed-in admin (spec: admin-auth). Visitors never call the API: the hint cookie
// `ss_admin` (set at login, holds no secret) says whether a session may exist, and /auth/me confirms it.
const hasHint = () => document.cookie.split('; ').some((c) => c === 'ss_admin=1');

export function LogoutButton({ variant, mobile = false }) {
  const [signedIn, setSignedIn] = useState(false);

  useEffect(() => {
    if (!hasHint()) return;
    let live = true;
    fetch('/cms/auth/me', { cache: 'no-store' })
      .then((res) => live && setSignedIn(res.ok))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, []);

  if (!signedIn) return null;

  async function logout() {
    await fetch('/cms/auth/logout', { method: 'POST', cache: 'no-store' }).catch(() => {});
    // A full load, so every page forgets the session.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination -- the whole page state must reset
    window.location.assign('/');
  }

  const base = 'cursor-pointer whitespace-nowrap rounded-[999px] border bg-transparent font-semibold [transition:background_.25s,color_.25s,border-color_.25s]';
  const className = mobile
    ? `${base} mt-3 flex h-[52px] w-full items-center justify-center border-green-800/30 font-head text-[15px] text-green-800 hover:bg-green-800/5`
    : `${base} inline-flex h-[44px] items-center justify-center px-5 text-[14px] ${pick(variant, {
        'home solid doc':
          'border-white/70 text-white hover:bg-white/10 group-data-[solid]/hdr:border-green-800/30 group-data-[solid]/hdr:text-green-800 group-data-[solid]/hdr:hover:bg-green-800/5',
        'article product': 'border-green-800/30 text-green-800 hover:bg-green-800/5',
      })}`;
  return (
    <button type="button" onClick={logout} className={className}>
      Log out
    </button>
  );
}
