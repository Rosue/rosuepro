const { execSync } = require('child_process');
const path = require('path');
const { allPublicRoutes, origin } = require('../src/seo');
const { getBlogPostByPath } = require('../src/data/blogPosts');

const root = path.join(__dirname, '..');

const routeSourceFiles = {
  '/': 'src/pages/Landing.js',
  '/portfolio': 'src/pages/Portforlio.js',
  '/blog': 'src/pages/Blog.js',
  '/about': 'src/pages/About.js',
};

function gitLastMod(relativePath) {
  try {
    return execSync(`git log -1 --format=%cs -- "${relativePath}"`, {
      cwd: root,
      encoding: 'utf8',
    }).trim();
  } catch {
    return null;
  }
}

function lastModForRoute(route) {
  const blog = getBlogPostByPath(route);
  if (blog?.datePublished) return blog.datePublished;

  if (route.startsWith('/portfolio/')) {
    return gitLastMod('src/data/portfolioProjects.js') || gitLastMod('src/data/portfolioProjectDetails.js');
  }

  if (route.startsWith('/blog/')) {
    return gitLastMod('src/pages/Blog.js');
  }

  const source = routeSourceFiles[route] || 'src/seo-pages.json';
  return gitLastMod(source);
}

const videosByRoute = {
  '/': [{
    title: 'Rosue Pro: websites and AI for Jamaican businesses',
    description: 'Short promo showing how Rosue Pro builds websites, booking and AI automation for Jamaican small businesses.',
    thumb: '/videos/hero/poster-9x16-v4.webp',
    content: '/videos/hero/ad-9x16-720-v4.mp4',
  }],
  '/portfolio/pack-my-cart': [{
    title: 'Pack My Cart demo: Blacka AI shopping helper',
    description: 'Demo of Blacka, the AI shopping helper for Pack My Cart, answering in Jamaican Creole.',
    thumb: '/videos/packmycart-demo-poster.webp',
    content: '/videos/packmycart-demo.mp4',
  }],
  '/portfolio/funeral-template': [{
    title: 'Funeral home website template promo',
    description: 'Promo video for the Rosue Pro website template built for Jamaican funeral homes and memorial services.',
    thumb: '/videos/funeral-template/poster-916-v1.webp',
    content: '/videos/funeral-template/funeral-promo-916-720-v1.mp4',
  }],
  '/blog': [{
    title: 'Rosue Pro blog promo',
    description: 'Promo for the Rosue Pro blog: practical website, AI and automation advice for Jamaican businesses.',
    thumb: '/videos/blog/poster-title-9x16-960w-v4.webp',
    content: '/videos/blog/rosuepro-blog-promo-9x16-720p-v4.mp4',
  }],
};

const escapeXml = (v) =>
  String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function videoXml(route, lastmod) {
  return (videosByRoute[route] || [])
    .map(
      (v) =>
        `\n    <video:video>\n      <video:thumbnail_loc>${origin}${v.thumb}</video:thumbnail_loc>\n      <video:title>${escapeXml(v.title)}</video:title>\n      <video:description>${escapeXml(v.description)}</video:description>\n      <video:content_loc>${origin}${v.content}</video:content_loc>\n      <video:publication_date>${lastmod}</video:publication_date>\n    </video:video>`
    )
    .join('');
}

function buildSitemapXml(buildDate = new Date().toISOString().slice(0, 10)) {
  const urls = allPublicRoutes()
    .map((route) => {
      const lastmod = lastModForRoute(route) || buildDate;
      return `  <url>\n    <loc>${origin}${route}</loc>\n    <lastmod>${lastmod}</lastmod>${videoXml(route, lastmod)}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n${urls}\n</urlset>\n`;
}

function buildRobotsTxt() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`;
}

module.exports = { buildSitemapXml, buildRobotsTxt, lastModForRoute };
