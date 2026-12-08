// "Not found" / error message block. Styled like the legacy article "story not found" panel
// (legacy/article.html .story-not-found): 150px top for the fixed header, 780px measure.
export function NotFoundMessage({ title, text, children }) {
  return (
    <section className="wrap max-w-[780px] px-8 pt-[150px] pb-24 phone:px-4 phone:pt-32 phone:pb-20">
      <h1 className="mb-[14px] text-[clamp(32px,3.6vw,48px)]">{title}</h1>
      <p className="mb-6 text-[18px] text-muted">{text}</p>
      {children}
    </section>
  );
}
