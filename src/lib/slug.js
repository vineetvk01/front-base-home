// Heading slugs. Lives apart from lib/blog.js because the comparison cards need
// it in the browser bundle, and lib/blog.js imports fs — pulling that into a
// component would break the client build.
export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export default slugify;
