// Blog content loader. Markdown files on disk, read at build time — this site is
// a static export (next.config.js sets output: 'export'), so there is no server
// to read them at request time and no CMS to call.
//
// Two collections, because they are two different kinds of page and only one of
// them is a dated article:
//
//   content/blog/*.md          -> /blog/<slug>          (posts)
//   content/blog/compare/*.md  -> /blog/compare/<slug>  (competitor comparisons)
//
// Everything here uses fs/path and is only ever imported from getStaticProps /
// getStaticPaths, which Next strips out of the browser bundle. Do not import it
// from a component.
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { slugify } from 'lib/slug';
// Relative, not the `lib/` alias: the registry lives beside the markdown it
// serves, under content/, because that is where someone adding a post will look
// for it.
import media from '../../content/media';

// How many times the Frontbase name is linked back to the home page in a single
// page's body. Set to every mention by request.
//
// Worth knowing if the pages ever look over-linked: a long comparison page says
// "Frontbase" around fifteen times, so this produces fifteen homepage links with
// identical anchor text on one page. Set it back to 1 for first-mention-only,
// which is the more conventional choice; nothing else in the code cares.
const BRAND_LINK_LIMIT = Infinity;

// Inside these, a brand mention is left alone: a link cannot nest, and headings
// and code are not places for a body-copy cross-link.
//
// `th` is here for a different reason. A linked column header reads as a sort
// control — a reader clicks expecting the table to reorder and gets sent to the
// home page instead. Body cells (`td`) are ordinary content and still link.
const NO_BRAND_LINK_INSIDE = new Set([
  'a',
  'code',
  'pre',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'figcaption',
  'th',
]);

// Turns `gif:<key>` into a real source by looking the key up in content/media.js.
// Alt text and caption fall back to the registry's, so a reused asset is
// described once; writing them inline still wins.
//
// An unknown key, or one whose `src` is still empty, throws. That is deliberate:
// a build that fails naming the key is recoverable in a minute, and a build that
// succeeds with a broken image is found by a reader.
const MEDIA_PREFIX = 'gif:';

const resolveMedia = (token) => {
  const { href, title, text } = token;
  if (!href.startsWith(MEDIA_PREFIX)) return token;

  const key = href.slice(MEDIA_PREFIX.length).trim();
  const entry = media[key];

  if (!entry) {
    throw new Error(
      `Unknown media key "${key}". Add it to content/media.js, or check the spelling. ` +
        `Known keys: ${Object.keys(media).join(', ') || '(none yet)'}`
    );
  }
  if (!entry.src) {
    throw new Error(
      `Media key "${key}" exists in content/media.js but has no src yet. ` +
        `Add the URL, or comment the reference out of the markdown until you have one.`
    );
  }

  return {
    ...token,
    href: entry.src,
    text: text || entry.alt || '',
    title: title || entry.caption || '',
  };
};

const renderer = {
  // Slugged heading ids, so sections can be linked directly (the comparison
  // cards point at each page's "Moving from <competitor>" heading). marked does
  // not add ids of its own.
  heading(token) {
    const text = this.parser.parseInline(token.tokens);
    const level = token.depth;
    return `<h${level} id="${slugify(text)}">${text}</h${level}>\n`;
  },

  // Images become figures, so a GIF or screenshot can carry a caption:
  //
  //   ![Alt text](https://res.cloudinary.com/.../demo.gif "The caption")
  //
  // An .mp4 or .webm source renders as a silent looping video instead of an
  // image. That is the same thing to a reader and roughly a tenth of the bytes:
  // a few seconds of screen capture is commonly 5-15 MB as a GIF and under a
  // megabyte as H.264. Cloudinary will transcode an uploaded GIF for you — the
  // same delivery URL with .mp4 in place of .gif.
  image(token) {
    const { href, title, text } = resolveMedia(token);
    const caption = title ? `<figcaption>${title}</figcaption>` : '';
    const isVideo = /\.(mp4|webm)(\?.*)?$/i.test(href);

    const media = isVideo
      ? // No preload hint: it conflicts with autoplay (Safari in particular will
        // hold off starting until interaction), and these are GIF-sized anyway.
        `<video src="${href}" autoplay muted loop playsinline${
          text ? ` aria-label="${text}"` : ' aria-hidden="true"'
        }></video>`
      : // lazy + async: these sit below the fold in a long article, so they
        // should not compete with the text for the first paint.
        `<img src="${href}" alt="${text}" loading="lazy" decoding="async" />`;

    return `<figure>${media}${caption}</figure>`;
  },
};

marked.use({ renderer });

// marked wraps a standalone image in a paragraph, which would put a <figure>
// inside a <p> — invalid, and browsers close the <p> early and leave the
// figure's siblings orphaned.
const unwrapFigures = (html) =>
  html.replace(/<p>\s*(<figure>[\s\S]*?<\/figure>)\s*<\/p>/g, '$1');

// Links the first body-copy mention of the brand back to the home page. Splits
// on tags rather than using a regex over the whole document, so a mention
// already inside a link, a heading or a code block is skipped instead of
// producing nested anchors.
//
// The href is relative on purpose: "/" resolves correctly on localhost, on a
// Netlify preview build and in production, where an absolute URL would send
// preview traffic to the live site and would need changing again if the site
// moves off the subdomain.
const linkBrandMentions = (html) => {
  let remaining = BRAND_LINK_LIMIT;
  let depth = 0;

  return html
    .split(/(<[^>]+>)/)
    .map((part) => {
      if (part.startsWith('<')) {
        const match = /^<\/?([a-zA-Z0-9]+)/.exec(part);
        const tag = match && match[1].toLowerCase();
        if (tag && NO_BRAND_LINK_INSIDE.has(tag)) {
          if (part.startsWith('</')) depth = Math.max(0, depth - 1);
          else if (!part.endsWith('/>')) depth += 1;
        }
        return part;
      }

      if (remaining <= 0 || depth > 0 || !/\bFrontbase\b/.test(part)) return part;
      remaining -= 1;
      return part.replace(/\bFrontbase\b/, '<a href="/">Frontbase</a>');
    })
    .join('');
};

const renderMarkdown = (markdown) =>
  linkBrandMentions(unwrapFigures(marked.parse(markdown)));

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'blog');

export const COMPARE = 'compare';

const dirFor = (collection) =>
  collection ? path.join(CONTENT_ROOT, collection) : CONTENT_ROOT;

const urlFor = (collection, slug) =>
  collection ? `/blog/${collection}/${slug}` : `/blog/${slug}`;

// Rough but honest: average adult reading speed on screen, rounded, with a floor
// of one minute so a short post never reads "0 min read".
const WORDS_PER_MINUTE = 225;
const readingTime = (markdown) =>
  Math.max(1, Math.round(markdown.trim().split(/\s+/).length / WORDS_PER_MINUTE));

// ISO date in, "November 21, 2026" out. Fixed to en-US and UTC so the string is
// identical on every build machine — formatting in the local timezone would
// otherwise shift a midnight date by a day depending on where the build ran.
export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });

// withFileTypes so the compare/ directory is not mistaken for a post when
// listing the top-level collection.
const listFiles = (collection) => {
  const dir = dirFor(collection);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.md'))
    .map((entry) => entry.name);
};

const readPost = (collection, fileName) => {
  const slug = fileName.replace(/\.md$/, '');
  const rel = path.join('content', 'blog', collection || '', fileName);
  const raw = fs.readFileSync(path.join(dirFor(collection), fileName), 'utf8');
  const { data, content } = matter(raw);

  if (!data.title) throw new Error(`${rel} is missing a "title" in its frontmatter`);
  if (!data.date) throw new Error(`${rel} is missing a "date" in its frontmatter`);

  return {
    slug,
    collection: collection || null,
    url: urlFor(collection, slug),
    title: data.title,
    // Optional shorter title for the <title> tag and search results, when the
    // on-page headline is longer than the ~60 characters Google renders.
    seoTitle: data.seoTitle || data.title,
    // Falls back to the title so <meta name="description"> is never empty, which
    // makes for a worse search snippet than a repeated title.
    description: data.description || data.title,
    date: data.date,
    dateLabel: formatDate(data.date),
    author: data.author || 'Frontbase',
    tags: data.tags || [],
    // Per-page share image; null means the page falls back to the site-wide card
    // in components/seo.js.
    image: data.image || null,
    draft: Boolean(data.draft),
    readingTime: readingTime(content),
    markdown: content,
    // Comparison pages only. The competitor's display name, and the date the
    // quoted competitor pricing was last checked — both are rendered on the
    // page, because a price comparison with no "as of" date is not a claim
    // anyone can check.
    competitor: data.competitor || null,
    // Comparison-card fields: an optional logo in public/, and the headline
    // price anchor rendered as the card's price chip. The chip is only shown
    // when both sides of it are present, so an unverified competitor price
    // leaves it off rather than printing a placeholder.
    logo: data.logo || null,
    priceAnchor: data.priceAnchor || null,
    priceUs: data.priceUs || null,
    priceThem: data.priceThem || null,
    pricingAsOf: data.pricingAsOf || null,
    pricingSource: data.pricingSource || null,
  };
};

// Newest first, drafts dropped. Drafts stay in the repo and render in `next dev`
// (see the pages' getStaticPaths) but never ship to the static export.
const load = (collection, { includeDrafts = false } = {}) =>
  listFiles(collection)
    .map((fileName) => readPost(collection, fileName))
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));

export const getAllPosts = (options) => load(null, options);
export const getAllComparisons = (options) => load(COMPARE, options);

// What a listing needs — the body markdown is dropped so it does not end up in
// the page's JSON payload once per entry.
const summarise = ({ markdown, ...summary }) => summary;

export const getPostSummaries = (options) => getAllPosts(options).map(summarise);
export const getComparisonSummaries = (options) =>
  getAllComparisons(options).map(summarise);

export const getPostSlugs = (options) => getAllPosts(options).map((post) => post.slug);
export const getComparisonSlugs = (options) =>
  getAllComparisons(options).map((post) => post.slug);

const read = (collection, slug) => {
  const post = readPost(collection, `${slug}.md`);
  return { ...post, html: renderMarkdown(post.markdown) };
};

export const getPost = (slug) => read(null, slug);
export const getComparison = (slug) => read(COMPARE, slug);
