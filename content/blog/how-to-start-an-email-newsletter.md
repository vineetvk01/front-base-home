---
title: 'How to start an email newsletter that actually reaches the inbox'
description: 'A practical guide to launching a newsletter: authenticating your sending domain, building a list that consents, picking a frequency you can hold, and measuring what still means something.'
seoTitle: 'How to create an email newsletter: a practical guide'
date: '2026-12-10'
author: 'Frontbase'
requirementsAsOf: 'December 10, 2026'
tags:
  - how to start a newsletter
  - email deliverability
  - email marketing
---

Most guides to starting a newsletter are a list of ten steps where nine are
about writing and one, near the bottom, mentions "legal compliance." That order
is backwards. You can write a wonderful first issue and have it land in spam,
and no amount of subject-line advice will fix that.

So this one is ordered by what actually determines whether a newsletter works:
the sending setup first, the list second, the writing third. The boring part
comes first because it is the part that is irreversible — a domain with a
damaged sending reputation is much harder to fix than a dull subject line.

## 1. Decide what it is, in one sentence

Before tooling, finish this sentence: *"Every week, [who] gets [what] so they can
[do what]."*

If you cannot fill in the blanks, the newsletter does not have a shape yet, and
no platform will give it one. The specific trap is writing a newsletter for
"everyone interested in our industry" — that audience does not open anything,
because nothing is addressed to them in particular.

Be concrete about frequency in that sentence too. It is the single hardest
commitment to change later, and we will come back to it.

## 2. Set up your sending domain before you send anything

This is the step the listicles put at number nine. It belongs here, because
Gmail and Yahoo both began enforcing real requirements in **February 2024**, and
an unauthenticated newsletter now has a genuine chance of never being seen.

Send from your own domain — `you@yourdomain.com`, not a Gmail address — and set
up these DNS records before your first issue.

**SPF and DKIM.** Google requires SPF *or* DKIM from every sender, and both from
anyone sending more than 5,000 messages a day to Gmail accounts. Yahoo asks for
at least one from everyone and both from bulk senders. Set up both regardless —
the threshold is a floor, not a target, and a list of 1,200 on a weekly schedule
is one growth spurt from crossing it. Google requires a DKIM key of at least
1,024 bits and recommends 2,048.

**DMARC.** Required by Google above 5,000 messages a day, and by Yahoo for bulk
senders. Your enforcement policy can start at `p=none`, which monitors without
affecting delivery — both explicitly allow it, so there is no reason to delay
publishing one. Yahoo strongly recommends including a `rua` tag so you actually
receive the reports.

**Alignment.** This is the part people get wrong. Google and Yahoo both require
that the domain in your `From:` header align with either the SPF domain or the
DKIM domain. Authentication that passes on a domain nobody sees does not help
you.

**Forward and reverse DNS.** Both require your sending IPs to have valid forward
and reverse (PTR) records, with the sending IP matching the hostname in the PTR
record. If you send through a platform, this is the platform's job — but it is
worth confirming it is done rather than assuming.

**TLS.** Google requires a TLS connection for transmitting email. Yahoo's
best-practices page does not mention it; send over TLS anyway.

A hosted platform does most of this for you and hands you the DNS records to
paste in. That is genuinely the main argument for using one rather than wiring up
a raw sending API.

## 3. Build the list in a way you can defend

One rule covers most of it: **everyone on the list asked to be there.** Not
"was a customer once," not "handed over a business card," not "was on a
spreadsheet you bought." Purchased and scraped lists are the fastest way to
destroy a new domain's reputation, and the damage outlives the list.

**Single or double opt-in** is a real trade-off, not a solved question. Single
opt-in — one form, straight onto the list — converts better and grows faster.
Double opt-in sends a confirmation email and only adds people who click it,
which costs you perhaps 20–30% of signups and buys you a list with no typo
addresses, no spam-trap signups and documented proof of consent. If you are
subject to GDPR, that proof matters; double opt-in is the sensible default there.

Whichever you pick, capture **when and where** each subscriber signed up and keep
it. It is the record you will want if a complaint ever arrives, and almost
nobody sets it up after the fact.

## 4. Make unsubscribing effortless, on purpose

Counterintuitive, but the most important deliverability decision you make after
authentication.

Google and Yahoo both now require marketing and subscription email from bulk
senders to support **one-click unsubscribe** — the `List-Unsubscribe-Post:
List-Unsubscribe=One-Click` header defined in RFC 8058, alongside a visible
unsubscribe link in the body. Yahoo requires requests to be honoured within
**two days**. In the US, CAN-SPAM separately requires honouring opt-outs within
**ten business days** and including a valid physical postal address in every
message.

Here is why making it easy serves you rather than your reader. Google asks
senders to keep spam complaints **below 0.10%** in Postmaster Tools and to avoid
ever reaching **0.30%**; Yahoo's line is 0.3%. On a list of 10,000, 0.30% is
**thirty people** clicking "report spam" on a single send. Thirty. If
unsubscribing is hard to find, a meaningful share of people who want out will
reach for the spam button instead, because it is right there and it works. A
hidden unsubscribe link does not retain a subscriber; it converts a quiet
departure into a reputation hit.

Register for Google Postmaster Tools before your first send. It is free, and it
is the only way to see the number you are being judged on.

## 5. Pick a frequency you can hold on a bad week

Frequency is the commitment people break first and regret most. A weekly that
becomes fortnightly reads as decline; a fortnightly that was always fortnightly
reads as a schedule.

Pick the cadence you could still manage during a difficult month, and say it on
the signup form so readers know what they agreed to. Monthly, done without fail,
beats weekly-for-six-weeks-then-silence — and long gaps are their own
deliverability problem, because a list that has not heard from you in six months
has forgotten it subscribed and complains at a much higher rate.

## 6. Write it like a person, send it as plain as you can

A few things that hold up regardless of subject matter:

- **One idea per issue.** A newsletter trying to cover five things gets skimmed
  and remembered for none.
- **Front-load it.** Many readers see only the subject line and the first line of
  preview text. Treat those two as the issue's summary rather than its warm-up.
- **Write to one person.** "You" singular, not "our subscribers."
- **Keep the HTML simple.** Heavy template email is more likely to be clipped by
  Gmail, renders unpredictably across clients, and loads slowly on a phone.
  Simple, mostly-text email with a few images is more robust and reads as more
  personal.
- **Caption and alt-text every image.** Plenty of clients block images by
  default, so an issue that only works with images loaded does not work.
- **One call to action**, if any. Two CTAs usually means neither gets clicked.

Format your messages to RFC 5322 with a valid `Message-ID` and a single address
in the `From:` header — any competent platform does this for you, but it is on
Google's requirements list, so it is worth knowing it is a requirement rather
than a nicety.

## 7. Measure the things that still mean something

Be careful with open rates. Since Apple's Mail Privacy Protection began
pre-fetching tracking pixels on behalf of Mail users, a large share of recorded
"opens" are a machine, not a reader. Open rate still has some comparative value
against your own history, but a published industry benchmark of "aim for 15–25%"
is measuring two different things at once and is rarely sourced. Treat any
unsourced benchmark with suspicion, including that one.

What still carries signal:

- **Click rate**, which requires a human.
- **Reply rate**, the most honest engagement metric there is and the one almost
  nobody tracks. Ask a question occasionally and count the answers.
- **Unsubscribe rate per issue**, read as a signal about that issue rather than
  as a failure.
- **Spam complaint rate**, against the 0.10% and 0.30% lines above.
- **Bounce rate**, with hard bounces removed immediately and permanently.

Test one variable at a time or you learn nothing from the result.

## 8. The legal minimum

Not legal advice, and worth checking against the actual regulations or a lawyer
if you are sending at any scale:

- **CAN-SPAM** (US): no deceptive headers or subject lines, a visible opt-out, a
  valid physical postal address in every message, opt-outs honoured within ten
  business days.
- **GDPR** (EU/UK): consent must be freely given, specific, informed and
  unambiguous — a pre-ticked box is not consent — and must be as easy to
  withdraw as it was to give. Keep your signup records.
- **CASL** (Canada): express or implied consent, clear sender identification, a
  working unsubscribe mechanism.

Comply with all three even if you believe you are outside their reach. Your list
will contain people you did not expect, and the requirements overlap enough that
meeting the strictest is barely more work than meeting one.

![](gif:billing_waiter_spong_bob)

## 9. What it will cost

Less than you would guess at the start, and more than you would guess later. Most
platforms bill by subscriber count, so the bill grows with list size whether or
not your sending volume does — which is a strange thing to pay for when
[delivery is the actual cost of running a newsletter](/blog/per-subscriber-pricing-punishes-growth).

If you want real numbers rather than a vendor's slider, we keep a
[comparison of what each platform costs by list size](/blog/newsletter-platform-pricing),
with the figures dated and sourced and the gaps left visible where a vendor does
not publish enough to fill them.

Frontbase bills on emails sent rather than subscribers stored, with unlimited
subscribers on every plan, and handles the authentication records in step 2 for
you. Whether that suits you depends mostly on how often you publish — the
comparison pages say plainly where it does not.

---

*Gmail and Yahoo sender requirements in this article come from Google's Email
sender guidelines and Yahoo's sender best practices, checked December 10 2026.
Neither page publishes a last-updated date and Yahoo states its requirements are
subject to change, so verify against the source before relying on a specific
figure.*
