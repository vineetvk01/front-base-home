// The GIF and screenshot library. Reference an entry from any post's markdown by
// its key, with no URL in the prose:
//
//   ![](gif:crab_crying_over_bill)
//
// The alt text and caption come from here too, so a GIF reused across three
// posts is described once and described consistently. Either can still be
// overridden at the call site when the same image is making a different point:
//
//   ![A different alt](gif:crab_crying_over_bill "A different caption")
//
// A key that does not exist here fails the build with the offending key named,
// rather than shipping a broken image — which is the main reason to keep this
// file rather than pasting URLs into the markdown. A mistyped Cloudinary URL
// looks fine in review and 404s in production.
//
// This is a .js file rather than .json so these comments can exist, and so each
// entry can carry a note about what the asset actually shows. The shape is
// otherwise plain data.
//
// On formats: upload the GIF to Cloudinary, then point `src` at the .mp4
// Cloudinary derives from it — the renderer turns an .mp4 or .webm into a
// silent looping video, which looks identical and is roughly a tenth of the
// bytes. Keep .gif only where the asset is small or the loop matters more than
// the weight.
const media = {
  // Both of these are animated GIFs on Cloudinary, delivered as .mp4 from the
  // same image/upload path — 192 KB -> 14 KB and 1,044 KB -> 86 KB respectively,
  // measured December 9 2026. Swap the extension back to .gif to compare.
  crab_crying_over_bill: {
    src: 'https://res.cloudinary.com/ditoriefv/image/upload/v1796754736/production/static-images/Mr_Krabs_Bills_GIF_wajrym.mp4',
    alt: 'Mr Krabs weeping over a stack of bills',
    caption: 'Every month, the same list, a bigger invoice.',
  },

  billing_waiter_spong_bob: {
    src: 'https://res.cloudinary.com/ditoriefv/image/upload/v1796754842/production/static-images/Season_4_Money_GIF_by_SpongeBob_SquarePants_bemaxh.mp4',
    alt: 'SpongeBob handing over a fistful of money',
    caption: 'Paying for what you actually sent, not for who is sitting on the list.',
  },

  // --- Slots below are declared but have no asset yet. Fill in `src` and the
  // --- matching post picks it up; until then the reference is commented out in
  // --- the markdown, so nothing breaks.
  //
  // per_subscriber_bill_climbing: {
  //   src: '',
  //   alt: 'A bill rising as a subscriber list grows',
  //   caption: 'The same newsletter, the same sending volume, a rising bill.',
  // },
  //
  // send_based_billing: {
  //   src: '',
  //   alt: 'Frontbase billing screen showing emails sent for the month',
  //   caption: 'Billed on sends: the meter moves when you publish, not when someone subscribes.',
  // },
  //
  // frontbase_vs_beehiiv_pricing: {
  //   src: '',
  //   alt: 'Frontbase and beehiiv pricing side by side at the same list size',
  //   caption: 'The same list, the same weekly send, two different meters.',
  // },
  //
  // beehiiv_import: {
  //   src: '',
  //   alt: 'Importing a beehiiv subscriber export into Frontbase',
  //   caption: 'A beehiiv export imports as it comes — unsubscribes stay suppressed.',
  // },
  //
  // kit_import: {
  //   src: '',
  //   alt: 'Importing a Kit subscriber export into Frontbase',
  //   caption: 'Tags come across as tags, so your segments survive the move.',
  // },
  //
  // substack_revenue_share: {
  //   src: '',
  //   alt: 'What a 10% revenue share costs as a paid newsletter grows',
  //   caption: 'A flat fee stops growing. A percentage does not.',
  // },
  //
  // substack_import: {
  //   src: '',
  //   alt: 'Importing a Substack subscriber export into Frontbase',
  //   caption: 'Free and paid subscribers come across as separate segments.',
  // },
  //
  // ghost_vs_frontbase_metering: {
  //   src: '',
  //   alt: 'Send frequency against list size on two different pricing models',
  //   caption: 'Ghost charges for who is on the list. Frontbase charges for what you send.',
  // },
  //
  // ghost_import: {
  //   src: '',
  //   alt: 'Importing a Ghost member export into Frontbase',
  //   caption: 'Member tiers come across as segments.',
  // },
  //
  // mailchimp_import: {
  //   src: '',
  //   alt: 'Importing a Mailchimp audience export into Frontbase',
  //   caption: 'Cleaned and unsubscribed contacts stay suppressed on import.',
  // },
};

export default media;
