# Arbusa Productions

Next.js 16 / React 19, deployed with OpenNext on the existing Cloudflare Worker `arbusa-productions`.

## Start here

The shared source is [arbusaproductions/arbusa on main](https://github.com/arbusaproductions/arbusa/tree/main).
The live site is [arbusaproductions.com](https://arbusaproductions.com/). GitHub stores the source.
Cloudflare serves production. A direct Wrangler deployment does not save changes to GitHub.

- German site: `app/(de)/`, `app/home.tsx` and `lib/content.ts`.
- English site: `app/en/` and `lib/garage.ts`. The two brands have separate logos and social links.
- Shared layout, contact form and language switcher: `components/`. Route pairs: `lib/site.ts`.
- Server endpoints: `app/api/`. Worker entry point and schedule: `worker.mjs` and `wrangler.jsonc`.

## Partners and contact

Maintain approved, localized deals separately in `lib/garage-partners.ts` (English)
and `lib/production-partners.ts` (German). See `lib/partner.ts` for the required fields.
Use a unique, stable lowercase ID, HTTPS destination, campaign kind and disclosure in
the page language. Codes, local logos and offer lists are optional. The English bio
link is https://arbusaproductions.com/en#partners and each campaign has its own
`/en#<id>` link. An empty list shows the collaboration invitation only.

Both forms use `/api/contact`. Resend must verify the sender domain, including DKIM
and its return-path MX and SPF records. Keep the Workspace MX on the root domain.
The Resend API accepting a message does not confirm delivery to the mailbox.

For a fresh workspace, run `git clone https://github.com/arbusaproductions/arbusa.git`
and enter the `arbusa` directory. Use Node.js 22.19 or compatible and npm.
Existing checkout: check `git status`, fetch origin and fast-forward a clean main with
`git pull --ff-only origin main` before editing. Preserve concurrent changes.

## Local development and checks

```
npm ci
npm run dev
npm run lint
npm run typecheck
npm test
npm run build:cloudflare
```

Configuration names are documented in `.env.example`. Keep values in ignored `.env.local` for local Next.js development, and in Cloudflare Worker secrets for production. For Workers preview use ignored `.dev.vars` with the same runtime values. The `TIKTOK_TOKENS` KV binding holds TikTok access and refresh tokens.

## Deployment

Run the checks above. Review the diff, commit the intended source and assets,
and push to GitHub. If working on a branch, merge it into main before release.
Verify that `git rev-parse HEAD` matches `git ls-remote origin refs/heads/main`
on the clean release checkout. Deploy with an authorized Cloudflare login.
Check both languages and the affected endpoints on the live domain, then
record the Git commit and Cloudflare version in the handoff.

```
npm run preview
npm run deploy
```

Always use `build:cloudflare`: it strips OpenNext's generated local dotenv module and refuses a build containing local secret values. Do not deploy an unsanitized build created directly by the adapter CLI. The custom worker applies HTTPS/canonical redirects and security headers to routes and static assets. Never commit `.open-next`, `.wrangler`, dotenv files or `.dev.vars`.

## APIs and administration

- Contact: strict JSON schema and a 32 KiB streamed size limit; same-origin checks, honeypot, distributed limits (5 submissions per visitor / 10 minutes and 100 globally / hour). Storage failures stop mail sending. Name is optional. Messages are plain text; no payload or token logging.
- Social counters: shared Redis snapshots (10 minutes), distributed refresh locks, eight-second upstream timeouts, 60-second failure cache and at most 24-hour stale fallback. No visitor headers are sent to social platforms. Browser cache is one minute.
- Snapchat: public profile scraping remains at the operator's request. Missing/zero/unavailable counts hide the badge. It is not an official API; upstream changes can break it.
- TikTok authorization: `/api/tiktok/login` requires HTTP Basic authentication (`arbusa` and `TIKTOK_ADMIN_PASSWORD`). The password is in ignored local `.env.local` and the production Worker secret. Only use HTTPS. State is random, bound to a Secure/HttpOnly/SameSite cookie, stored for ten minutes and consumed once. Callback persists tokens in KV, never returns them.
- Manual count updates: `POST /api/followers`, `Authorization: Bearer <FOLLOWER_UPDATE_TOKEN>`, JSON `{"platform":"youtube","value":123}`. Query-string credentials are rejected. YouTube uses the manual number only when no live channel API is configured. TikTok/Instagram continue to use live APIs.

## Maintenance

Instagram tokens are checked by a Cloudflare cron every day at 04:17 UTC, independent of traffic. `lib/instagram-token.mjs` waits at least 25 hours after initialization, then refreshes every seven days (or half the returned lifetime if shorter). Failed attempts leave the last token intact and fail the scheduled invocation; the next daily run retries. Revoked/expired credentials still require reconnecting Instagram. Check failed scheduled invocations in Cloudflare if the connection stops working.

The current token and refresh/expiry timestamps live in private `TIKTOK_TOKENS` KV under `instagram:v1:<account>:<bootstrap-token-hash>`; existing TikTok keys are untouched. Keep the Cloudflare `INSTAGRAM_ACCESS_TOKEN` bootstrap secret and `INSTAGRAM_ACCOUNT_ID` configured, and do not clear the KV state. The counter reads the refreshed token from KV. To reconnect manually, replace the bootstrap secret with a newly generated long-lived dashboard token: its fingerprint starts a new token chain automatically. Local `.env.local` is not updated by the cron and is not needed in production. No tokens, provider response bodies or refresh URLs are logged or returned to visitors.

`scripts/cloudflare-maintenance.mjs` uses the existing local Wrangler login without printing credentials. Its production-changing modes (`secure`, `secrets`, `attach-www`, `purge-visitors`) require explicit operator authorization. `inspect` is read-only. `purge-visitors` deletes only `visitor_seen:*` and `visitor_count_total`.

Local audit evidence and unrelated exports are excluded from the public repository.
