'use client';

import { createContext, useContext } from 'react';

// The builder's wording (the productBuilder section's `text` group): headings, field labels, button text.
// ProductBuilder provides it; every part of the builder reads it here instead of having it passed down.
export const BuilderText = createContext(null);

export function useBuilderText() {
  const text = useContext(BuilderText);
  if (!text) throw new Error('useBuilderText(): render inside <ProductBuilder text={...}>');
  return text;
}

// Editor links (CMS page only): the path of the active collection tab in the productBuilder section, such as
// `collections[1]`. Builder elements name the field they show with `data-field`, so a click opens that field in the
// side panel and focusing the field outlines them (components/editor/fieldPaths.js). Null on the local-data page.
export const BuilderFields = createContext(null);

/**
 * `field('garments[2].label')` -> the data-field attribute for a field of the active tab; `wording('orderTitle')`
 * for one of the section's wording fields. Both give no attribute without a tab path.
 */
export function useFieldPaths() {
  const base = useContext(BuilderFields);
  return {
    field: (rel) => (base ? { 'data-field': `${base}.${rel}` } : {}),
    wording: (key) => (base ? { 'data-field': `text.${key}` } : {}),
  };
}
