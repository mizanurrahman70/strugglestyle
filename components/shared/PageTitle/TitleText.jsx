// A title that is a plain string or a list of parts ({ text, em }), where `em` words are emphasised.
export function TitleText({ title, emClass }) {
  if (typeof title === 'string') return title;
  return title.map((part, i) =>
    part.em ? (
      <em key={i} className={emClass}>
        {part.text}
      </em>
    ) : (
      part.text
    ),
  );
}
