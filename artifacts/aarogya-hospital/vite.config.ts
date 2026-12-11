import path from 'path';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { DOCTORS, FAQ_ITEMS, HOSPITAL_ADDRESS_DISPLAY, HOSPITAL_INFO, SEO_KEYWORDS } from './src/lib/hospital';
import { buildStructuredData } from './src/lib/seo';
import { DEPARTMENTS, findDepartment } from './src/lib/departments';
import { findRoute, ROUTES, type PageRoute } from './src/lib/routes';

import runtimeErrorOverlay from '@replit/vite-plugin-runtime-error-modal';

const rawPort = process.env.PORT ?? '5000';
const port = Number(rawPort);

if (Number.isNaN(port) || port <= 0) {
  throw new Error(`Invalid PORT value: "${rawPort}"`);
}

const basePath = process.env.BASE_PATH ?? '/';
const domain = HOSPITAL_INFO.siteDomain;

const escapeAttribute = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function crawlFilesPlugin() {
  const buildDate = new Date().toISOString().slice(0, 10);
  const origin = `https://${domain}`;
  const robots = HOSPITAL_INFO.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  const replaceDomain = (content: string) => content
    .replaceAll('YOUR-DOMAIN', domain)
    .replaceAll('BUILD-DATE', buildDate)
    .replace('Allow: /', HOSPITAL_INFO.noindex ? 'Disallow: /' : 'Allow: /');

  // Every page in the sitemap, with its photos.
  const buildSitemap = () => [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...ROUTES.map((route) => [
      '  <url>',
      `    <loc>${new URL(route.path, `${origin}/`).href}</loc>`,
      `    <lastmod>${buildDate}</lastmod>`,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority.toFixed(1)}</priority>`,
      ...(route.images ?? []).map((image) => `    <image:image><image:loc>${new URL(image, `${origin}/`).href}</image:loc></image:image>`),
      '  </url>',
    ].join('\n')),
    '</urlset>',
    '',
  ].join('\n');

  // The page's real content inside <noscript>, so crawlers that skip JavaScript still read each page fully.
  const noscriptFor = (route: PageRoute) => {
    const e = escapeAttribute;
    const department = route.kind === 'department' ? findDepartment(route.slug ?? '') : undefined;
    const doctor = department?.doctor ? DOCTORS.find((d) => d.initials === department.doctor) : undefined;
    const parts: string[] = [`<h1>${e(route.heading)}</h1>`, `<p>${e(route.description)}</p>`];
    if (department) {
      parts.push(`<p>${e(department.en.lead)}</p>`);
      parts.push(`<h2>What we offer</h2><ul>${department.en.offers.map((offer) => `<li>${e(offer)}</li>`).join('')}</ul>`);
      if (doctor) parts.push(`<h2>Your specialist</h2><p>${e(doctor.name)}, ${e(doctor.degree.replace(/\.$/, ''))}. ${e(doctor.timings.join('; '))}.</p>`);
      if (department.en.note) parts.push(`<p>${e(department.en.note)}</p>`);
    }
    if (route.kind === 'services') {
      parts.push(`<ul>${DEPARTMENTS.map((d) => `<li><a href="/services/${d.slug}">${e(d.en.name)}</a>: ${e(d.en.offers.slice(0, 3).join(', '))}</li>`).join('')}</ul>`);
    }
    if (route.kind === 'doctors') {
      parts.push(`<ul>${DOCTORS.map((d) => `<li>${e(d.name)}, ${e(d.degree.replace(/\.$/, ''))}: ${e(d.department)}. ${e(d.timings.join('; '))}.</li>`).join('')}</ul>`);
    }
    if (route.kind === 'faq') {
      parts.push(FAQ_ITEMS.map((item) => `<h2>${e(item.question)}</h2><p>${e(item.answer)}</p>`).join(''));
    }
    parts.push(`<p>${e(HOSPITAL_INFO.name)}, ${e(HOSPITAL_ADDRESS_DISPLAY)} Emergency 24 hours: <a href="tel:${HOSPITAL_INFO.telephone}">${HOSPITAL_INFO.phone}</a>.</p>`);
    parts.push(`<nav><ul>${ROUTES.map((page) => `<li><a href="${page.path}">${e(page.label)}</a></li>`).join('')}</ul></nav>`);
    return `<noscript>${parts.join('')}</noscript>`;
  };

  // Rewrites the page-specific parts of the built HTML for one route.
  const applyPage = (html: string, route: PageRoute) => {
    const url = new URL(route.path, `${origin}/`).href;
    const jsonLd = JSON.stringify(buildStructuredData(origin, route.path)).replaceAll('<', '\\u003c');
    const title = escapeAttribute(route.title);
    const description = escapeAttribute(route.description);
    const imageUrl = new URL(route.share.path, `${origin}/`).href;
    const imageAlt = escapeAttribute(route.share.alt);
    const setMeta = (pattern: RegExp, value: string) => (source: string) => source.replace(pattern, (match) => match.replace(/content="[^"]*"/, () => `content="${value}"`));
    const steps = [
      setMeta(/<meta name="description" content="[^"]*"/, description),
      setMeta(/<meta name="keywords" content="[^"]*"/, escapeAttribute(route.keywords.join(', '))),
      setMeta(/<meta property="og:title" content="[^"]*"/, title),
      setMeta(/<meta property="og:description" content="[^"]*"/, description),
      setMeta(/<meta property="og:url" content="[^"]*"/, url),
      setMeta(/<meta property="og:image" content="[^"]*"/, imageUrl),
      setMeta(/<meta property="og:image:width" content="[^"]*"/, String(route.share.width)),
      setMeta(/<meta property="og:image:height" content="[^"]*"/, String(route.share.height)),
      setMeta(/<meta property="og:image:alt" content="[^"]*"/, imageAlt),
      setMeta(/<meta name="twitter:title" content="[^"]*"/, title),
      setMeta(/<meta name="twitter:description" content="[^"]*"/, description),
      setMeta(/<meta name="twitter:image" content="[^"]*"/, imageUrl),
      setMeta(/<meta name="twitter:image:alt" content="[^"]*"/, imageAlt),
    ];
    return steps.reduce((source, step) => step(source), html)
      .replace(/<title>[\s\S]*?<\/title>/, () => `<title>${title}</title>`)
      .replace(/<link rel="canonical" href="[^"]*"/, () => `<link rel="canonical" href="${url}"`)
      .replace(/<link rel="alternate" hreflang="en-IN" href="[^"]*"/, () => `<link rel="alternate" hreflang="en-IN" href="${url}"`)
      .replace(/<link rel="alternate" hreflang="x-default" href="[^"]*"/, () => `<link rel="alternate" hreflang="x-default" href="${url}"`)
      .replace(/(<script id="aarogya-jsonld" type="application\/ld\+json">)[\s\S]*?(<\/script>)/, (_match, open: string, close: string) => `${open}${jsonLd}${close}`)
      .replace(/<noscript>[\s\S]*?<\/noscript>/, () => noscriptFor(route));
  };

  return {
    name: 'aarogya-crawl-files',
    transformIndexHtml(html: string) {
      // Home page values; other pages are rewritten from this in closeBundle (build) or per request (dev).
      const filled = html
        .replaceAll('%SEO_TITLE%', escapeAttribute(HOSPITAL_INFO.title))
        .replaceAll('%SEO_DESCRIPTION%', escapeAttribute(HOSPITAL_INFO.description))
        .replaceAll('%SEO_KEYWORDS%', escapeAttribute(SEO_KEYWORDS.join(', ')))
        .replaceAll('%SEO_NAME%', escapeAttribute(HOSPITAL_INFO.name))
        .replaceAll('%SEO_GEO_POSITION%', `${HOSPITAL_INFO.latitude};${HOSPITAL_INFO.longitude}`)
        .replaceAll('%SEO_ICBM%', `${HOSPITAL_INFO.latitude}, ${HOSPITAL_INFO.longitude}`)
        .replace('<!-- %SEO_JSONLD% -->', '<script id="aarogya-jsonld" type="application/ld+json"></script>')
        .replace(/<meta name="robots" content="[^"]*"\s*\/>/, `<meta name="robots" content="${robots}" />`)
        .replaceAll('https://YOUR-DOMAIN/', `${origin}/`);
      return applyPage(filled, ROUTES[0]);
    },
    configureServer(server: import('vite').ViteDevServer) {
      server.middlewares.use(async (request, response, next) => {
        const pathname = new URL(request.url ?? '/', 'http://localhost').pathname;
        if (pathname === '/sitemap.xml') {
          response.setHeader('Content-Type', 'application/xml; charset=utf-8');
          response.end(buildSitemap());
          return;
        }
        if (pathname === '/robots.txt') {
          const content = await readFile(path.resolve(import.meta.dirname, 'public', 'robots.txt'), 'utf8');
          response.setHeader('Content-Type', 'text/plain; charset=utf-8');
          response.end(replaceDomain(content));
          return;
        }
        if (pathname === '/' || pathname.includes('.') || pathname.startsWith('/@') || pathname.startsWith('/src/') || pathname.startsWith('/node_modules/')) return next();
        // Known pages get their own metadata with a 200; anything else is the app's 404 page.
        const route = findRoute(pathname);
        const sourceHtml = await readFile(path.resolve(import.meta.dirname, 'index.html'), 'utf8');
        const html = await server.transformIndexHtml(pathname, sourceHtml);
        response.statusCode = route ? 200 : 404;
        response.setHeader('Content-Type', 'text/html; charset=utf-8');
        response.end(route ? applyPage(html, route) : html);
      });
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap() });
      return readFile(path.resolve(import.meta.dirname, 'public', 'robots.txt'), 'utf8').then((template) => {
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: replaceDomain(template) });
      });
    },
    async closeBundle() {
      // Runs after the final index.html (with its script and style tags) is written.
      const outputDir = path.resolve(import.meta.dirname, 'dist/public');
      const homeHtml = await readFile(path.join(outputDir, 'index.html'), 'utf8');
      for (const route of ROUTES.slice(1)) {
        const dir = path.join(outputDir, route.path.slice(1));
        await mkdir(dir, { recursive: true });
        await writeFile(path.join(dir, 'index.html'), applyPage(homeHtml, route));
      }
      const notFound = homeHtml
        .replace(/<meta name="robots" content="[^"]*"\s*\/>/, '<meta name="robots" content="noindex, nofollow" />')
        .replace(/<title>[\s\S]*?<\/title>/, () => `<title>Page not found | ${escapeAttribute(HOSPITAL_INFO.name)}</title>`);
      await writeFile(path.join(outputDir, '404.html'), notFound);
    },
  };
}

export default defineConfig({
  base: basePath,
  plugins: [
    react(),
    tailwindcss(),
    crawlFilesPlugin(),
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== 'production' &&
    process.env.REPL_ID !== undefined
      ? [
          await import('@replit/vite-plugin-cartographer').then((m) =>
            m.cartographer({
              root: path.resolve(import.meta.dirname, '..'),
            }),
          ),
          await import('@replit/vite-plugin-dev-banner').then((m) =>
            m.devBanner(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
      '@assets': path.resolve(
        import.meta.dirname,
        '..',
        '..',
        'attached_assets',
      ),
    },
    dedupe: ['react', 'react-dom'],
  },
  root: path.resolve(import.meta.dirname),
  build: {
    outDir: path.resolve(import.meta.dirname, 'dist/public'),
    emptyOutDir: true,
  },
  server: {
    port,
    strictPort: true,
    host: '0.0.0.0',
    allowedHosts: true,
    fs: {
      strict: true,
    },
  },
  preview: {
    port,
    host: '0.0.0.0',
    allowedHosts: true,
  },
});
