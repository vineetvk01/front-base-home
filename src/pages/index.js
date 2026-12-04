/** @jsxImportSource theme-ui */
import { useEffect } from 'react';
import { ThemeUIProvider } from 'theme-ui';
import { StickyProvider } from '../contexts/app/app.provider';
import theme from 'theme';
import SEO from 'components/seo';
import Layout from 'components/layout';
import Banner from '../sections/banner';
import ProductPreview from '../sections/product-preview';
import Benefits from '../sections/benefits';
import Features from '../sections/features';
import Pricing, { plans } from '../sections/pricing';
import Faq, { faqData } from '../sections/faq';
import { canonicalFor } from 'lib/site';
import JsonLd from 'components/json-ld';
import {
  faqPageSchema,
  graph,
  organizationSchema,
  softwareApplicationSchema,
} from 'lib/structured-data';

export default function IndexPage() {
  // Arriving from /privacy or /terms as "/#pricing", the browser's own jump to
  // the anchor happens before this page's sections have rendered, so it ends up
  // back at the top. Re-run the scroll once after mount, when the targets exist.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    // One frame is not always enough — the hero video and the preview frame can
    // still be settling — so give layout a brief moment before measuring.
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <ThemeUIProvider theme={theme}>
      <StickyProvider>
        <Layout>
          <SEO
            // Both of these are length-budgeted: titles are cut by Google at
            // roughly 60 characters and descriptions at roughly 155, and the
            // previous pair ran to 70 and 208 — truncated mid-sentence in the
            // result snippet.
            title="Frontbase — Newsletter software priced per email sent"
            description="A newsletter platform with unlimited subscribers on every plan. Pay per email sent, not per subscriber. From $19 a month."
            canonical={canonicalFor('/')}
          />
          <JsonLd
            data={graph(
              organizationSchema(),
              softwareApplicationSchema(plans),
              faqPageSchema(faqData)
            )}
          />
          <Banner />
          <ProductPreview />
          <Benefits />
          <Features />
          <Pricing />
          <Faq />
          {/* <SamplePortals /> */}
        </Layout>
      </StickyProvider>
    </ThemeUIProvider>
  );
}
