---
title: 'Frontbase vs Substack: a flat fee instead of a cut of your revenue'
description: 'Substack is free to publish and takes 10% of paid subscriptions. Frontbase charges a flat monthly fee and takes nothing. Where the crossover is, and where Substack still wins.'
seoTitle: 'Frontbase vs Substack: flat fee vs revenue share'
date: '2026-12-09'
author: 'Frontbase'
competitor: 'Substack'
priceAnchor: '1,000 paid subscribers'
priceUs: '$99'
priceThem: '$800'
pricingSource: 'substack.com/pricing'
pricingAsOf: 'December 9, 2026'
tags:
  - substack alternative
  - newsletter pricing
  - newsletter platform comparison
---

Substack costs nothing to publish on. No monthly fee, no subscriber limit, no
send limit — its own pricing page is unambiguous about all three. If your
newsletter is free, Substack is cheaper than Frontbase and this page should not
talk you out of it.

The comparison only becomes interesting when you charge readers. At that point
Substack stops being free and starts taking a percentage, and a percentage of a
growing number grows.

## The short version

Substack's wording is "you keep 90% of what you earn, minus credit card fees."
So at **1,000 paid subscribers at $8/month** its cut is about **$800/month**.
Frontbase puts paid subscriptions on Scale, which is **$99/month flat**, and
takes nothing from your subscription revenue.

The crossover is around **$990/month of subscription revenue** — roughly 124
paid subscribers at $8. Below that, Substack's 10% is less than $99 and Substack
is the cheaper option. Above it, the flat fee is.

Substack also charges a **one-time $50** for a custom domain. Frontbase includes
one on every plan.

## What a paid newsletter costs

Stripe's fees are left out of both columns because both platforms pass them
through — Substack states 2.9% + 30¢ per payment on US cards plus 0.7% for
recurring billing, and Frontbase's paid subscriptions run on Stripe too. What is
left is what each platform itself keeps.

| Paid subscribers at $8/mo | Subscription revenue | Substack's cut | Frontbase | Difference |
| --- | --- | --- | --- | --- |
| 50 | $400/mo | $40 | $99 Scale | Substack is $59/month cheaper |
| ~124 | $990/mo | ~$99 | $99 Scale | About the same |
| 250 | $2,000/mo | $200 | $99 Scale | **$101/month less** |
| 1,000 | $8,000/mo | $800 | $99 Scale | **$701/month less** |
| 5,000 | $40,000/mo | $4,000 | $99 Scale | **$3,901/month less** |

Substack publishes a worked example that makes the all-in version of this
concrete: at $8 a month you keep **$6.61** per paid subscriber after its cut and
Stripe's fees, which it puts at **$79,344 a year** on 1,000 paid subscribers.
Run the same 1,000 subscribers through Frontbase Scale — same Stripe fees, no
platform cut, minus $1,188 of annual plan fees — and you keep about **$87,756**.
A difference of roughly **$8,400 a year**, on identical revenue.

Scale includes 150,000 emails a month, so a weekly issue to a list of 1,000 paid
and 20,000 free subscribers sits well inside it.

<!-- MEDIA SLOT — replace this whole comment with the line below, swapping in
     your Cloudinary URL. A .gif works; the same delivery URL ending .mp4 is
     transcoded by Cloudinary and renders as a silent looping video at roughly a
     tenth of the bytes. The quoted string is the caption and is optional.

![What a 10% revenue share costs as a paid newsletter grows](https://res.cloudinary.com/ditoriefv/video/upload/production/blog/substack-revenue-share.mp4 "A flat fee stops growing. A percentage does not.")
-->

## Side by side

| | Frontbase | Substack |
| --- | --- | --- |
| What the price is based on | Emails sent | A share of paid subscription revenue |
| Platform fee to publish | $19–$99/month | None |
| Cut of your subscription revenue | None | 10% ("you keep 90%") |
| Unlimited subscribers | Every plan | Yes |
| Free plan | No, first 1,000 emails free without a card | Yes, free at any list size |
| Custom domain | Every plan | One-time $50 |
| Hosted archive and signup page | Every plan | Yes |
| Welcome automation | Every plan | Welcome email |
| Branching automations on clicks | Growth and up | — |
| Public API | Growth and up | — |
| MCP / AI agent access | Growth and up, every action | — |
| Webhooks | Growth and up | — |
| Paid subscriptions | Scale, via Stripe | Yes, on the 90/10 split |
| Dedicated sending IP | Scale | — |
| SSO / SAML | Scale | — |
| Podcast and video hosting | No | Free, including livestreams |
| Mobile app for readers | No | iPhone and Android |
| Discovery network | No | Notes, Recommendations and Chat |

## Where Substack is the better choice

- **Your newsletter is free and you have no plan to charge.** Substack costs you
  nothing at any list size. Nothing here beats nothing.
- **You want the audience network.** Notes, Recommendations and the app are real
  distribution — Substack sends writers subscribers they did not go out and get.
  Frontbase has no equivalent and will not pretend otherwise.
- **You publish podcast or video.** Substack hosts both free, with livestreams
  and a private feed for paid subscribers. Frontbase hosts neither.
- **You are starting from nothing today.** Substack is a shorter path from
  decision to first published issue than any self-serve platform, including this
  one.

Frontbase is the better fit once paid subscriptions are working. A 10% share is
cheap when revenue is small and expensive when it is not, which is the opposite
of how you want a cost to behave, and the crossover arrives earlier than most
people expect — at about 124 paid subscribers.

<!-- MEDIA SLOT — replace this whole comment with the line below, swapping in
     your Cloudinary URL. A .gif works; the same delivery URL ending .mp4 is
     transcoded by Cloudinary and renders as a silent looping video at roughly a
     tenth of the bytes. The quoted string is the caption and is optional.

![Importing a Substack subscriber export into Frontbase](https://res.cloudinary.com/ditoriefv/video/upload/production/blog/substack-import.mp4 "Free and paid subscribers come across as separate segments.")
-->

## Moving from Substack

Export your subscriber list from Substack and import the CSV as it comes. Free
and paid subscribers arrive as separate segments, so your paid tier stays a paid
tier. People who unsubscribed stay suppressed on import.

Paid subscriptions are the part that needs planning rather than a file upload:
billing relationships live in Substack's Stripe account, not yours, so existing
subscribers are migrated or re-subscribed rather than copied across. Scale
includes migration help, and this is the case it is for.

If you are on a custom domain already, your archive can keep its existing URLs.

[Send your first 1,000 emails free](/#pricing) — no credit card, no time limit.
