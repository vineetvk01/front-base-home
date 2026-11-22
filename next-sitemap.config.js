/** @type {import('next-sitemap').IConfig} */
module.exports = {
  // Same variable the app reads in src/lib/site.js, so one environment
  // variable moves the canonical tags, og:url, robots.txt and the sitemaps
  // together. SITE_URL is kept as an override for build systems that set it.
  siteUrl:
    process.env.SITE_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    'https://home.frontbaseapp.com',
  generateRobotsTxt: true,
  // next-sitemap defaults to writing into public/, but this project is a static
  // export: `next build` has already copied public/ into out/ by the time the
  // postbuild script runs, so files written to public/ would only ship on the
  // NEXT build. Writing straight to out/ puts them in the artifact being
  // deployed — which is why the committed sitemap still read 2025-09-04.
  outDir: 'out',
};
