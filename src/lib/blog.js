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

// Slugged heading ids, so sections can be linked directly (the comparison cards
// point at each page's "Moving from <competitor>" heading). marked does not add
// ids of its own.
const renderer = {
  heading(token) {
    const text = this.parser.parseInline(token.tokens);
    const level = token.depth;
    return `<h${level} id="${slugify(text)}">${text}</h${level}>\n`;
  },
};

marked.use({ renderer });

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
  return { ...post, html: marked.parse(post.markdown) };
};

export const getPost = (slug) => read(null, slug);
export const getComparison = (slug) => read(COMPARE, slug);
