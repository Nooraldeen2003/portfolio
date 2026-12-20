import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const output = path.join(root, 'vercel/ready/.vercel/output');
const staticRoot = path.join(output, 'static');
const config = JSON.parse(await readFile(path.join(output, 'config.json'), 'utf8'));
assert.equal(config.version, 3);
async function walk(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    assert(!entry.isSymbolicLink(), 'No symlinks in deploy output');
    const relative = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await walk(path.join(directory, entry.name), relative + '/'));
    else files.push(relative);
  }
  return files;
}
const files = new Set(await walk(staticRoot));
assert([...files].every(file => !/(^|\/)(\.private|\.env|node_modules|src|tests|\.git)(\/|$)/.test(file)));
assert([...files].every(file => !/\.(astro|ts|sql|cs|map|md|log)$/i.test(file)));
for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = await readFile(path.join(staticRoot, file), 'utf8');
  const internal = file === '404.html' || file.startsWith('design-system/');
  assert(html.includes(`name="robots" content="${internal ? 'noindex, nofollow' : 'index, follow'}"`), file + ' robots policy');
  for (const match of html.matchAll(/\b(?:src|href|data)="(\/[^"?#]*)/g)) {
    const resource = decodeURIComponent(match[1]).replace(/^\//, '');
    assert(files.has(resource) || files.has(resource + 'index.html'), `${file} missing ${resource}`);
  }
}
assert((await readFile(path.join(staticRoot, 'robots.txt'), 'utf8')).includes('Allow: /'));

function resolveRoute(url) {
  const name = url.replace(/^\//, '');
  for (const route of config.routes) {
    if (route.handle === 'filesystem') { if (files.has(name)) return { status: 200, file: name }; continue; }
    const match = new RegExp(route.src).exec(url);
    if (!match) continue;
    if (route.continue) continue;
    if (route.status >= 300 && route.status < 400) return { status: route.status, location: route.headers.Location };
    if (route.dest) {
      const destination = route.dest.replace(/^\//, '');
      assert(files.has(destination), `Missing routed file: ${destination}`);
      return { status: route.status || 200, file: destination };
    }
  }
  throw Error('Unresolved route ' + url);
}
for (const route of ['/', '/about/', '/contact/', '/resume/', '/work/', '/work/petsense/', '/work/sawa/']) assert.equal(resolveRoute(route).status, 200, route);
assert.deepEqual(resolveRoute('/about'), { status: 308, location: '/about/' });
assert.deepEqual(resolveRoute('/projects.html'), { status: 308, location: '/work/' });
assert.deepEqual(resolveRoute('/certificates.html'), { status: 308, location: '/about/#azure-cert-title' });
assert.equal(resolveRoute('/not-a-real-page/').status, 404);
assert(files.has('docs/Nooraldeen_Alnasarat_Resume.pdf'));
assert((await readFile(path.join(staticRoot, 'docs/Nooraldeen_Alnasarat_Resume.pdf'))).equals(await readFile(path.join(root, 'public/docs/Nooraldeen_Alnasarat_Resume.pdf'))), 'Resume bytes unchanged in the release');
assert(config.routes[0].headers['X-Content-Type-Options'] === 'nosniff');
console.log(`PASS: ${files.size} deploy files, all HTML references, production/preview indexing boundaries, legacy redirects, direct routes, PDF, security headers and custom 404.`);
console.log('These are local artifact checks; no deployment was created. Verify the live host after the owner deploys.');
