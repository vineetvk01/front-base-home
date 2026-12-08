---
title: 'Per-subscriber pricing punishes the thing you are trying to do'
description: 'Most newsletter platforms bill for the size of your list, not the email you send. What that does to the economics of growing a newsletter.'
seoTitle: 'Why per-subscriber newsletter pricing punishes growth'
date: '2026-12-04'
author: 'Frontbase'
tags:
  - pricing
  - newsletters
---

Every newsletter platform wants you to grow your list. Most of them also charge
you more the moment you do.

That is the odd bargain at the centre of newsletter software. You are sold on
audience growth, and then billed on audience size — two prices that move in the
same direction, except only one of them is a cost to the person running the
newsletter.

## What per-subscriber pricing actually bills for

A subscriber sitting in a database costs a platform close to nothing. A row of
text, an index entry, a few bytes of preference state. The real cost of running a
newsletter is **delivery**: the sending infrastructure, the IP reputation
management, the bounce handling, the complaint feedback loops, the retries.

Those costs scale with emails sent, not with rows stored. A list of 50,000
people you email once a month is a quarter of the sending volume of a list of
50,000 people you email weekly — but on per-subscriber pricing, both pay
identically.

So the bill you receive is not really a bill for what the platform does for you.
It is a bill indexed to how successful you have been, which is a different thing
entirely.

![](gif:crab_crying_over_bill)

## Three places it bites

**Inactive subscribers become a line item.** Every list accumulates people who
stopped opening a year ago. On per-subscriber pricing you pay rent on them every
month, which turns list hygiene from a deliverability practice into a cost-cutting
exercise. You end up pruning people you would rather have tried to win back.

**Publishing less does not cost less.** A newsletter that goes out twice a month
instead of weekly halves its sending volume and saves nothing. The one lever you
have over your actual resource consumption is disconnected from your bill.

**Growth arrives as a surprise invoice.** A post does well, five thousand people
sign up in a weekend, and you cross a pricing tier. The tier boundary has nothing
to do with your revenue timing — the subscribers arrived today, the money from
them arrives much later, if at all. The platform has effectively made you prepay
for an audience you have not monetised yet.

None of this is malicious. Per-subscriber pricing is simple to explain and it
maps loosely enough to value that it survived as the industry default. But it is
a proxy, and like most proxies it stops behaving once you lean on it.

## Paying per email sent

The alternative is to bill the thing that costs money: each email that leaves the
building.

What changes in practice:

- **Your list can be as large as it is.** Unlimited subscribers stops being a
  premium feature, because storing them was never the expensive part.
- **Your bill tracks your publishing rhythm.** Send twice as often and you pay
  twice as much; take a month off and you pay for a month off.
- **Re-engagement becomes affordable.** Keeping a dormant segment around costs
  nothing until you decide to email it, so a win-back campaign is a decision about
  deliverability rather than about your subscription tier.
- **Growth is no longer a cliff.** Signups do not move your bill on their own.
  The next send does, in proportion to how many more people are on it.

It is worth being clear about the trade. Per-email pricing is less predictable
month to month if your schedule is irregular, and a very large list mailed very
frequently will pay real money — as it should, because that is genuinely a lot of
sending. What it will not do is charge you for an audience you are not currently
talking to.

![](gif:billing_waiter_spong_bob)

## The question worth asking your platform

Not "how much per month" but: *what am I being charged for, and does it move when
my costs move?*

If the answer is that your bill is pinned to the size of a database table, you
are paying for the wrong noun.

---

*Frontbase is a newsletter platform with unlimited subscribers on every plan,
priced per email sent. [Have a look](/#pricing).*
