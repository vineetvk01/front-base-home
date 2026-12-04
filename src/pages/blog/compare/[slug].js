/** @jsxImportSource theme-ui */
import React from 'react';
import { ThemeProvider } from 'theme-ui';
import { StickyProvider } from '../../../contexts/app/app.provider';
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
import { getComparison, getComparisonSlugs, getComparisonSummaries } from 'lib/blog';

export default function ComparePage({ post, others }) {
  const canonical = canonicalFor(post.url);

  const jsonLd = graph(
    organizationSchema(),
    articleSchema({ ...post, canonical, title: post.title }),
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: `vs ${post.competitor || post.title}`, path: post.url },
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
              <p sx={styles.compareMeta}>
                <time dateTime={post.date}>Updated {post.dateLabel}</time>
                {post.pricingAsOf ? ` · Prices checked ${post.pricingAsOf}` : null}
              </p>
              <hr sx={styles.divider} />

              {/* marked has already turned the markdown into HTML at build time;
                  blogStyles.prose styles it through nested selectors. */}
              <div
                sx={styles.prose}
                dangerouslySetInnerHTML={{ __html: post.html }}
              />

              {others.length > 0 && (
                <nav sx={styles.otherNav}>
                  <p sx={styles.otherNavTitle}>Other comparisons</p>
                  <ul sx={styles.otherNavList}>
                    {others.map((other) => (
                      <li key={other.slug}>
                        <a href={other.url} sx={styles.otherNavLink}>
                          Frontbase vs {other.competitor || other.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              )}

              {post.competitor && (
                <p sx={styles.disclaimer}>
                  {post.competitor} is a trademark of its owner and is used here
                  only to name the product. Frontbase is not affiliated with,
                  endorsed by or sponsored by {post.competitor}.
                  {post.pricingSource
                    ? ` Pricing and feature details for ${post.competitor} were taken from ${post.pricingSource}`
                    : ` Pricing and feature details for ${post.competitor} were taken from its public pricing page`}
                  {post.pricingAsOf ? ` on ${post.pricingAsOf}` : null} and may
                  have changed since — check their current pricing before making a
                  decision.
                </p>
              )}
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
    paths: getComparisonSlugs({ includeDrafts }).map((slug) => ({ params: { slug } })),
    // Required by output: 'export' — there is no server to render a path that
    // was not built.
    fallback: false,
  };
}

export function getStaticProps({ params }) {
  const includeDrafts = process.env.NODE_ENV === 'development';
  const { markdown, ...post } = getComparison(params.slug);
  const others = getComparisonSummaries({ includeDrafts }).filter(
    (other) => other.slug !== post.slug
  );
  return { props: { post, others } };
}
