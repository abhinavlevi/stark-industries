import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildHeadTags({ title, description, canonical, ogType = 'website', robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1', jsonLd }) {
  const escTitle = escapeHtml(title);
  const escDesc = escapeHtml(description);
  const ogImage = 'https://stark-industries.abhinavdubey.in/og-image.png';

  return `
    <!-- Primary Title & SEO -->
    <title>${escTitle}</title>
    <meta name="title" content="${escTitle}" />
    <meta name="description" content="${escDesc}" />
    <meta name="author" content="Abhinav Dubey" />
    <link rel="canonical" href="${canonical}" />
    <meta name="robots" content="${robots}" />

    <!-- OpenGraph -->
    <meta property="og:type" content="${ogType}" />
    <meta property="og:site_name" content="Stark Industries ID Card Generator" />
    <meta property="og:title" content="${escTitle}" />
    <meta property="og:description" content="${escDesc}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${ogImage}" />
    <meta property="og:image:secure_url" content="${ogImage}" />
    <meta property="og:image:type" content="image/png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escTitle}" />
    <meta property="og:locale" content="en_US" />

    <!-- Twitter Cards -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escTitle}" />
    <meta name="twitter:description" content="${escDesc}" />
    <meta name="twitter:image" content="${ogImage}" />
    <meta name="twitter:image:alt" content="${escTitle}" />

    <!-- Structured Data (JSON-LD) -->
    <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
    </script>`;
}

function replaceMetaAndSchema(template, replacementHead) {
  const startMarker = '<!-- Primary Title & SEO -->';
  const endMarker = '</head>';
  const favMarker = '<!-- Favicons & Touch Icons -->';
  const ldMarker = '<!-- Structured Data (JSON-LD) -->';

  const startIdx = template.indexOf(startMarker);
  const favIdx = template.indexOf(favMarker);
  const ldIdx = template.indexOf(ldMarker);
  const headEndIdx = template.indexOf(endMarker);

  if (startIdx === -1 || favIdx === -1 || ldIdx === -1 || headEndIdx === -1) {
    throw new Error('Expected SEO markers not found in dist/index.html');
  }

  const beforeSeo = template.slice(0, startIdx);
  const middleIcons = template.slice(favIdx, ldIdx);
  const afterHead = template.slice(headEndIdx);

  // Split replacementHead into meta tags + jsonLd script
  const scriptSplit = replacementHead.indexOf('<!-- Structured Data (JSON-LD) -->');
  const metaPart = replacementHead.slice(0, scriptSplit).trim();
  const ldPart = replacementHead.slice(scriptSplit).trim();

  return `${beforeSeo}${metaPart}\n\n    ${middleIcons}${ldPart}\n  ${afterHead}`;
}

async function run() {
  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render, ARTICLES, SITE_URL } = await import(pathToFileURL(ssrEntryPath).href);

  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

  // 1. Pre-render Homepage (/) — preserves index.html's full WebApplication + FAQPage schema
  const homeHtml = template.replace('<!--app-html-->', render('/'));
  fs.writeFileSync(path.join(distDir, 'index.html'), homeHtml, 'utf-8');
  console.log('Pre-rendered: / -> dist/index.html');

  // 2. Pre-render Blog Hub (/blog)
  const blogCanonical = `${SITE_URL}/blog`;
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${blogCanonical}#webpage`,
        url: blogCanonical,
        name: 'Stark Industries ID Card Guides & Printing Resources',
        description:
          'Guides covering CR80 ID card dimensions, 300 DPI printing, vertical and horizontal Stark Industries badge templates, and fictional Stark Industries lore.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides & Blog', item: blogCanonical },
        ],
      },
    ],
  };

  const blogPageTemplate = replaceMetaAndSchema(
    template,
    buildHeadTags({
      title: 'Stark Industries ID Card Guides & Printing Resources',
      description:
        'Guides covering CR80 ID card dimensions, 300 DPI printing, vertical and horizontal Stark Industries badge templates, and fictional Stark Industries lore.',
      canonical: blogCanonical,
      jsonLd: blogJsonLd,
    })
  );
  const blogHtml = blogPageTemplate.replace('<!--app-html-->', render('/blog'));
  fs.mkdirSync(path.join(distDir, 'blog'), { recursive: true });
  fs.writeFileSync(path.join(distDir, 'blog', 'index.html'), blogHtml, 'utf-8');
  console.log('Pre-rendered: /blog -> dist/blog/index.html');

  // 3. Pre-render Each Article (/blog/:slug)
  for (const article of ARTICLES) {
    const route = `/blog/${article.slug}`;
    const canonical = `${SITE_URL}${route}`;
    const graph = [
      {
        '@type': 'BlogPosting',
        '@id': `${canonical}#article`,
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedDate,
        dateModified: article.updatedDate,
        inLanguage: 'en-US',
        mainEntityOfPage: { '@type': 'WebPage', '@id': canonical },
        image: `${SITE_URL}/og-image.png`,
        author: {
          '@type': 'Person',
          name: 'Abhinav Dubey',
          url: 'https://abhinavdubey.in/',
        },
        publisher: {
          '@type': 'Person',
          name: 'Abhinav Dubey',
          url: 'https://abhinavdubey.in/',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_URL}/blog` },
          { '@type': 'ListItem', position: 3, name: article.title, item: canonical },
        ],
      },
    ];

    if (article.faqs && article.faqs.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      });
    }

    const articleTemplate = replaceMetaAndSchema(
      template,
      buildHeadTags({
        title: article.metaTitle,
        description: article.metaDescription,
        canonical,
        ogType: 'article',
        jsonLd: { '@context': 'https://schema.org', '@graph': graph },
      })
    );

    const outDir = path.join(distDir, 'blog', article.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      articleTemplate.replace('<!--app-html-->', render(route)),
      'utf-8'
    );
    console.log(`Pre-rendered: ${route} -> dist/blog/${article.slug}/index.html`);
  }

  // 4. Pre-render Branded 404 Page (dist/404.html)
  const notFoundTemplate = replaceMetaAndSchema(
    template,
    buildHeadTags({
      title: 'Page Not Found (404) — Stark Industries ID Card Generator',
      description: 'The requested page could not be found. Return to the Stark Industries Security ID Card Generator.',
      canonical: `${SITE_URL}/`,
      robots: 'noindex, follow',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'Page Not Found',
        url: `${SITE_URL}/404`,
      },
    })
  );
  fs.writeFileSync(
    path.join(distDir, '404.html'),
    notFoundTemplate.replace('<!--app-html-->', render('/404')),
    'utf-8'
  );
  console.log('Pre-rendered: /404 -> dist/404.html');

  // Clean up temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
