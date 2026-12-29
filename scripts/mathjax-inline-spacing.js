/* global hexo */

'use strict';

// MathJax 4 splits inline formulas at operators and puts the space between the
// parts in <mjx-break>. hexo-filter-mathjax ships no style for it, so the space is lost.
const sizes = { 1: 0.111, 2: 0.167, 3: 0.222, 4: 0.278, 5: 0.333 };
const css = Object.entries(sizes)
  .map(([size, width]) => `mjx-break[size="${size}"]{display:inline-block;width:${width}em}`)
  .join('');

hexo.extend.injector.register('head_end', `<style>${css}</style>`);
