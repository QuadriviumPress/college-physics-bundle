import { addReader } from '@quadriviumpress/eleventy-reader';
import { configureBook } from '@quadriviumpress/eleventy-tools/config.js';

export default function (eleventyConfig) {
  addReader(eleventyConfig, 'cnxml');
  return configureBook(eleventyConfig, {
    // _data/book.js reads the CNXML from the source/ submodule.
    watch: ['./source/modules/', './source/collections/', './lib/'],
    // The glob skips .DS_Store and a few extensionless files present upstream.
    passthrough: { 'source/media/*.{jpg,jpeg,png}': 'media', 'source/cover': 'cover' },
  });
}
