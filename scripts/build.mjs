// Bundles src/ into room.js and writes the single-file shareable copy.
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', outfile: 'room.js', loader: { '.jpg': 'dataurl' }, legalComments: 'eof' });
const read = f => readFile(f, 'utf8'), data = async (f, type) => `data:${type};base64,${(await readFile(f)).toString('base64')}`;
let css = await read('styles.css'), html = await read('index.html');
const js = (await read('room.js')).replaceAll('</script', '<\\/script');
for (const f of ['anek-latin', 'kalam']) css = css.replace(`url(fonts/${f}.woff2)`, `url(${await data(`fonts/${f}.woff2`, 'font/woff2')})`);
const pdf = await data('Adithyan M.pdf', 'application/pdf');
html = html.replace(/ *<link rel="preload"[^>]*>\n/, '').replace('<link rel="stylesheet" href="styles.css">', () => `<style>${css}</style>`)
  .replace(/ *<script src="room.js" defer><\/script>\n/, '').replaceAll('href="Adithyan%20M.pdf"', () => `href="${pdf}"`).replace('</body>', () => `<script>${js}</script>\n</body>`);
await writeFile('Adithyan M Portfolio (Standalone).html', html);
console.log(`room.js ${(js.length / 1024).toFixed(0)} KB, standalone ${(html.length / 1024).toFixed(0)} KB`);
