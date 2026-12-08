/** @jsxImportSource theme-ui */
import { Container, Flex, Button, Image, Text } from 'theme-ui';
import { DrawerProvider } from '../../contexts/drawer/drawer.provider';
import MobileDrawer from './mobile-drawer';
import NavLink from './nav-link';
import menuItems from './header.data';
import { nudgeEmailForm, HERO_FORM_ANCHOR_ID } from 'lib/nudge-email-form';

// Absolute, like the footer's copy: a relative URL resolves against the
// current directory and 404s on nested routes such as /blog/compare/<slug>.
const LogoDark = '/assets/gravity-icon.png';

export default function Header({ className }) {
  // The header also renders on /privacy and /terms, which have no signup form —
  // there the CTA has to go home to find one rather than fire into nothing.
  const handleGetStarted = () => {
    if (
      typeof document !== 'undefined' &&
      document.getElementById(HERO_FORM_ANCHOR_ID)
    ) {
      nudgeEmailForm();
      return;
    }
    window.location.href = '/';
  };

  return (
      <DrawerProvider>
        <header sx={styles.header} className={className} id="header">
          <Container sx={styles.container}>
            {/* One link around the icon and the wordmark: the two read as a
                single brand, and previously only the icon was clickable. The
                image is alt="" because the text beside it inside the same
                anchor already names the destination — alt text here would make
                a screen reader announce the brand twice. */}
            <a href="/" sx={styles.brand} aria-label="Frontbase — home">
              <Image
                src={LogoDark}
                alt=""
                aria-hidden="true"
                sx={styles.brandMark}
              />
              <Text as="span" variant="heading" sx={styles.brandName}>
                FrontBase
              </Text>
            </a>
            <Flex as="nav" sx={styles.nav}>
              {menuItems.map(({ path, label, onClick }, i) => (
                <NavLink key={i} path={path} label={label} onClick={onClick} />
              ))}
            </Flex>

            <Button
              variant="primary"
              aria-label="Get started"
              onClick={handleGetStarted}
              sx={styles.cta}
            >
              Get started
            </Button>
            <MobileDrawer />
          </Container>
        </header>
      </DrawerProvider>
  );
}

const styles = {
  header: {
    color: 'text',
    fontWeight: 'body',
    py: 4,
    width: '100%',
    position: 'absolute',
    top: 0,
    left: 0,
    backgroundColor: 'transparent',
    transition: 'all 0.4s ease',
    '&.sticky': {
      position: 'fixed',
      backgroundColor: 'background',
      color: '#000000',
      boxShadow: '0 1px 2px rgba(0, 0, 0, 0.06)',
      py: 3,
      'nav > a': {
        color: 'text',
      },
    },
  },
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  // Brand is one unit so the flex row has a single left-hand child to balance
  // the nav and CTA against.
  brand: {
    display: 'flex',
    alignItems: 'center',
    // Was 8px here plus a 15px margin-right inside the old Logo component — 23px
    // all told, which read as two separate elements rather than one wordmark.
    gap: '7px',
    flexShrink: 0,
    textDecoration: 'none',
    color: 'inherit',
    cursor: 'pointer',
  },
  brandMark: {
    width: '30px',
    height: 'auto',
    display: 'block',
    flexShrink: 0,
  },
  brandName: {
    fontSize: ['17px', '18px', null, null, '19px'],
    // Bolder than the theme's heading weight (500), so the wordmark holds its
    // own against the nav rather than reading as body copy.
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '-0.01em',
    whiteSpace: 'nowrap',
    color: 'inherit',
  },
  cta: {
    flexShrink: 0,
    // The bar's own type scale — smaller than the in-page buttons, which carry
    // the hero and pricing CTAs and should stay the louder ones.
    fontSize: ['13px', '14px'],
    fontWeight: 600,
    py: ['9px', '10px'],
    px: ['14px', '18px'],
    borderRadius: '10px',
    // Below 1024px the nav is display:none, so without ml:auto the container's
    // space-between strands this button in the middle of the bar instead of
    // next to the menu icon. From 1024px the nav's own ml:auto takes the space
    // and the button only needs a small gap after it.
    ml: ['auto', null, null, null, 3, 4],
  },
  nav: {
    // ml:auto absorbs the free space, so the nav sits right-aligned next to the
    // CTA rather than centred in the bar.
    ml: 'auto',
    display: 'none',
    '@media screen and (min-width: 1024px)': {
      display: 'block',
    },
    a: {
      // Was theme index 2 (16px) — brought down with the rest of the bar.
      fontSize: '15px',
      fontWeight: 'body',
      // The scroll links render an <a> with no href, so the browser never
      // styled them as links. Real routes (Blog) do carry an href and arrived
      // underlined and visited-purple until these two were set explicitly.
      color: 'text',
      textDecoration: 'none',
      px: [4, null, null, null, 3, 4, 4],
      cursor: 'pointer',
      lineHeight: '1.2',
      whiteSpace: 'nowrap',
      transition: 'all 0.15s',
      '&:hover': {
        color: 'primary',
      },
      '&.active': {
        color: 'primary',
      },
    },
  },
};
