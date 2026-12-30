// site.js — site metadata for Nunjucks templates (title, description, repository URL).
import { book } from '@quadriviumpress/eleventy-tools/book.js';

export default {
  title: 'College Physics',
  tagline: 'An Open Textbook (OpenStax)',
  description:
    'College Physics 2e and College Physics for AP® Courses 2e are algebra-based ' +
    'physics textbooks by OpenStax, covering mechanics, waves, thermodynamics, ' +
    'electricity and magnetism, optics, and modern physics.',
  keywords:
    'Physics, College Physics, Algebra-based, AP Physics, OpenStax',
  themeColor: '#3367D6',
  // Named in the attribution on every page.
  sourceTitle: 'College Physics 2e and College Physics for AP® Courses 2e',
  author: 'OpenStax',
  url: book.origin,
  // Absolute URL of the canonical deployment (origin + path prefix, no trailing
  // slash). Used for <link rel="canonical"> so every deployment (GitHub Pages,
  // Vercel) points search engines at the same copy.
  baseUrl: book.baseUrl,
  // GitHub repository URL for footer links and metadata.
  repositoryUrl: book.repositoryUrl,
};
