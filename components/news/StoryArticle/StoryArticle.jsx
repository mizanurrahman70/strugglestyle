import { PageTitle } from '@/components/shared/PageTitle/PageTitle';
import { StoryCopy } from './StoryCopy';
import { StoryFigure } from './StoryFigure';

// One news story: the title band (tag, date, title, lead), then the photo beside the article text.
// Article body (legacy .story-section, .story-grid, .story-figure, .story-copy, .story-back).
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
      <section className="pt-[72px] pb-28 phone:pt-14 phone:pb-20">
        <div className="wrap mx-auto grid max-w-[1120px] grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] items-start gap-[clamp(36px,6vw,88px)] lt-800:grid-cols-[1fr] lt-800:gap-8 phone:gap-[26px]">
          <StoryFigure figure={story.figure} />
          <StoryCopy body={story.body} backLabel={backLabel} />
        </div>
      </section>
    </>
  );
}
