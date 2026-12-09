const fs = require('node:fs')

const SITE_URL = 'https://aaif-to26.netlify.app'
const file = 'dist/index.html'
let html = fs.readFileSync(file, 'utf8')

if (!html.includes('rel="icon"')) {
  // Emoji favicon: an SVG data URI, no image files needed.
  const emoji = '\u{1F3C9}'
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y=".9em" font-size="90">${emoji}</text></svg>`
  const link = `<link rel="icon" href="data:image/svg+xml,${encodeURIComponent(svg)}">`
  html = html.replace('<head>', `<head>${link}`)
}

function absoluteUrl(value) {
  if (!value) return `${SITE_URL}/og-title.jpg`
  if (/^https?:\/\//i.test(value)) return value
  return `${SITE_URL}/${value.replace(/^\//, '')}`
}

const ogImageMatch = html.match(/<meta property="og:image" content="([^"]*)">/)
const ogImage = absoluteUrl(ogImageMatch?.[1])

html = html.replace(
  /<meta property="og:image" content="[^"]*">/,
  `<meta property="og:image" content="${ogImage}">`,
)

if (!html.includes('name="twitter:image"')) {
  html = html.replace(
    /<meta property="og:image" content="[^"]*">/,
    `$&` +
      `<meta property="og:image:width" content="1200">` +
      `<meta property="og:image:height" content="630">` +
      `<meta property="og:image:type" content="image/jpeg">` +
      `<meta name="twitter:image" content="${ogImage}">`,
  )
} else {
  html = html.replace(
    /<meta name="twitter:image" content="[^"]*">/,
    `<meta name="twitter:image" content="${ogImage}">`,
  )
  if (!html.includes('property="og:image:width"')) {
    html = html.replace(
      /<meta property="og:image" content="[^"]*">/,
      `$&` +
        `<meta property="og:image:width" content="1200">` +
        `<meta property="og:image:height" content="630">` +
        `<meta property="og:image:type" content="image/jpeg">`,
    )
  }
}

fs.writeFileSync(file, html)
