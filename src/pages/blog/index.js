/** @jsxImportSource theme-ui */
import React from 'react';
import { ThemeProvider } from 'theme-ui';
import { StickyProvider } from '../../contexts/app/app.provider';
import theme from 'theme';
import SEO from 'components/seo';
import Layout from 'components/layout';
import styles from 'components/blogStyles';
import CompareCard from 'components/compare-card';
import JsonLd from 'components/json-ld';
import { canonicalFor } from 'lib/site';
import { breadcrumbSchema, graph, organizationSchema } from 'lib/structured-data';
import { EVENTS, trackBeforeNavigation } from 'lib/analytics';
import { getComparisonSummaries, getPostSummaries } from 'lib/blog';

export default function BlogIndexPage({ posts, comparisons }) {
  return (
    <ThemeProvider theme={theme}>
      <StickyProvider>
        <Layout>
          <SEO
            title="Newsletter pricing and strategy — Frontbase Blog"
            description="Writing on newsletter pricing, deliverability and the mechanics of running an email publication, from the team behind Frontbase."
            canonical={canonicalFor('/blog')}
            keywords={[
              'newsletter blog',
              'newsletter pricing',
              'email deliverability',
              'newsletter growth',
              'email marketing',
            ]}
          />
          <JsonLd
            data={graph(
              organizationSchema(),
              breadcrumbSchema([
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blog' },
              ])
            )}
          />
          <div sx={styles.page}>
            <div sx={styles.wrap}>
              <h1 sx={styles.indexTitle}>Blog</h1>
              <p sx={styles.indexIntro}>
                Notes on newsletter pricing, deliverability and the mechanics of
                running an email publication.
              </p>

              {posts.length === 0 ? (
                <div sx={styles.empty}>
                  No posts yet. Add a markdown file to{' '}
                  <code>content/blog/</code> and it will show up here.
                </div>
              ) : (
                <ul sx={styles.list}>
                  {posts.map((post, index) => (
                    <li key={post.slug} sx={styles.listItem}>
                      <h2 sx={styles.cardTitle}>
                        <a
                          href={`/blog/${post.slug}`}
                          sx={styles.cardTitleLink}
                          onClick={() =>
                            trackBeforeNavigation(EVENTS.BLOG_POST_CLICKED, {
                              slug: post.slug,
                              title: post.title,
                              // 1-based, so "which result did they pick" reads
                              // the same way in Mixpanel as it does on the page.
                              position: index + 1,
                              source: 'blog_index',
                            })
                          }
                        >
                          {post.title}
                        </a>
                      </h2>
                      <p sx={styles.cardExcerpt}>{post.description}</p>
                      <p sx={styles.meta}>
                        <time dateTime={post.date}>{post.dateLabel}</time>
                        {' · '}
                        {post.readingTime} min read
                      </p>
                    </li>
                  ))}
                </ul>
              )}

              {comparisons.length > 0 && (
                <section sx={styles.compareSection}>
                  <p sx={styles.compareEyebrow}>Comparisons</p>
                  <h2 sx={styles.compareHeading}>One page per platform</h2>
                  <p sx={styles.compareIntro}>
                    What each one costs at the same list size, a feature table
                    that says where they do more, and how to move your list
                    across.
                  </p>
                  <div sx={styles.compareGrid}>
                    {comparisons.map((item) => (
                      <CompareCard key={item.slug} post={item} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </Layout>
      </StickyProvider>
    </ThemeProvider>
  );
}

export function getStaticProps() {
  // Drafts are listed in `next dev` so a post in progress is reachable locally,
  // and dropped from the production export.
  const includeDrafts = process.env.NODE_ENV === 'development';
  return {
    props: {
      posts: getPostSummaries({ includeDrafts }),
      // Comparison pages are their own kind of page, not entries in the
      // reading list, so they get the card grid below rather than a slot in
      // the feed.
      comparisons: getComparisonSummaries({ includeDrafts }),
    },
  };
}
