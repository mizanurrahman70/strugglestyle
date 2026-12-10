'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIsAdmin } from '@/hooks/useIsAdmin';

// The "Edit this page" button (spec: inline-page-editor). Only a signed-in admin sees it. It opens the editor at
// `/edit` + the current path (home is `/edit`), and stays out of the editor, the admin area and the login page.
export function AdminBar() {
  const pathname = usePathname();
  const isAdmin = useIsAdmin();
  if (!isAdmin || /^\/(edit|admin|login)(\/|$)/.test(pathname)) return null;
  const href = pathname === '/' ? '/edit' : `/edit${pathname}`;
  return (
    <Link
      href={href}
      prefetch={false}
      className="fixed right-4 bottom-4 z-[9999] rounded-full bg-green-800 px-5 py-3 text-[15px] font-medium text-white shadow-[0_8px_24px_rgba(0,0,0,.25)] hover:bg-green-700"
    >
      Edit this page
    </Link>
  );
}
