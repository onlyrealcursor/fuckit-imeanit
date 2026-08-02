// Wraps design-compiler.html (an Artifact fragment: <title> + <style> + body
// markup, no document shell) into a standalone index.html for static hosting.
//
//   node build.mjs
//
// The Artifact host supplies the doctype, head and a minimal CSS reset at
// publish time. A static host does not, so we add an equivalent here. Keeping
// this as a build step means the deployed page and the published Artifact can
// never drift apart.

import { readFileSync, writeFileSync } from 'node:fs';

const SRC = 'design-compiler.html';
const OUT = 'index.html';

const fragment = readFileSync(SRC, 'utf8');

const title = fragment.match(/<title>([\s\S]*?)<\/title>/)?.[1]?.trim();
const style = fragment.match(/<style>([\s\S]*?)<\/style>/)?.[1];
const body = fragment.split('</style>').slice(1).join('</style>').trim();

if (!title || !style || !body) {
  throw new Error(`${SRC} is not in the expected <title> + <style> + markup shape`);
}

const description =
  'A build manual that reframes the v0 / Lovable / Claude Design / Claude Code ' +
  'workflow as a compiler with one shared design system, and grounds its ship ' +
  'gate in computed-style measurements taken from six live products.';

// Matches the reset the Artifact host applies, so the two render identically.
const reset = `
  *, *::before, *::after { box-sizing: border-box; }
  * { margin: 0; }
  html { -moz-text-size-adjust: none; -webkit-text-size-adjust: none; text-size-adjust: none; }
  img, picture, video, canvas, svg { display: block; max-width: 100%; }
  input, button, textarea, select { font: inherit; }
  p, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }
  @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
`;

// The Artifact host ships a theme toggle; a static page has to bring its own.
// The stylesheet already defines :root[data-theme="light"|"dark"], so this only
// needs to stamp the attribute.
const toggleCss = `
  .theme-toggle {
    font-family: var(--mono); font-size: .6875rem; letter-spacing: .13em;
    text-transform: uppercase; color: var(--ink-3);
    background: none; border: 1px solid var(--rule); border-radius: 2px;
    padding: .15rem .5rem; cursor: pointer;
  }
  .theme-toggle:hover { color: var(--accent); border-color: var(--accent); }
  .theme-toggle:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
  kbd {
    font-family: var(--mono); font-size: .8125em; background: var(--sunken);
    border: 1px solid var(--rule); border-radius: 3px; padding: .05em .3em;
  }
`;

const toggleJs = `
(function () {
  var root = document.documentElement;
  var KEY = 'design-compiler-theme';
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);

  function current() {
    return root.getAttribute('data-theme') ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('theme-toggle');
    if (!btn) return;
    function label() {
      var next = current() === 'dark' ? 'light' : 'dark';
      btn.textContent = next;
      btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    }
    label();
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      label();
    });
  });
})();
`.trim();

// Inject the toggle button into the masthead stamp row.
const bodyWithToggle = body.replace(
  /(<span>Scope: <b>B2B SaaS<\/b><\/span>)/,
  '$1\n    <button type="button" id="theme-toggle" class="theme-toggle">dark</button>'
);

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="color-scheme" content="light dark">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="article">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%E2%9A%99%EF%B8%8F%3C/text%3E%3C/svg%3E">
<style>${reset}${style}${toggleCss}</style>
<script>${toggleJs}</script>
</head>
<body>
${bodyWithToggle}
</body>
</html>
`;

writeFileSync(OUT, html);
console.log(`${OUT} written — ${(html.length / 1024).toFixed(1)} KB`);
