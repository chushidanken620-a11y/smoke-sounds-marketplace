SMOKE SOUNDS — SEO AND DISCOVERABILITY UPDATE

Deployment files:
- index.js: Existing Cloudflare Worker and website application.
- wrangler.jsonc: Existing Cloudflare Workers configuration.

This update improves the existing project. It is not a replacement website.

SEO and founder-identification improvements:
- Clearer page title and search/social descriptions.
- Explicit identification of Smoke Sounds as a Zambian independent music platform founded by Chushi Danken.
- Schema.org JSON-LD graph describing the founder, organization, website, and homepage.
- Founder portfolio and Smoke Sounds YouTube links retained.
- Existing canonical URL, Google verification meta tag, sitemap.xml, and robots.txt retained.

Existing functionality intentionally preserved:
- Existing catalogue, streaming, signed audio URLs, downloads, favourites, playlists, genre filters, search, and theme support.
- All Music appears before Trending Music, followed by Latest Releases.
- Visible Play and Download controls remain.
- Search continues to filter the full published catalogue by title, artist, and description.
- Recently Played remains removed.
- Existing Supabase tables, storage buckets, and data field names are not changed.

Cloudflare configuration:
- Keep SUPABASE_URL configured as a Worker variable.
- Configure SUPABASE_PUBLISHABLE_KEY as a Worker secret in Cloudflare. It is intentionally not included in this ZIP or wrangler.jsonc.
- Never paste the publishable key into public source code or commit it to GitHub.
- Before deployment, verify both variable names exist in the production Worker settings without sharing their values.

Important:
- This package has not been deployed by this update.
- Back up the currently deployed index.js and keep the smoke-sounds-backup branch.
- Deploy to a preview first if available, then test the homepage, catalogue, search, playback, downloads, artist/admin login, and Supabase connection.
- Do not rename or delete existing Supabase tables, columns, or storage buckets.
