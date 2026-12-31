// Starts the production build and checks every page. Run after `npm run build`.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const port = 3459;
const base = `http://127.0.0.1:${port}`;
const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', port, '-H', '127.0.0.1'], { stdio: 'inherit' });
const get = (path) => fetch(base + path, { redirect: 'manual' });

try {
  for (let i = 0; i < 60; i++) {
    if (await get('/').then((r) => r.ok, () => false)) break;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  const internal = new Set();
  const titles = new Set();
  for (const prefix of ['', '/pt']) {
    for (const path of ['/', '/projects', '/experience', '/contact']) {
      const url = prefix && path === '/' ? prefix : prefix + path;
      const response = await get(url);
      const html = await response.text();
      assert.equal(response.status, 200, url);
      assert.equal(html.match(/<h1/g)?.length, 1, `${url} needs one h1`);
      assert.match(html, /property="og:image"/, url);
      titles.add(html.match(/<title>(.*?)<\/title>/)[1]);
      for (const [, href] of html.matchAll(/<a[^>]* href="(\/[^"]*)"/g)) internal.add(href);
    }
  }
  assert.equal(titles.size, 8, 'every page needs its own title');

  for (const href of [...internal, '/opengraph-image', '/sitemap.xml']) {
    const [path, id] = href.split('#');
    const response = await get(path);
    assert.equal(response.status, 200, href);
    if (id) assert.match(await response.text(), new RegExp(`id="${id}"`), href);
  }

  assert.equal((await get('/skills')).status, 308);
  assert.equal((await get('/missing')).status, 404);
  console.log(`8 pages and ${internal.size} internal links are fine`);
} finally {
  server.kill();
}
