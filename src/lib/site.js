// Single source of truth for the public origin, so moving the site between
// hosts (home.frontbaseapp.com -> frontbaseapp.com, say) is a build-time
// environment variable rather than an edit across pages, SEO tags and the
// sitemap.
//
// NEXT_PUBLIC_ is required: the value is read in the browser bundle, and Next
// only inlines variables with that prefix. Set it wherever the site is built
// (Vercel/Netlify project settings, or a .env file):
//
//   NEXT_PUBLIC_SITE_URL=https://frontbaseapp.com
//
// next-sitemap reads the same variable, so robots.txt and the sitemaps follow.
const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://home.frontbaseapp.com';

// Trailing slash stripped once here, so callers can append paths without
// producing "https://example.com//privacy".
export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, '');

export const canonicalFor = (path = '/') =>
  `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

export default SITE_URL;
