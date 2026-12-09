import {readFile,stat,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {resolve} from 'node:path';
import {writePages} from './render-pages.mjs';
import {pages, canonicalFor} from '../dist/routes.js';
const root=resolve(import.meta.dirname,'..');
await writePages();
for(const file of (await readdir(resolve(root,'dist'))).filter(file=>file.endsWith('.js'))) execFileSync(process.execPath,['--check',resolve(root,'dist',file)],{stdio:'inherit'});
for(const file of ['styles.css','assets/bath.jpg','assets/favicon.svg']) {
 const s=await stat(resolve(root,'dist',file));if(!s.size)throw Error('Empty asset: '+file);
}
for (const [route, page] of Object.entries(pages)) {
 const html = await readFile(resolve(root,'dist',page.file),'utf8');
 if (!html.includes(`href="${canonicalFor(route)}"`) || !/<h1[ >]/.test(html)) throw Error('Missing canonical or HTML heading: '+page.file);
 if (page.index && /name="robots" content="noindex/.test(html)) throw Error('Indexable page blocked: '+page.file);
 for (const match of html.matchAll(/(?:src|href|action)="([^"#]+)(?:#[^"]*)?"/g)) {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(match[1])) continue;
  await stat(resolve(root,'dist',match[1]));
 }
}
for(const file of await readdir(resolve(root,'dist'))) if(/\.(js|css|html)$/.test(file)) { const text=await readFile(resolve(root,'dist',file),'utf8'); if(/sk_live_|sk_test_|whsec_/.test(text))throw Error('Possible payment secret in public asset'); }
for(const file of ['server.mjs','security.mjs','store.mjs','setup-admin.mjs'])execFileSync(process.execPath,['--check',resolve(root,'api',file)],{stdio:'inherit'});
console.log('Build verified: public assets and VPS API JavaScript syntax checked.');
