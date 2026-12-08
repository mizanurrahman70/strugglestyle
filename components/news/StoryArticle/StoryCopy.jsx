import { StoryBack } from './StoryBack';
import { storyClasses as c } from './classes';

// Rich-text children: plain text or { text, bold }.
const renderChildren = (children) =>
  children.map((child, i) => (child.bold ? <strong key={i}>{child.text}</strong> : child.text));

// The article text, rendered from Strapi-style blocks (heading | paragraph), then the back link.
// Text is rendered as text only, never as markup.
export function StoryCopy({ body, backLabel }) {
  return (
    <article className={c.copy}>
      {body.map((block, i) =>
        block.type === 'heading' ? (
          <h2 key={i} className={c.heading}>
            {renderChildren(block.children)}
          </h2>
        ) : (
          <p key={i} className={c.paragraph}>
            {renderChildren(block.children)}
          </p>
        ),
      )}
      <StoryBack label={backLabel} />
    </article>
  );
}
