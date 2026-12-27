# Checks

- `npm test`: the generator's rules.
- `npm run verify`: generates, type-checks and builds 8 combinations.
- `e2e-store.mjs`: drives a running store in a real browser. It writes test orders, so use a throwaway database.

For `e2e-store.mjs`, install Playwright, generate `clients/example-store.json`, and put this in the site's `.env`:

    NEXT_PUBLIC_SITE_URL=http://localhost:3100
    DATABASE_URL=postgres://...a throwaway database...
    PAYMOB_BASE_URL=http://localhost:3199
    PAYMOB_SECRET_KEY=sk_test
    PAYMOB_PUBLIC_KEY=pk_test
    PAYMOB_HMAC_SECRET=hmac_test
    PAYMOB_INTEGRATION_IDS=11,22
    STRIPE_SECRET_KEY=sk_test_x
    STRIPE_WEBHOOK_SECRET=whsec_test

Then `npm run db`, create the admin `owner@test.dev` with the password `correct-horse-9`, `npm run build`, start it on port 3100, and run `node tools/e2e-store.mjs`. Paymob is a local stand-in and Stripe events are signed locally, so neither company is contacted.
