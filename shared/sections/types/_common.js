// Pieces shared by section definitions.
import { f } from '../src/fields.js';

/** Placeholder picture for new slides and items, an image that ships with the site. */
export const PLACEHOLDER_IMAGE = Object.freeze({ url: '/images/heros/finished-garments.webp', alt: '' });

export const heading = (o = {}) => f.text({ label: 'Heading', required: true, max: 120, ...o });
export const intro = (o = {}) => f.textarea({ label: 'Intro text', required: true, max: 600, ...o });
