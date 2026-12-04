This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/zeit/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `pages/index.js`. The page auto-updates as you edit the file.

## Environment variables

Copy these into `.env.local` for local development (gitignored), and set the
same values in the Netlify project's build environment for deploys.

Everything is read at **build** time, not at runtime: `next.config.js` sets
`output: 'export'`, so the site ships as static files with no server. Changing
any of these means a rebuild and redeploy, not a restart. Values prefixed
`NEXT_PUBLIC_` are inlined into the browser bundle and are therefore public —
never put a secret behind that prefix.

| Variable | Required | What it does |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | The site's public origin. Drives canonical tags, `og:url`, `robots.txt` and the sitemaps together, so moving hosts is this one value. Defaults to `https://home.frontbaseapp.com`. |
| `NEXT_PUBLIC_MIXPANEL_TOKEN` | No | Mixpanel project token, from Project Settings. Leave it unset and every analytics call becomes a no-op — which is what you want locally, so your own clicking stays out of production's numbers. The token is a write-only identifier, not a secret; it is visible in the bundle by design. |
| `SITE_URL` | No | Overrides `NEXT_PUBLIC_SITE_URL` for `next-sitemap` only, for build systems that set `SITE_URL` by convention. Leave unset unless you need it. |

```bash
NEXT_PUBLIC_SITE_URL=https://home.frontbaseapp.com
NEXT_PUBLIC_MIXPANEL_TOKEN=
```

Not an environment variable, but worth knowing: the Hotjar site ID is hardcoded
in `src/pages/_document.js`.

## Analytics

Mixpanel is wired up in `src/lib/analytics.js`. The events are:

| Event | Fires when | Properties |
| --- | --- | --- |
| `Page Viewed` | Every page load, and every client-side route change | `path`, `title`, `referrer` |
| `Blog Post Clicked` | A post title is clicked on `/blog` | `slug`, `title`, `position`, `source` |
| `Comparison Clicked` | A comparison card's title, Compare or Migration link is clicked | `slug`, `competitor`, `link`, `source` |
| `Signup Email Submitted` | The email form submits successfully | `location` (`hero` or `footer`), `email_domain` |
| `Signup Email Failed` | The email form's request throws | `location` |

On a successful signup the visitor is identified by their email address, so
their earlier anonymous page views join up with the signup. The address is set
on the Mixpanel profile as `$email`; only the domain is attached to the event.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/zeit/next.js/) - your feedback and contributions are welcome!

## Deploy on ZEIT Now

The easiest way to deploy your Next.js app is to use the [ZEIT Now Platform](https://zeit.co/) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
