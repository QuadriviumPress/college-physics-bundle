// Expected contents of the built site. The checks live in eleventy-tools.
import { verifyCnxml } from '@quadriviumpress/eleventy-tools/cnxml.js';

verifyCnxml({
  // Content pages in each volume.
  volumes: {
    'college-physics-2e': 283,
    'college-physics-ap-courses-2e': 283,
  },
  // Pages repeated in a later volume, which name the first copy as canonical.
  canonicals: 248,
  // Pages with a learning objectives box.
  abstracts: 1,
  spotChecks: [
    {
      page: 'college-physics-2e/1-introduction',
      name: 'chapter 1 opens with splash Figure 1.1',
      ok: html => html.includes('class="splash"') && html.includes('Figure 1.1'),
    },
    {
      page: 'college-physics-2e/1-2-physical-quantities-and-units',
      name: 'Example 1.1 in 1-2-physical-quantities-and-units',
      ok: html => html.includes('data-label="Example 1.1"'),
    },
  ],
});
