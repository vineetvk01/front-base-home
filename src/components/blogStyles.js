// Shared presentation for /blog and /blog/<slug>. Same approach as
// components/legalStyles.js — theme-ui `sx` objects rather than fixed pixels, so
// type scales across breakpoints and colours come from the theme.
//
// `prose` differs from the rest: the post body is HTML produced by marked, so
// there are no React elements to hang an `sx` on. It styles its children through
// nested selectors instead.
const blogStyles = {
  // Clears the absolutely-positioned header the same way the legal pages do.
  page: {
    pt: ['110px', '130px', '150px'],
    pb: ['60px', '80px', '100px'],
    px: ['20px', '24px'],
  },
  wrap: {
    maxWidth: '760px',
    mx: 'auto',
    color: 'text',
  },
  // Index header
  indexTitle: {
    fontSize: ['30px', '34px', '40px'],
    lineHeight: [1.2, 1.18, 1.15],
    letterSpacing: ['-0.02em', '-0.025em'],
    color: 'heading',
    fontWeight: 700,
    m: 0,
    mb: ['10px', '12px'],
  },
  indexIntro: {
    fontSize: ['16px', '17px'],
    lineHeight: 1.7,
    color: 'text_secondary',
    m: 0,
    maxWidth: '620px',
  },
  list: {
    listStyle: 'none',
    m: 0,
    mt: ['34px', '44px'],
    p: 0,
  },
  // A hairline between entries rather than a card each: the list is the page, so
  // boxes would compete with the post titles for attention.
  listItem: {
    py: ['22px', '26px'],
    borderTop: '1px solid',
    borderColor: 'border_color',
    '&:last-of-type': {
      borderBottom: '1px solid',
      borderColor: 'border_color',
    },
  },
  cardTitle: {
    fontSize: ['20px', '22px'],
    lineHeight: 1.3,
    letterSpacing: '-0.015em',
    color: 'heading',
    fontWeight: 700,
    m: 0,
    mb: '8px',
  },
  cardTitleLink: {
    color: 'inherit',
    textDecoration: 'none',
    '&:hover': {
      color: 'accent',
    },
  },
  cardExcerpt: {
    fontSize: ['15px', '16px'],
    lineHeight: 1.65,
    color: 'text',
    m: 0,
    mb: '10px',
  },
  meta: {
    fontSize: ['13px', '14px'],
    lineHeight: 1.6,
    color: 'text_secondary',
    m: 0,
  },
  empty: {
    mt: ['34px', '44px'],
    p: ['18px', '20px 24px'],
    borderRadius: '12px',
    backgroundColor: 'background_secondary',
    border: '1px solid',
    borderColor: 'border_color',
    fontSize: ['15px', '16px'],
    lineHeight: 1.7,
    color: 'text_secondary',
  },
  // Post page
  postTitle: {
    fontSize: ['30px', '34px', '40px'],
    lineHeight: [1.2, 1.18, 1.15],
    letterSpacing: ['-0.02em', '-0.025em'],
    color: 'heading',
    fontWeight: 700,
    m: 0,
    mb: ['10px', '12px'],
  },
  backLink: {
    display: 'inline-block',
    mb: ['18px', '22px'],
    fontSize: ['14px', '15px'],
    color: 'text_secondary',
    textDecoration: 'none',
    '&:hover': {
      color: 'heading',
    },
  },
  divider: {
    border: 0,
    borderTop: '1px solid',
    borderColor: 'border_color',
    mt: ['26px', '30px'],
    mb: 0,
  },
  prose: {
    fontSize: ['16px', '17px'],
    lineHeight: [1.7, 1.75],
    mt: ['26px', '30px'],

    'h2, h3': {
      color: 'heading',
      fontWeight: 700,
    },
    h2: {
      fontSize: ['21px', '23px', '25px'],
      lineHeight: [1.3, 1.25],
      letterSpacing: '-0.015em',
      mt: ['34px', '40px', '46px'],
      mb: ['10px', '12px'],
    },
    h3: {
      fontSize: ['17px', '18px'],
      lineHeight: 1.4,
      fontWeight: 600,
      mt: ['24px', '28px'],
      mb: '8px',
    },
    p: {
      m: 0,
      mb: '16px',
    },
    'ul, ol': {
      m: 0,
      mb: '16px',
      pl: '22px',
    },
    ul: { listStyle: 'disc' },
    ol: { listStyle: 'decimal' },
    li: {
      m: 0,
      mb: '8px',
    },
    a: {
      color: 'heading',
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
      '&:hover': {
        color: 'accent',
      },
    },
    strong: { fontWeight: 700, color: 'heading' },
    blockquote: {
      m: 0,
      mb: '16px',
      pl: ['16px', '20px'],
      borderLeft: '3px solid',
      borderColor: 'border_color',
      color: 'text_secondary',
      fontStyle: 'italic',
      p: { mb: 0 },
    },
    // Inline code. The `pre code` reset below stops these paddings and borders
    // from stacking on top of the block styling.
    code: {
      fontFamily: 'monospace',
      fontSize: '0.88em',
      backgroundColor: 'background_secondary',
      border: '1px solid',
      borderColor: 'border_color',
      borderRadius: '5px',
      px: '5px',
      py: '2px',
    },
    pre: {
      m: 0,
      mb: '16px',
      p: ['14px', '18px'],
      borderRadius: '10px',
      backgroundColor: 'background_secondary',
      border: '1px solid',
      borderColor: 'border_color',
      overflowX: 'auto',
      fontSize: ['13px', '14px'],
      lineHeight: 1.6,
      code: {
        background: 'none',
        border: 0,
        borderRadius: 0,
        p: 0,
        fontSize: 'inherit',
      },
    },
    // Figures carry the GIFs and screenshots. The margin lives here rather than
    // on the media itself, so an uncaptioned figure and a captioned one sit the
    // same distance from the surrounding copy.
    figure: {
      m: 0,
      my: ['24px', '30px'],
    },
    'figure img, figure video': {
      display: 'block',
      width: '100%',
      height: 'auto',
      borderRadius: '10px',
      border: '1px solid',
      borderColor: 'border_color',
      // Neutral backdrop while a GIF or screenshot is still arriving, instead of
      // the copy jumping against a transparent gap.
      backgroundColor: 'background_secondary',
    },
    figcaption: {
      mt: '10px',
      fontSize: ['13px', '14px'],
      lineHeight: 1.6,
      color: 'text_secondary',
      textAlign: 'center',
    },
    // Loose images, for anything written as plain markdown outside a figure.
    img: {
      maxWidth: '100%',
      height: 'auto',
      borderRadius: '10px',
      display: 'block',
      my: ['20px', '26px'],
    },
    hr: {
      border: 0,
      borderTop: '1px solid',
      borderColor: 'border_color',
      my: ['28px', '34px'],
    },
    // display:block + overflow-x is the standard way to let a wide table scroll
    // inside a fixed reading column. The price matrix has six columns and will
    // not fit 760px on a phone, and a squeezed table is less readable than one
    // the reader swipes.
    table: {
      display: 'block',
      maxWidth: '100%',
      overflowX: 'auto',
      borderCollapse: 'collapse',
      mb: '16px',
      fontSize: ['14px', '15px'],
    },
    'th, td': {
      whiteSpace: 'nowrap',
    },
    // The leading column is usually a label that can wrap; the figures are what
    // need to stay on one line.
    'td:first-of-type, th:first-of-type': {
      whiteSpace: 'normal',
      minWidth: '150px',
    },
    'th, td': {
      textAlign: 'left',
      p: '10px 12px',
      border: '1px solid',
      borderColor: 'border_color',
    },
    th: {
      backgroundColor: 'background_secondary',
      color: 'heading',
      fontWeight: 600,
    },
  },

  // Comparison pages only
  compareMeta: {
    fontSize: ['13px', '14px'],
    lineHeight: 1.6,
    color: 'text_secondary',
    m: 0,
  },
  otherNav: {
    mt: ['38px', '46px'],
    pt: ['24px', '28px'],
    borderTop: '1px solid',
    borderColor: 'border_color',
  },
  otherNavTitle: {
    fontSize: ['15px', '16px'],
    fontWeight: 700,
    color: 'heading',
    m: 0,
    mb: '12px',
  },
  otherNavList: {
    listStyle: 'none',
    m: 0,
    p: 0,
    display: 'flex',
    flexWrap: 'wrap',
    gap: ['8px', '10px'],
  },
  // Pill links rather than a bulleted list: this is navigation between sibling
  // pages, not part of the argument above it.
  otherNavLink: {
    display: 'inline-block',
    fontSize: ['13px', '14px'],
    lineHeight: 1.4,
    color: 'text',
    textDecoration: 'none',
    py: '7px',
    px: '12px',
    borderRadius: '999px',
    border: '1px solid',
    borderColor: 'border_color',
    '&:hover': {
      color: 'heading',
      borderColor: 'heading',
    },
  },
  // Trademark and sourcing note. Deliberately quiet — it has to be present and
  // readable, not prominent.
  disclaimer: {
    mt: ['28px', '34px'],
    fontSize: ['12px', '13px'],
    lineHeight: 1.6,
    color: 'text_secondary',
    a: {
      color: 'inherit',
    },
  },

  // Comparison card grid (/blog). A band set off from the reading list above it,
  // so the two listings do not read as one long column.
  compareSection: {
    mt: ['46px', '60px'],
    pt: ['34px', '44px'],
    borderTop: '1px solid',
    borderColor: 'border_color',
  },
  compareEyebrow: {
    fontSize: ['12px', '13px'],
    lineHeight: 1.4,
    letterSpacing: '0.06em',
    textTransform: 'uppercase',
    color: 'text_secondary',
    m: 0,
    mb: ['10px', '12px'],
  },
  compareHeading: {
    fontSize: ['26px', '30px', '34px'],
    lineHeight: [1.2, 1.18],
    letterSpacing: ['-0.02em', '-0.025em'],
    color: 'heading',
    fontWeight: 700,
    m: 0,
    mb: ['10px', '12px'],
  },
  compareIntro: {
    fontSize: ['15px', '16px'],
    lineHeight: 1.7,
    color: 'text_secondary',
    m: 0,
    maxWidth: '560px',
  },
  // auto-fit rather than a fixed column count: the grid reflows from one column
  // on a phone to as many as fit, without a breakpoint per count — which matters
  // because the number of published comparisons changes over time.
  compareGrid: {
    display: 'grid',
    gridTemplateColumns: ['1fr', 'repeat(auto-fit, minmax(240px, 1fr))'],
    gap: ['14px', '18px'],
    mt: ['26px', '34px'],
  },
  compareCard: {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    p: ['18px', '20px'],
    borderRadius: '14px',
    border: '1px solid',
    borderColor: 'border_color',
    backgroundColor: 'background',
    transition: 'all 0.2s',
    '&:hover': {
      borderColor: 'heading',
      boxShadow: '0 6px 20px rgba(17, 24, 39, 0.07)',
    },
  },
  compareLogo: {
    display: 'flex',
    alignItems: 'center',
    height: '46px',
    px: '14px',
    mb: ['16px', '20px'],
    alignSelf: 'flex-start',
    borderRadius: '10px',
    border: '1px solid',
    borderColor: 'border_color',
    backgroundColor: 'background_secondary',
  },
  compareLogoImg: {
    maxHeight: '22px',
    maxWidth: '120px',
    display: 'block',
  },
  compareWordmark: {
    fontSize: ['16px', '17px'],
    fontWeight: 700,
    letterSpacing: '-0.01em',
    color: 'heading',
    whiteSpace: 'nowrap',
  },
  compareCardTitle: {
    fontSize: ['16px', '17px'],
    lineHeight: 1.35,
    color: 'heading',
    fontWeight: 700,
    m: 0,
    mb: '8px',
  },
  compareCardTitleLink: {
    color: 'inherit',
    textDecoration: 'none',
    // Stretched link: the whole card is the hit area, while the markup keeps a
    // real anchor on the title for screen readers and for the link list.
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: 0,
    },
  },
  compareCardCopy: {
    fontSize: ['14px', '15px'],
    lineHeight: 1.6,
    color: 'text',
    m: 0,
    mb: ['14px', '16px'],
  },
  // mt:auto pins the chip and links to the bottom, so cards with different copy
  // lengths still line up across a row.
  compareChip: {
    fontSize: ['12px', '13px'],
    lineHeight: 1.5,
    color: 'text_secondary',
    m: 0,
    // Pins the chip and the links below it to the bottom, so cards with
    // different copy lengths still line up across a row.
    mt: 'auto',
    mb: '14px',
    py: '8px',
    px: '10px',
    borderRadius: '8px',
    backgroundColor: 'background_secondary',
    strong: {
      color: 'heading',
      fontWeight: 700,
    },
  },
  compareChipVs: {
    color: 'text_secondary',
    fontWeight: 400,
  },
  compareCardLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    m: 0,
    fontSize: ['13px', '14px'],
    lineHeight: 1.4,
  },
  compareCardLink: {
    color: 'heading',
    fontWeight: 600,
    textDecoration: 'none',
    '&:hover': { color: 'accent' },
  },
  compareCardLinkMuted: {
    color: 'text_secondary',
    textDecoration: 'none',
    // Above the stretched title link, so the secondary link stays clickable.
    position: 'relative',
    zIndex: 1,
    '&:hover': { color: 'heading' },
  },
};

export default blogStyles;
