/* global hexo */

'use strict';

// The theme's autoCanonical helper lowercases the path, but the generated URLs are
// case-sensitive, so /Pips-Pond/ pointed search engines at /pips-pond/, a 404.
// Registered in before_generate so it always replaces the theme's version.
hexo.extend.filter.register('before_generate', () => {
  hexo.extend.helper.register('autoCanonical', (config, page) => {
    const base = config.url.replace(/\/*$/, '/');
    const path = page.canonical_path.replace(/index\.html$/, '');
    return `<link rel="canonical" href="${encodeURI(decodeURI(base + path))}"/>`;
  });
});
