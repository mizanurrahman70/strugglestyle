import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { StoryCopy } from './StoryCopy';
import { StoryFigure } from './StoryFigure';
import { storyClasses as c } from './classes';

// One news story: the title band (tag, date, title, lead), then the photo beside the article text.
export function StoryArticle({ story, backLabel }) {
  return (
    <>
      <PageTitle
        variant="article"
        title={story.title}
        lead={story.lead}
        titleId="story-title"
        eyebrow={{ tag: story.tag, date: story.date, dateLabel: story.dateLabel }}
        reveal={false}
      />
      <section className={c.section}>
        <div className={c.grid}>
          <StoryFigure figure={story.figure} />
          <StoryCopy body={story.body} backLabel={backLabel} />
        </div>
      </section>
    </>
  );
}
