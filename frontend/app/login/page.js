import { LoginForm } from '@/components/login/LoginForm';
import { safeNext } from '@/utils/adminSession';

// The admin sign-in page (spec: admin-auth). It is reached by typing /login: no page of the site links to it.
// proxy.js adds the noindex and no-store headers; the metadata adds the matching meta tag.
export const metadata = { title: 'Sign in', robots: { index: false, follow: false, nocache: true } };

export default async function LoginPage({ searchParams }) {
  const { next } = await searchParams;
  return (
    <main className="grid min-h-[70vh] place-items-center bg-soft px-4 py-16">
      <div className="w-full max-w-[380px] rounded-std border border-border bg-white p-7 shadow-card">
        <h1 className="m-0 mb-1 font-head text-[22px] font-semibold text-text">Sign in</h1>
        <p className="m-0 mb-5 text-[14px] text-muted">Use your admin account to edit the website.</p>
        <LoginForm next={safeNext(next)} />
      </div>
    </main>
  );
}
