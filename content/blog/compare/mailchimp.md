---
title: 'Frontbase vs Mailchimp: a Mailchimp alternative built for newsletters'
description: 'Mailchimp bills by contact count; Frontbase by email sent. Cost, features, and where a marketing suite beats a newsletter platform.'
seoTitle: 'Frontbase vs Mailchimp: a newsletter-first alternative'
date: '2026-12-04'
author: 'Frontbase'
competitor: 'Mailchimp'
pricingSource: 'mailchimp.com/pricing/marketing'
pricingAsOf: 'December 4, 2026'
# STILL A DRAFT — one thing left to fill in. mailchimp.com/pricing/marketing
# computes prices from a contact-count selector and renders them in the
# currency of whoever is looking, so the tier prices could not be verified
# automatically. Open the page, set the contact selector to 1,000 / 4,000 /
# 10,000 / 50,000 / 100,000, read the Essentials and Standard prices in USD,
# fill in the rows marked "verify", then delete this comment and `draft: true`.
#
# Two traps when you read those numbers off the page:
#  - Mailchimp is currently advertising 50% off for 12 months, and the headline
#    figures on the page ALREADY include that discount. The table below should
#    quote the regular price, with the promo mentioned separately.
#  - Check which currency the page served you before copying a figure.
#
# Verified from the page on December 4, 2026: Free is capped at 250 contacts and
# 500 sends a month (250/day). Monthly send allowances are 10x contacts on
# Essentials, 12x on Standard, 15x on Premium, with overages past that.
# Automation flows: none on Free, up to 4 flow steps on Essentials, up to 200
# flows on Standard and Premium. A/B and multivariate testing are listed under
# Premium. The Essentials contact ceiling was not stated on the page.
draft: true
tags:
  - mailchimp alternative
  - newsletter pricing
  - newsletter platform comparison
---

Mailchimp is a marketing suite. It does email, but it also does landing pages,
ads, predictive segments, e-commerce automations and a CRM, and it is priced and
organised accordingly.

Frontbase does one thing: it sends a newsletter and hosts its archive. If your
email programme is a marketing stack, Mailchimp is probably the right shape. If
it is a publication, you are paying for a lot of surface area you will not open.

## The short version

Mailchimp bills by how many contacts are in your audience. Frontbase bills by how
many emails you send. For a publication those are very different meters: three
thousand people you have not mailed since last year are a line item on one and
invisible on the other.

Mailchimp also caps how much you can send relative to your contact count —
Essentials allows ten times your contacts per month, with overages past that — so
the two numbers are linked there in a way they are not here.

## What it costs a month

Both columns use the cheapest plan with room for the job: **one issue a week**,
about 4.3 emails per subscriber per month. Monthly billing, USD, at regular
prices rather than promotional ones.

| Contacts | Emails / month | Frontbase | Mailchimp |
| --- | --- | --- | --- |
| 1,000 | ~4,300 | $19 Starter | Essentials *(verify)* |
| 4,000 | ~17,300 | $49 Growth | Essentials *(verify)* |
| 10,000 | ~43,300 | $49 Growth | Essentials *(verify)* |
| 50,000 | ~216,700 | $126 Scale + overage | Essentials *(verify)* |
| 100,000 | ~433,300 | $212 Scale + overage | Standard *(verify)* |

How the Frontbase column is built: Starter is $19 for 10,000 emails a month,
Growth is $49 for 50,000 and Scale is $99 for 150,000. Past a plan's included
volume, additional email is $0.40 per thousand — so the 50,000-contact row is $99
plus about $27 of overage, and the 100,000-contact row is $99 plus about $113.

Three things to know about the Mailchimp column. It is free under 250 contacts,
which Frontbase is not — though the free plan allows only 500 sends a month.
Its contact tiers step in bands, so crossing a band by a single contact moves the
price. And Mailchimp is currently advertising 50% off for twelve months, so your
first year costs less than the figures above and your second year does not.

## Side by side

Where Mailchimp does more, this table says so.

| | Frontbase | Mailchimp |
| --- | --- | --- |
| What the price is based on | Emails sent | Contacts in the audience |
| Unlimited subscribers | Every plan | No — contact count sets the tier |
| Monthly send cap | The plan's email allowance, then $0.40 per thousand | 10x contacts on Essentials, 12x Standard, 15x Premium |
| Free plan | No, 14-day trial without a card | 250 contacts, 500 sends a month |
| Built for | A newsletter | A marketing programme |
| Hosted archive and signup page | Every plan | Landing pages and forms |
| AI drafting and subject lines | Every plan | Yes |
| Welcome automation | Every plan | Up to 4 flow steps on Essentials |
| Branching automations on opens and clicks | Growth and up | Up to 200 flows on Standard and Premium |
| A/B testing | Subject lines, Growth and up | Premium |
| Multivariate testing | No | Premium |
| API and webhooks | Growth and up | Marketing API |
| MCP / AI agent access | Growth and up, every action | Claude and ChatGPT apps for planning and drafting |
| Paid subscriptions | Scale, via Stripe | — |
| Dedicated sending IP | Scale | Add-on |
| Predictive segments | No | Standard and Premium |
| Websites, ads and e-commerce automations | No | Yes |

## Where Mailchimp is the better choice

- **Email is one channel of several.** If the same tool needs to handle ads,
  landing pages, a store and a CRM, Mailchimp is a suite and Frontbase is not.
- **You need multivariate testing or predictive segments.** Frontbase tests
  subject lines; it does not do multivariate, and it has no predictive scoring.
- **You are under 250 contacts and send rarely.** Mailchimp is free there.
- **Your automations are triggered by commerce events.** Frontbase branches on
  opens, clicks, tags and segments — not on carts and orders.

Frontbase is the better fit when you are publishing to readers rather than
running campaigns against contacts, and the bill should follow the send schedule.

<!-- MEDIA SLOT — replace this whole comment with the line below, swapping in
     your Cloudinary URL. A .gif works; the same delivery URL ending .mp4 is
     transcoded by Cloudinary and renders as a silent looping video at roughly a
     tenth of the bytes. The quoted string is the caption and is optional.

![Importing a Mailchimp audience export into Frontbase](https://res.cloudinary.com/ditoriefv/video/upload/production/blog/mailchimp-import.mp4 "Cleaned and unsubscribed contacts stay suppressed on import.")
-->

## Moving from Mailchimp

Export your audience from Mailchimp and import the CSV as it comes.
Unsubscribed and cleaned contacts stay suppressed on import, so nobody who opted
out gets re-mailed. Point your sending domain at Frontbase and the archive can
keep its existing URLs.

Scale includes migration help with the DNS and IP warm-up.

[Start a 14-day trial](/#pricing) — no credit card.
