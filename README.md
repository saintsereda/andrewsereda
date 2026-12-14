# andrewsereda.com

Static site, hosted on Cloudflare Workers.

- `index.html`, `img-*.png`: the site. New files in the repo root are published too, unless listed in `.assetsignore`.
- `wrangler.jsonc`, `cloudflare/site.js`: the site Worker, `andrewsereda-com`. It redirects http and www to https://andrewsereda.com.
- `_headers`: keeps the workers.dev copy out of search engines.
- `counter/`: the visitor counter, a separate Worker. Deploy it with `npx wrangler deploy -c counter/wrangler.jsonc`.

Manual deploy of the site: `npx wrangler deploy`.
