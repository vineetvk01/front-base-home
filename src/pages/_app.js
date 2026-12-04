import { useEffect } from 'react';
import Router from 'next/router';
import 'react-multi-carousel/lib/styles.css';
import 'rc-drawer/assets/index.css';
// Variable DM Sans: one file covers weights 100-1000 plus the optical-size axis,
// replacing the three static cuts we used to ship. `opsz` lets the browser adjust
// letterforms between 48px display headings and 14px UI text automatically.
import '@fontsource-variable/dm-sans/opsz.css';
import { preloadAnalytics, trackPageView } from 'lib/analytics';

export default function CustomApp({ Component, pageProps }) {
  useEffect(() => {
    // Pulls the Mixpanel chunk down once the page is idle, so it is ready
    // before anyone clicks a link but is not in the critical path.
    preloadAnalytics();

    // Two sources of page views, which between them cover both kinds of
    // navigation on this site. This effect runs once per full page load, which
    // is what the header and blog links do (plain <a href>). routeChangeComplete
    // covers the client-side transitions that next/link makes, where _app is
    // never remounted and this effect would not run again.
    trackPageView(window.location.pathname + window.location.search);

    const handleRouteChange = (url) => trackPageView(url);
    Router.events.on('routeChangeComplete', handleRouteChange);
    return () => Router.events.off('routeChangeComplete', handleRouteChange);
  }, []);

  return <Component {...pageProps} />;
}
