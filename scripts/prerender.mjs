import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { projectsData } from '../src/data/projectsData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');
const distDir = path.resolve(rootDir, 'dist');
const serverDir = path.resolve(distDir, 'server');

const SITE_URL = 'https://fernandodelvalle.dev';

const routes = [
  '/',
  '/contact',
  '/infrastructure',
  ...projectsData.map((p) => `/project/${p.key}`),
];

async function prerender() {
  const template = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf-8');
  const serverEntryUrl = pathToFileURL(path.resolve(serverDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const route of routes) {
    const appHtml = render(route);
    const fullUrl = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`;

    const html = template
      .replace('<!--app-html-->', appHtml)
      .replace(
        /<link rel="canonical" href="[^"]*" \/>/,
        `<link rel="canonical" href="${fullUrl}" />`
      )
      .replace(
        /<meta property="og:url" content="[^"]*" \/>/,
        `<meta property="og:url" content="${fullUrl}" />`
      );

    const outPath =
      route === '/'
        ? path.resolve(distDir, 'index.html')
        : path.resolve(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
    console.log(`Prerendered: ${route}`);
  }

  fs.rmSync(serverDir, { recursive: true, force: true });
  console.log(`Done! Prerendered ${routes.length} routes.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
