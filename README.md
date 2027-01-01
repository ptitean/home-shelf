# Home Shelf

A 70s-style catalog of our records, CDs, cassettes, books, board games, video games and movies.
Free to run: GitHub Pages hosts the app, Supabase stores the collection and syncs it between phones.

## Setup (one time)
1. **Supabase → SQL Editor:** paste `schema.sql` and run it.
2. **config.js:** paste your Supabase Project URL and anon/public key. Never use the service_role key.
3. **GitHub → Settings → Pages:** deploy from branch `main`, folder `/ (root)`.
4. Open `https://ptitean.github.io/home-shelf/` on each phone → Share → **Add to Home Screen**.

## Using it
- Guests can browse without an account. Write the app address to an NFC tag.
  Add `#games`, `#records`, `#books`, etc. to open a specific shelf.
- Owners tap **Owner sign in** at the bottom, then **+ Add** to scan a barcode or type a title.
- Owners tap **Settings** at the bottom to choose which shelves the home page shows, for everyone.
- Lookups use free sources: Open Library (books), MusicBrainz + Cover Art Archive (music),
  Wikipedia (descriptions, games, movies), UPCitemdb trial (other barcodes, 100 a day).

## Preview before publishing
Changes go to `preview/` first: https://ptitean.github.io/home-shelf/preview/
It uses the same database as the live app. Once approved, the preview files are copied to the root.
