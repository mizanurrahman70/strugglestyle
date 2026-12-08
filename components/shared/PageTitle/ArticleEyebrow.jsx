// Category tag and publication date above an article title.
export function ArticleEyebrow({ tag, date, dateLabel, classes }) {
  return (
    <div className={classes.eyebrow}>
      <span className={classes.tag}>{tag}</span>
      <time className={classes.time} dateTime={date}>
        {dateLabel}
      </time>
    </div>
  );
}
