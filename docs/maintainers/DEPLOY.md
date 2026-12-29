# Deploying the public site

For maintainers. The public site, [ogac.getoffgridai.co](https://ogac.getoffgridai.co), is built from this repo
and serves the **public pages only**: `/`, `/pick-your-first-five`, `/ai-automation-flat-price`, `/ogac-vs-lindy`, `/ogac-vs-gumloop`, `/ogac-vs-zapier-agents`, `/ogac-vs-replit-and-lovable`,
`/features`, `/journey`, `/fleet-control`, `/architecture/*`, `/handbook` and `/docs`. The signed-in app, its API
and sign-in are not deployed there.

The site moved here from `console.getoffgridai.co` on 29 Dec 2026. The old address stays on the Vercel project as a
permanent redirect (308) that keeps the path and query, so old links and search results still land. Keep it there.

## How it deploys

- It runs on Vercel and is **not** connected to GitHub. Merging to `main` deploys nothing; you deploy from the CLI.
  Ask a maintainer for access to the Vercel project.
- [`.vercelignore`](../../.vercelignore) leaves the signed-in app, the API, sign-in, the middleware and every
  `.env*.local` out of the upload. Keep it that way. With the app included, one function grows past Vercel's 250MB
  limit and the build is rejected, and it would need auth secrets the public site doesn't have.
- This repo is the only source of the live site.

## Steps

Deploy from a clean clone with no `.env.local` in it, so local settings can't leak into the build.

```bash
git clone https://github.com/off-grid-ai/OGAC.git ogac-deploy && cd ogac-deploy
npm install
npm run build                            # the Vercel build runs the same command
vercel link --yes --project <project>    # once per clone
vercel deploy                            # preview: check the routes on the preview URL
vercel promote <preview-url>             # or `vercel deploy --prod` once you trust it
```

`vercel link` writes a `.env.local` (a Vercel OIDC token only) and adds `.vercel` and `.env*` to `.gitignore`.
Revert the `.gitignore` change; `.vercelignore` already keeps every `.env*.local` out of the upload.

## Check it after a deploy

`/`, `/features` and `/handbook` return 200, `/signin` returns 404, and the page carries `data-og-public` (the
public layout):

```bash
for p in / /features /handbook /signin; do curl -s -o /dev/null -w "$p %{http_code}\n" https://ogac.getoffgridai.co$p; done
curl -s https://ogac.getoffgridai.co/ | grep -c data-og-public
```

## If the build fails

**"not exported from package @offgrid/ui"** means Vercel reused a cached `node_modules` holding an older build of
the vendored library. Every rebuilt archive in `vendor/offgrid-ui/` needs a version that hasn't been used before
(for example `0.2.4-b7b87c2`), so a cached install gets replaced. For a one-off, `vercel deploy --force` skips the
build cache.

Changes to `README.md`, the community files and `docs/` need no deploy: the site doesn't render them.
