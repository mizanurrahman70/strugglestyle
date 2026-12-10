'use client';

import { useEffect, useState } from 'react';

// True while a signed-in admin is looking at the page (spec: admin-auth, inline-page-editor). Visitors never call the API:
// the hint cookie `ss_admin` (set at login, holds no secret) says whether a session may exist, and /auth/me confirms it.
// One check per page load is shared by everything that asks (the Edit button and Log out).
let check = null;

const hasHint = () => document.cookie.split('; ').includes('ss_admin=1');

function checkSession() {
  check ??= fetch('/cms/auth/me', { cache: 'no-store' }).then(
    (res) => res.ok,
    () => false,
  );
  return check;
}

export function useIsAdmin() {
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    if (!hasHint()) return;
    let live = true;
    checkSession().then((ok) => live && setIsAdmin(ok));
    return () => {
      live = false;
    };
  }, []);
  return isAdmin;
}
