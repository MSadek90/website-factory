# Website factory

Generates one independent Next.js site per client from shared layers. Read README.md for the options.

- New client: write `clients/<slug>.json` from what the user said, run `npm run new -- clients/<slug>.json`, then edit the content in `sites/<slug>`. Ask only for what decides the build: business type, admin panel or not, store or not, payment methods.
- Fix shared behaviour in `layers/` or `presets/`, never only in `sites/`. `sites/` is ignored by git: each site gets its own repository.
- The repository is public. Real client files in `clients/` are ignored by git; only `example-*.json` is shared. Never force-add one or put client details in a commit.
- A later layer replaces a file by having the same path. When changing a file's exports, change every layer that has that path.
- Never invent reviews, statistics, prices or qualifications for a client. Leave the "write here" text, which `npm run check` in the site reports.
- Prices are major units in `content/products.json`, and whole piastres/cents everywhere else.
- Every admin page and action calls `requireAdmin()` itself.
- After changing `layers/` or `presets/`: `npm test`, then `npm run verify`. After changing the store, payments or admin, also run `tools/e2e-store.mjs` (see tools/README.md).
- Demo pictures are real photos; `presets/PHOTOS.md` lists their sources. Never use drawn illustrations in place of photos, and check a new design in screenshots on desktop and phone.
