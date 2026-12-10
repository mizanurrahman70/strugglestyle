import Image from 'next/image';
import { LoginForm } from '@/components/login/LoginForm';

// The admin sign-in page (spec: admin-auth). It is reached by typing /login: no page of the site links to it.
// proxy.js adds the noindex and no-store headers; the metadata adds the matching meta tag.
export const metadata = { title: 'Sign in', robots: { index: false, follow: false, nocache: true } };

// The header is fixed, so the page starts below it (85px, 72px on phones). Photo on one side, the form on warm paper on the other. The photo is the site's own sewing-line picture
// (the same file and alt text as the Manufacturing page), so the caption says only what the picture shows.
export default function LoginPage() {
  return (
    <main className="grid min-h-svh grid-cols-[1.05fr_1fr] bg-soft pt-[85px] lt-900:grid-cols-1 phone:pt-[72px]">
      <figure className="relative m-0 min-h-0 overflow-hidden bg-green-900 lt-900:min-h-[220px]">
        <Image
          src="/images/sew-line.jpg"
          alt="Operators working on a clean, well-lit sewing line"
          fill
          priority
          sizes="(max-width: 900px) 100vw, 52vw"
          className="object-cover object-[30%_40%]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(30,25,21,0)_55%,rgba(30,25,21,.72)_100%)]"
        />
        <figcaption className="absolute right-6 bottom-8 left-[clamp(24px,4vw,56px)] text-[12px] font-semibold tracking-[.14em] text-white uppercase phone:left-4">
          Sewing line
        </figcaption>
      </figure>
      <section className="flex items-center px-[clamp(40px,7vw,112px)] py-14 lt-900:px-6 phone:px-4 phone:pb-28">
        <div className="w-full max-w-[400px]">
          <p className="m-0 mb-4 text-[12px] font-semibold tracking-[.14em] text-green-700 uppercase">Admin</p>
          <h1 className="m-0 mb-3 font-display text-[clamp(36px,4.4vw,52px)] leading-[1.04] font-medium tracking-[-.01em] text-text">
            Sign in
          </h1>
          <p className="m-0 mb-9 max-w-[34ch] text-[15px] leading-[1.55] text-muted">
            Use your admin account to edit the pages of this website.
          </p>
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
