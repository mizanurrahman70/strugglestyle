// Sustainability page service. Reads data/sustainability.js.
import 'server-only';
import { cache } from 'react';
import * as local from '../../data/sustainability.js';

export const getSustainability = cache(async () => ({ intro: local.sustainabilityIntro, sections: local.sustainabilitySections, cta: local.sustainabilityCta }));
