// Runs after `vite build`. Writes the page text into the HTML files, so search engines
// and link previews can read the site without running JavaScript, then adds the
// search data, robots.txt and sitemap.xml.
import { readFileSync, writeFileSync } from 'node:fs'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { createServer } from 'vite'

const vite = await createServer({ server: { middlewareMode: true, hmr: false, ws: false }, appType: 'custom', logLevel: 'error', ssr: { noExternal: ['gsap', '@gsap/react'] } })
try {
  const { site, contact, services, telLink } = await vite.ssrLoadModule('/src/content.js')
  const url = site.url?.replace(/\/+$/, '')
  const pages = [
    { file: 'index.html', path: '/', component: '/src/App.jsx', business: true },
    { file: 'privacy.html', path: '/privacy.html', component: '/src/PrivacyPage.jsx' },
  ]

  // Only facts from content.js. Empty fields are left out.
  const business = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: site.name,
    description: site.description,
    areaServed: { '@type': 'Country', name: 'Kenya' },
    url: url && `${url}/`,
    image: url && `${url}/og.jpg`,
    logo: url && `${url}/icon.png`,
    telephone: contact.phone ? telLink(contact.phone).slice(4) : undefined,
    email: contact.email ?? undefined,
    address: contact.office ? { '@type': 'PostalAddress', streetAddress: contact.office, addressCountry: 'KE' } : undefined,
    makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text } })),
  }

  for (const page of pages) {
    const { default: Page } = await vite.ssrLoadModule(page.component)
    const head = [
      url && `<link rel="canonical" href="${url}${page.path}" />`,
      url && `<meta property="og:url" content="${url}${page.path}" />`,
      url && `<meta property="og:image" content="${url}/og.jpg" />`,
      page.business && `<script type="application/ld+json">${JSON.stringify(business).replace(/</g, '\\u003c')}</script>`,
    ].filter(Boolean).map((tag) => `    ${tag}\n`).join('')
    const file = `dist/${page.file}`
    const shell = readFileSync(file, 'utf8')
    const html = shell
      .replace('<div id="root"></div>', () => `<div id="root">${renderToString(createElement(Page))}</div>`)
      .replace('  </head>', () => `${head}  </head>`)
    if (!html.includes('<h1')) throw new Error(`${file}: no page content was written`)
    writeFileSync(file, html)
  }

  writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${url ? `\nSitemap: ${url}/sitemap.xml\n` : ''}`)
  if (url) {
    writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${url}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`)
  } else {
    console.warn('\nSEO: site.url in src/content.js is empty, so the canonical link, share image and sitemap were left out.\n')
  }
  console.log(`Wrote page content into ${pages.map((p) => p.file).join(' and ')}`)
} finally {
  await vite.close()
}
