import { cp, lstat, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const ready = path.resolve(root, 'vercel', 'ready');
// Regenerate only this exact build-artifact folder, never the source or a symlink.
if (path.dirname(ready) !== path.join(root, 'vercel') || path.basename(ready) !== 'ready') throw Error('Unsafe artifact path');
if ((await lstat(path.dirname(ready))).isSymbolicLink()) throw Error('Artifact parent must not be a symlink');
try { if ((await lstat(ready)).isSymbolicLink()) throw Error('Artifact directory must not be a symlink'); }
catch (error) { if (error.code !== 'ENOENT') throw error; }

const build = spawnSync(process.execPath, [path.join(root, 'node_modules/astro/bin/astro.mjs'), 'build'], {
  cwd: root, stdio: 'inherit', env: { ...process.env, PUBLIC_INDEX_SITE: 'true' },
});
if (build.status !== 0) process.exit(build.status || 1);

const config = JSON.parse(await readFile(path.join(root, 'vercel.json'), 'utf8'));
await rm(ready, { recursive: true, force: true });
const output = path.join(ready, '.vercel', 'output');
await mkdir(output, { recursive: true });
await cp(path.join(root, 'dist'), path.join(output, 'static'), { recursive: true });
const headers = Object.fromEntries(config.headers[0].headers.map(header => [header.key, header.value]));
const directories = ['about', 'contact', 'resume', 'work', 'work/petsense', 'work/sawa', 'design-system'];
const routes = [
  { src: '^/(.*)$', headers, continue: true },
  ...config.redirects.map(rule => ({ src: '^' + rule.source.replaceAll('.', '\\.') + '$', headers: { Location: rule.destination }, status: 308 })),
  ...directories.map(directory => ({ src: `^/${directory}$`, headers: { Location: `/${directory}/` }, status: 308 })),
  { handle: 'filesystem' },
  { src: '^/$', dest: '/index.html' },
  ...directories.map(directory => ({ src: `^/${directory}/$`, dest: `/${directory}/index.html` })),
  { src: '^/.*$', dest: '/404.html', status: 404 },
];
await writeFile(path.join(output, 'config.json'), JSON.stringify({ version: 3, routes }, null, 2) + '\n');
await writeFile(path.join(ready, 'README.txt'), 'Prepared static portfolio. Nothing has been deployed.\nOwner command from this folder: vercel --prebuilt --prod\nSee ../README.md for instructions. Never upload .private or environment files.\n');
console.log(`Ready for the owner to deploy manually: ${ready}`);
console.log('No Vercel login, project creation, linking, upload or deployment was executed.');
