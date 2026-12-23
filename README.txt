SMOKE SOUNDS — PROFESSIONAL UPGRADE

Deployment files:
- index.js: Cloudflare Worker and website application.
- wrangler.jsonc: Cloudflare Workers configuration.

IMPORTANT: Back up the currently deployed index.js before replacing it. Keep the existing Supabase project, database tables, storage buckets, songs, artwork, and Cloudflare production variables.

Required Cloudflare Worker variables:
- SUPABASE_URL
- SUPABASE_PUBLISHABLE_KEY

Included in this upgrade:
- Existing catalogue, streaming, signed audio URLs, downloads, favourites, playlists, genre filters, search, and theme support retained.
- Recently Played removed from the interface and application state.
- Latest releases section.
- Player artwork and improved playback error feedback.
- Founder portfolio and Smoke Sounds YouTube links.
- Admin published-track title editing and deletion controls (subject to Supabase RLS/storage permissions).
- Improved accessibility focus styles and management layout.
- Sitemap and robots.txt endpoints retained with explicit content types.

Data and compatibility notes:
- The current app uses public.tracks fields including audio_path, cover_path, artist_id, status, title, description, and created_at. Do not rename these columns for this deployment.
- Artist names and genres are currently parsed from the existing track description format. Full biography editing requires verifying the actual artists table columns before implementing writes.
- Favourites, playlists, and listening/download counters are device-local. Local counters are not global analytics.
- Admin track editing/deletion depends on Supabase Row Level Security policies. Storage object cleanup also depends on storage permissions.
- This package has not been deployed. Test in a preview or after deployment before treating features as live.
