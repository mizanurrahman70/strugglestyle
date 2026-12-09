import { StoryBack } from './StoryBack';

// Rich-text children: plain text or { text, bold }.
const renderChildren = (children) =>
  children.map((child, i) => (child.bold ? <strong key={i}>{child.text}</strong> : child.text));

// The article text, rendered from Strapi-style blocks (heading | paragraph), then the back link.
// Text is rendered as text only, never as markup.
export function StoryCopy({ body, backLabel }) {
  return (
    <article className="max-w-[620px] lt-800:max-w-[720px]">
      {body.map((block, i) =>
        block.type === 'heading' ? (
          <h2 key={i} className="mt-8 mb-3 text-[clamp(23px,2.1vw,30px)] first:mt-0 phone:mt-[26px] phone:first:mt-0">
            {renderChildren(block.children)}
          </h2>
        ) : (
          <p key={i} className="text-[16px] leading-[1.75] text-text [&+&]:mt-[14px]">
            {renderChildren(block.children)}
          </p>
        ),
      )}
      <StoryBack label={backLabel} />
    </article>
  );
}
