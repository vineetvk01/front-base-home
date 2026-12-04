// Mixpanel wrapper. Everything in here is a no-op unless
// NEXT_PUBLIC_MIXPANEL_TOKEN is set at build time, so a local build or a fork
// with no token runs normally instead of throwing — and so development traffic
// does not land in production's project.
//
// NEXT_PUBLIC_ is required: this site is a static export, so the value is
// inlined into the browser bundle at build time and there is no server to read
// it at runtime. Set it wherever the site is built (Netlify project settings or
// a .env file) — see the README.
//
// The token is public by design: it is visible in the bundle to anyone who
// looks. That is how Mixpanel's browser SDK works; it is a write-only
// identifier, not a secret.
//
// The SDK is loaded with a dynamic import rather than a static one. Imported
// statically it lands in the _app chunk, which took First Load JS from 82 kB to
// 222 kB on every page — a real cost to the landing page's LCP in exchange for
// analytics that nothing is waiting on. This way it comes down in its own chunk,
// after first paint.
const TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;

const enabled = () => Boolean(TOKEN) && typeof window !== 'undefined';

// Module-level, not a React ref: loading has to survive route changes, and _app
// mounts once per full page load.
let pending = null;

const ensure = () => {
  if (!enabled()) return null;
  if (pending) return pending;

  pending = import('mixpanel-browser').then(({ default: mixpanel }) => {
    mixpanel.init(TOKEN, {
      // Page views are sent from the router hook in _app, so the SDK's own
      // auto-capture would double-count every navigation.
      track_pageview: false,
      persistence: 'localStorage',
      // Unbatched: a click on a blog link navigates away immediately, and a
      // queued batch does not survive the unload. Traffic here is far too low
      // for the saved requests to matter.
      batch_requests: false,
      debug: process.env.NODE_ENV === 'development',
    });
    return mixpanel;
  });

  return pending;
};

// Called from _app once the page is idle, so the SDK is in memory well before
// anyone has finished reading enough of the page to click a link. Without this
// the chunk would not start downloading until the first event, and an event
// that triggers a navigation would have nothing to send with.
export const preloadAnalytics = () => {
  if (!enabled()) return;
  const start = () => ensure();
  if (typeof window.requestIdleCallback === 'function') {
    window.requestIdleCallback(start, { timeout: 2000 });
  } else {
    window.setTimeout(start, 1000);
  }
};

export const track = (event, properties = {}) => {
  const loading = ensure();
  if (!loading) return;
  loading.then((mixpanel) => mixpanel.track(event, properties));
};

// For events that immediately precede a navigation. sendBeacon hands the
// request to the browser, which delivers it even after the page is gone; a
// normal XHR is cancelled on unload, which would silently drop most outbound
// link clicks.
//
// If the SDK chunk has not arrived yet the event is lost — preloadAnalytics
// makes that a narrow window (a click in the first second or so), and the
// alternative is shipping 140 kB on every page to close it.
export const trackBeforeNavigation = (event, properties = {}) => {
  const loading = ensure();
  if (!loading) return;
  loading.then((mixpanel) =>
    mixpanel.track(event, properties, { transport: 'sendBeacon' })
  );
};

export const trackPageView = (path) => {
  const loading = ensure();
  if (!loading) return;
  const title = document.title;
  const referrer = document.referrer || null;
  loading.then((mixpanel) =>
    mixpanel.track('Page Viewed', { path, title, referrer })
  );
};

// Ties the anonymous visitor to the address they signed up with, so their
// earlier page views join up with the signup instead of sitting under a
// separate anonymous id.
export const identifyByEmail = (email) => {
  const loading = ensure();
  if (!loading || !email) return;
  loading.then((mixpanel) => {
    mixpanel.identify(email);
    mixpanel.people.set({ $email: email });
  });
};

// Event names in one place, so a typo is an undefined at the call site rather
// than a second series quietly appearing in the Mixpanel UI.
export const EVENTS = {
  PAGE_VIEWED: 'Page Viewed',
  BLOG_POST_CLICKED: 'Blog Post Clicked',
  COMPARISON_CLICKED: 'Comparison Clicked',
  SIGNUP_SUBMITTED: 'Signup Email Submitted',
  SIGNUP_FAILED: 'Signup Email Failed',
};
