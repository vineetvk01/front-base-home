---
title: 'Frontbase vs Ghost: two different bets on what a newsletter needs'
description: 'Ghost meters members and includes unlimited sends and a full CMS. Frontbase meters sends and never caps your list. An honest look at which one fits, including where Ghost is cheaper.'
seoTitle: 'Frontbase vs Ghost: members vs sends, compared'
date: '2026-12-09'
author: 'Frontbase'
competitor: 'Ghost'
pricingSource: 'ghost.org/pricing'
pricingAsOf: 'December 9, 2026'
tags:
  - ghost alternative
  - newsletter pricing
  - newsletter platform comparison
---

Ghost is the strongest product on this blog's comparison list, and it is the one
Frontbase overlaps with most awkwardly. Both bundle a website with the
newsletter. Both think the publication, not the marketing funnel, is the thing
you are building. Where they split is what gets counted.

Ghost counts members and lets you send as much as you like. Frontbase counts
emails and never caps the list. Which of those is cheaper depends almost
entirely on how often you publish — and for a lot of people the answer is Ghost.

## The short version

**If you publish often to a small list, Ghost is cheaper.** Its plans include
unlimited email sends, so a daily to 800 members costs the same as a monthly to
800 members. On Frontbase, a daily to 800 members is about 24,000 emails and
moves you from Starter to Growth.

**If your list is large and you publish weekly, Frontbase is cheaper.** Ghost's
Starter and Publisher plans both include 1,000 members, and the plan whose
included audience reaches 10,000 is Business at $199/month. A 10,000-subscriber
weekly on Frontbase is $49.

**If you want to run the software yourself, only Ghost can do that.** It is open
source and self-hostable. Frontbase is not, and no feature table closes that gap.

## What it costs

A note on what can honestly be put in this table. Ghost publishes prices only
for annual billing — the page has a monthly toggle, but no monthly figures are in
the page text — and it publishes them only at each plan's *included* member
count. Prices for list sizes in between come from an on-page slider and are not
published, so they are not guessed at here.

Both columns below are therefore annual billing. Frontbase annual is ten months'
price, so $19/month Starter is $190/year, or about $15.83/month.

| At 1,000 subscribers | Frontbase | Ghost |
| --- | --- | --- |
| Free newsletter, weekly | **$15.83/mo** Starter ($190/yr) | $18/mo Starter ($216/yr) |
| Free newsletter, daily | $40.83/mo Growth ($490/yr) | **$18/mo** Starter ($216/yr) |
| Paid subscriptions, weekly | $82.50/mo Scale ($990/yr) | **$29/mo** Publisher ($348/yr) |

Read that table honestly: Ghost wins two of three rows at this size. Its Starter
plan cannot take payments at all — Ghost lists no transaction fees on it because
paid subscriptions are not included — but Publisher at $29 can, with a **0%**
platform cut, and Frontbase does not offer paid subscriptions below Scale at
$99/month. For a small paid newsletter that difference is decisive and it is not
in our favour.

Frontbase's case is the other end of the curve. There is no member tier to
graduate out of, so the same weekly send costs $49 at 4,000 subscribers, $49 at
10,000, and $126 at 50,000 — while on Ghost the list size itself is what moves
you up a plan.

<!-- MEDIA SLOT — replace this whole comment with the line below, swapping in
     your Cloudinary URL. A .gif works; the same delivery URL ending .mp4 is
     transcoded by Cloudinary and renders as a silent looping video at roughly a
     tenth of the bytes. The quoted string is the caption and is optional.

![Send frequency against list size on two different pricing models](https://res.cloudinary.com/ditoriefv/video/upload/production/blog/ghost-vs-frontbase-metering.mp4 "Ghost charges for who is on the list. Frontbase charges for what you send.")
-->

## Side by side

Ghost figures are from its published plan comparison, annual billing.

| | Frontbase | Ghost |
| --- | --- | --- |
| What the price is based on | Emails sent | Members on the list |
| Included members | Unlimited, every plan | 1,000 Starter, 1,000 Publisher, 10,000 Business |
| Email sends | By plan, $0.40 per extra thousand | Unlimited, every plan |
| Free plan | No, first 1,000 emails free without a card | No, free trial offered |
| Self-hostable | No | Yes, open source |
| Platform branding in your emails | Removed from Growth up | Whitelabel on every plan |
| Full CMS with themes | No, archive and signup page only | Yes, custom themes from Publisher |
| Hosted archive and signup page | Every plan | Yes |
| Custom domain | Every plan | Yes |
| Staff users | Every plan | 1 Starter, 3 Publisher, 15 Business |
| Newsletters per publication | Every plan | 1 Starter, 3 Publisher, 10 Business |
| Paid subscriptions | Scale, via Stripe | Publisher and up, 0% platform cut |
| Branching automations on clicks | Growth and up | — |
| A/B testing on subject lines | Growth and up | — |
| Public API | Growth and up | Content API all plans, Admin API from Publisher |
| MCP / AI agent access | Growth and up, every action | — |
| Webhooks | Growth and up | Publisher and up |
| Dedicated sending IP | Scale | Custom plan |
| SSO / SAML | Scale | Custom plan only |
| Custom SSL certificate | Included | + $50/mo on Business |

## Where Ghost is the better choice

- **You publish more often than weekly.** Unlimited sends on every plan is a
  genuinely better deal than send-metering if your frequency is high and your
  list is not yet large.
- **You want a real website, not an archive.** Ghost ships a CMS with themes you
  can customise or replace. Frontbase gives you a hosted archive and a signup
  page, and that is the whole of it.
- **You want to own the stack.** Self-hosting the open-source version is an
  option Frontbase cannot match at any price.
- **You are running a small paid newsletter.** Publisher at $29/month with a 0%
  cut beats Scale at $99/month until your list outgrows 1,000 members.
- **You need more than one person in the back end.** Ghost includes 3 staff
  users on Publisher and 15 on Business.

Frontbase is the better fit for a weekly or fortnightly newsletter to a list that
is already large or growing quickly, where a member cap is the thing you would
keep running into and a site builder is not what you need.

<!-- MEDIA SLOT — replace this whole comment with the line below, swapping in
     your Cloudinary URL. A .gif works; the same delivery URL ending .mp4 is
     transcoded by Cloudinary and renders as a silent looping video at roughly a
     tenth of the bytes. The quoted string is the caption and is optional.

![Importing a Ghost member export into Frontbase](https://res.cloudinary.com/ditoriefv/video/upload/production/blog/ghost-import.mp4 "Member tiers come across as segments.")
-->

## Moving from Ghost

Export your members from Ghost and import the CSV as it comes. Free and paid
members arrive as separate segments, and anyone who unsubscribed stays
suppressed on import.

Two things to plan for rather than upload. Paid subscriptions bill through
Ghost's Stripe connection, so those relationships are migrated rather than
copied — and if you are on a custom Ghost theme, there is no equivalent to port
it to, because Frontbase does not have themes. If your site is the reason you are
on Ghost, that is a reason to stay on Ghost.

Scale includes migration help with the DNS and warm-up.

[Send your first 1,000 emails free](/#pricing) — no credit card, no time limit.
