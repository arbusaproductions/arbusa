<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Website handoff

The shared source is https://github.com/arbusaproductions/arbusa on `main`.
Start from the latest remote state and preserve any local edits. See README.md for
the language routes, checks and Cloudflare release process. The owner wants
completed website changes committed and pushed to GitHub. Verify the remote
commit before declaring a release complete. Never deploy from uncommitted
source or overwrite concurrent work. If a push is blocked, report it.
Keep credentials, chat exports and local build artifacts out of this public repo.
