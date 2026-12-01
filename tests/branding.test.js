import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
const brand='BBXNexus EXIM Calc';
const slug='bbxnexus-exim-calc';
const offline='BBXNexus_EXIM_Calc_Offline.html';
test('public brand appears in page title, header and footer in both distributions',()=>{
  for(const f of ['index.html',offline]){const html=read(f);assert.ok(html.includes(`<title>${brand}</title>`));assert.ok(html.includes(`class="brand">${brand}</span>`));assert.ok(html.includes(`data-t="footer">${brand}`));}
  assert.ok(read('src/ui.js').includes(`footer:'${brand} ·`));
});
test('repository slug and offline artifact agree across package, docs and CI',()=>{
  assert.equal(JSON.parse(read('package.json')).name,slug);
  assert.ok(read('docs/HISTORICAL_RELEASE.md').includes(`https://github.com/YOUR_USERNAME/${slug}.git`));
  assert.ok(read('docs/HISTORICAL_RELEASE.md').includes(`git commit -m "Release ${brand} v0.2.0"`));
  for(const f of ['README.md','build-standalone.mjs','.github/workflows/test.yml','tests/standalone.test.js'])assert.ok(read(f).includes(offline),f);
});
