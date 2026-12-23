SMOKE SOUNDS - FEATURE UPGRADE

Files:
- index.js: Updated Cloudflare Worker website.

Install:
1. Back up your current index.js first.
2. Replace the existing index.js in your GitHub repository with this one.
3. Commit/push the change and wait for Cloudflare deployment.
4. Keep the existing Cloudflare Production variables:
   SUPABASE_URL
   SUPABASE_PUBLISHABLE_KEY
5. Do not change or delete your Supabase project, storage buckets, tables, or existing songs.

Included:
- Artist directory generated from published track data.
- Trending list based on plays recorded on the current browser/device.
- Genre browse/filter (new uploads can include a genre).
- Device-local favourites, recently played, and playlists.
- Player shuffle, repeat, and playlist queue.
- Download and play counters in the current browser/device.
- Admin overview cards based on locally recorded usage.
- Mobile menu closes when clicking outside, selecting a link, or pressing Escape.

Important limitations:
- Favourites, playlists, recently played, and usage counters are stored in that visitor's browser. They are not synced across devices and do not represent global site-wide analytics.
- Artist pages are currently directory/filter views built from the artist names already stored with tracks. Full editable artist biographies, profile photos, and globally shared analytics require a confirmed artists-table schema and database changes. This upgrade intentionally avoids altering your existing database.
