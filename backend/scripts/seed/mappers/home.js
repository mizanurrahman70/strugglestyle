// Turns the site's current content (frontend/data) into the props of each home section.
// Each result is exactly what the section's registry definition accepts: fields are picked one by one, so a
// new field in the data file never leaks in, and a renamed one shows up as a failing test.
import { image } from '../lib/images.js';

export const HOME_DATA_FILES = ['home', 'categories', 'swatches', 'manufacturing', 'certifications', 'brands'];

const pick = (source, keys) => Object.fromEntries(keys.map((key) => [key, source[key]]));

/** @param {Record<string, object>} data Result of loadData(HOME_DATA_FILES). */
export function homeProps({ home, categories, swatches, manufacturing, certifications, brands }) {
  const quote = home.quoteBand;
  return {
    hero: {
      slides: home.heroSlides.map((s) => ({
        label: s.label,
        titleLines: [...s.titleLines],
        text: s.text,
        image: image(s.image),
        mobileImage: image(s.mobileImage),
      })),
    },
    proofStats: { stats: home.proofStats.map((s) => pick(s, ['icon', 'value', 'label'])) },
    swatchStudio: { intro: pick(swatches.swatchesIntro, ['title', 'lead', 'note']) },
    // The process text belongs to Manufacturing; Home links to it (design D13), so this is the owner's content.
    processFlow: {
      intro: {
        ...pick(manufacturing.processIntro, ['title', 'lead', 'flowLabel', 'railLabel', 'gate', 'prev', 'next']),
        lanes: manufacturing.processIntro.lanes.map((l) => pick(l, ['title', 'team'])),
      },
    },
    // The categories text belongs to Products; Home links to it.
    categories: { intro: pick(categories.categoriesIntro, ['title', 'lead', 'clipTag']) },
    certifications: { intro: pick(certifications.certificationsIntro, ['title', 'lead', 'ariaLabel']) },
    brandsReach: { intro: pick(brands.reachIntro, ['title', 'lead', 'empty', 'ariaLabel']) },
    // The home page has always shown the four newest stories.
    latestNews: { intro: pick(home.latestIntro, ['title', 'lead']), count: 4 },
    quoteBand: {
      title: quote.title,
      text: quote.text,
      primary: pick(quote.primary, ['label', 'href']),
      secondary: { label: quote.secondary.label },
      listTitle: quote.listTitle,
      list: [...quote.list],
    },
  };
}
