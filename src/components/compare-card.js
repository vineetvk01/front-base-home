/** @jsxImportSource theme-ui */
import React from 'react';
import { slugify } from 'lib/slug';
import styles from 'components/blogStyles';

// One card per comparison page. The logo tile falls back to a wordmark set in
// the competitor's own name: we do not ship competitors' logo files, and a
// wordmark keeps the grid even rather than leaving a hole where an image would
// have been. Drop a file in public/ and set `logo:` in the page's frontmatter to
// use the real mark.
export default function CompareCard({ post }) {
  const name = post.competitor || post.title;
  const hasChip = post.priceAnchor && post.priceUs && post.priceThem;

  return (
    <article sx={styles.compareCard}>
      <div sx={styles.compareLogo}>
        {post.logo ? (
          <img src={post.logo} alt={name} sx={styles.compareLogoImg} />
        ) : (
          <span sx={styles.compareWordmark}>{name}</span>
        )}
      </div>

      <h3 sx={styles.compareCardTitle}>
        <a href={post.url} sx={styles.compareCardTitleLink}>
          Frontbase vs {name}
        </a>
      </h3>

      <p sx={styles.compareCardCopy}>{post.description}</p>

      {hasChip && (
        <p sx={styles.compareChip}>
          {post.priceAnchor}: <strong>{post.priceUs}</strong>{' '}
          <span sx={styles.compareChipVs}>vs</span>{' '}
          <strong>{post.priceThem}</strong>
        </p>
      )}

      <p sx={styles.compareCardLinks}>
        <a href={post.url} sx={styles.compareCardLink}>
          Compare <span aria-hidden="true">→</span>
        </a>
        {post.competitor && (
          <a
            href={`${post.url}#${slugify(`Moving from ${post.competitor}`)}`}
            sx={styles.compareCardLinkMuted}
          >
            Migration
          </a>
        )}
      </p>
    </article>
  );
}
