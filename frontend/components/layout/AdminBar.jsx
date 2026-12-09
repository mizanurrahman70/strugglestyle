'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

// The "Edit this page" button (spec: inline-page-editor). It opens the editor at `/edit` + the current path
// (home is `/edit`). For now it shows when NEXT_PUBLIC_ADMIN_BAR=always; the login check replaces that in task 8.1.
export function AdminBar() {
  const pathname = usePathname();
  if (process.env.NEXT_PUBLIC_ADMIN_BAR !== 'always' || pathname.startsWith('/edit')) return null;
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
