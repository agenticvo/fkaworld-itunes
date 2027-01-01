# fka.world

Web player for the FKA discography in a 2006-style iTunes window. Live at **[fka.world](https://fka.world)**.

[![fka.world: the iTunes window with Cover Flow](og.jpg)](https://fka.world)

## Features

- **FKA Radio™**: endless shuffle of the library, made in the browser. Songs are weighted: jingles and hits come up to 3 times per round, and at least 8 other songs play before a title repeats.
- **Animated logo**: drawn on a canvas in 8-bit pixels. While the radio plays, pixels rain through its columns in varying strength, with short glitches. On phones it runs all the time and morphs between the fka and the Yangboy$ logo. Respects `prefers-reduced-motion`.
- **Full discography**: 130 songs in full length (2015 to 2026), self-hosted, with seeking. List, album and Cover Flow views, sorting, search, shuffle and repeat. Every song has its own link, e.g. [`/#/single/phone-off`](https://fka.world/#/single/phone-off).
- **Podcasts**: guest episodes, streamed in the same player straight from the podcasts' own hosts.
- **Mobile optimized**: phones get their own one-page layout with the radio, its controls, links and the guestbook. Playback can be controlled through the Media Session API. The full window is for desktop.
- **Guestbook, secured by Bunkosoft**: serverless function with a Redis database, origin check, and a limit of 10 entries per hour and visitor. IP addresses are only stored as a hash, for one hour.
- **Playlists**: drag and drop, reordering and renaming, saved in the visitor's browser (localStorage).
- **Window**: can be moved, resized and maximized. Keyboard control, own pixel cursors, LCD effect in CSS.

## Tech

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies. Hosted on Vercel.

- Run locally: `python serve.py`, then open http://localhost:8123
- Songs, links and sidebar: `js/data.js`
- Views, player, radio and window: `js/app.js`
- Guestbook API: `api/guestbook.mjs`

The MP3s are not in this repository.

## Rights

Music, covers and the fka logo belong to their creators and are not free to reuse. Fallback font: Wine's Tahoma (LGPL 2.1), narrowed by 8 %. iTunes is a trademark of Apple Inc.; this project is not affiliated with Apple.
