// Preview builds only: rewrites root-relative asset URLs (/_astro/..., /projects/...)
// to relative ones, so optimized images also work when the site is opened from files.
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'dist-preview';
const walk = (d, ext = '.html') => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(path.join(d, e.name), ext) : e.name.endsWith(ext) ? [path.join(d, e.name)] : []);

// Stylesheets live in assets/ next to the fonts they reference: make url(/assets/x) relative.
for (const file of walk(path.join(dir, 'assets'), '.css')) {
  const css = fs.readFileSync(file, 'utf8');
  const out = css.replace(/url\(\s*(["']?)\/assets\//g, 'url($1./');
  if (out !== css) fs.writeFileSync(file, out);
}

for (const file of walk(dir)) {
  const html = fs.readFileSync(file, 'utf8');
  const base = html.match(/<base href="([^"]*)"/)?.[1] ?? '';
  // depth of the folder the links resolve from (the <base> folder if one is set)
  const from = path.posix.normalize(path.posix.join(path.relative(dir, path.dirname(file)).split(path.sep).join('/'), base));
  const up = from === '.' ? '' : '../'.repeat(from.split('/').filter(Boolean).length);
  const out = html.replace(/(src|href|srcset|content)="\/(_astro|assets|projects)\//g, `$1="${up}$2/`)
                  .replace(/(href)="\/(favicon\.ico|favicon\.svg|apple-touch-icon\.png|site\.webmanifest)"/g, `$1="${up}$2"`)
                  .replace(/, \/(_astro|assets)\//g, `, ${up}$1/`);
  if (out !== html) fs.writeFileSync(file, out);
}
console.log('preview asset paths fixed');
