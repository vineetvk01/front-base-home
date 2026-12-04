/** @jsxImportSource theme-ui */
import React from 'react';
import { ThemeProvider } from 'theme-ui';
import { StickyProvider } from '../../contexts/app/app.provider';
import theme from 'theme';
import SEO from 'components/seo';
import Layout from 'components/layout';
import styles from 'components/blogStyles';
import JsonLd from 'components/json-ld';
import { canonicalFor, pageTitle } from 'lib/site';
import {
  articleSchema,
  breadcrumbSchema,
  graph,
  organizationSchema,
} from 'lib/structured-data';
import { getPost, getPostSlugs } from 'lib/blog';

export default function BlogPostPage({ post }) {
  const canonical = canonicalFor(`/blog/${post.slug}`);

  // Article plus a breadcrumb trail, in one @graph so the Article's publisher
  // can reference the Organization node by @id.
  const jsonLd = graph(
    organizationSchema(),
    articleSchema({ ...post, canonical, title: post.title }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: post.url },
    ])
  );

  return (
    <ThemeProvider theme={theme}>
      <StickyProvider>
        <Layout>
          <SEO
            title={pageTitle(post.seoTitle)}
            description={post.description}
            canonical={canonical}
            type="article"
            author={post.author}
            {...(post.image ? { image: post.image } : {})}
            {...(post.tags.length ? { keywords: post.tags } : {})}
            meta={[
              { property: 'article:published_time', content: post.date },
              { property: 'article:author', content: post.author },
            ]}
          />
          <JsonLd data={jsonLd} />

          <div sx={styles.page}>
            <article sx={styles.wrap}>
              <a href="/blog" sx={styles.backLink}>
                ← All posts
              </a>
              <h1 sx={styles.postTitle}>{post.title}</h1>
              <p sx={styles.meta}>
                <time dateTime={post.date}>{post.dateLabel}</time>
                {' · '}
                {post.readingTime} min read
                {' · '}
                {post.author}
              </p>
              <hr sx={styles.divider} />

              {/* marked has already turned the markdown into HTML at build time;
                  blogStyles.prose styles it through nested selectors. */}
              <div
                sx={styles.prose}
                dangerouslySetInnerHTML={{ __html: post.html }}
              />
            </article>
          </div>
        </Layout>
      </StickyProvider>
    </ThemeProvider>
  );
}

export function getStaticPaths() {
  const includeDrafts = process.env.NODE_ENV === 'development';
  return {
    paths: getPostSlugs({ includeDrafts }).map((slug) => ({ params: { slug } })),
    // Required by output: 'export' — there is no server to render a path that
    // was not built.
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const { markdown, ...post } = getPost(params.slug);
  return { props: { post } };
}
