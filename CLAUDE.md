# fka.world

The next fka.world website: the FKA discography inside a centered, 2006-style iTunes window.
Plain HTML, CSS and JavaScript. No framework, no build step. Keep it that way unless VO asks.

## Files
- `index.html`: markup of the window
- `css/site.css`: all styles. The last `:root` block holds `--lcd` (strength of the old-LCD effect, 0.8 chosen by VO)
- `js/data.js`: releases, links and sidebar. **Content changes happen here.**
- `js/icons.js`: icons as inline SVG, our own drawings (no brand logos; exception: Instagram follows its old camera icon, wished by VO)
- `js/app.js`: views, sorting, search, player display, menus, window
- `covers/`: 480 px JPGs, named by the cover slug in `data.js`
- `serve.py`: local test server
- `audio/`: MP3s, not in git (see below)

The three scripts are plain scripts sharing one scope and must load in this order: data, icons, app.

## How the layout works
The window is laid out at the original 650 x 419 px and enlarged with CSS `zoom: var(--s)`; `fit()` in `app.js` sets it. The zoom is capped at 1.75 (VO: never larger than that, even on big screens).
Below 700 px width, or on a phone in landscape, only the sidebar is shown, full screen (`body.nar`).
The player is desktop only for now (VO's decision); phones will get something of their own later, probably just links.
A finished phone player layout is parked in `css/phone-player.css` (not loaded).

## Decisions already made
- All views show the same columns in the same order (`ORDER`, `W` in `app.js`); the album view only leaves out Album. Its covers scroll away with their songs, they do not stick to the top (VO). Columns can be resized and moved, the sidebar can be resized (110 to 280 px); a reload resets both.
- Own pixel cursors, a bit larger than normal: drawings in `icons.js` (`CURSORS`), size `CUR_PX` at the end of `app.js`.
- Look: accurate to the original, glossy and smooth. A dithered 8-bit version was rejected.
- Preset playlists are hidden (`hide:1` in `SIDE`), not deleted. Visitors make their own with the + button: drag songs onto one, double click renames, Delete removes the selected song or playlist (playlists only with Delete, not Backspace). Emptying a playlist's name and pressing Enter also deletes it. Never a browser dialog (VO). Playlists always open in the list view; the view buttons change that only until the playlist is left (VO). No right-click menu yet (VO). Geräte (two iPods, one CD) are desktop only: selectable; the iPods are empty, the CD is GLOUB NID AUS and plays. Empty pages stay completely blank.
- The interface is in German, worded like the German iTunes of 2006 (Mediathek, Titel, Länge, Interpret), with ß.
- Phones show the fka logo (one grey) on top of the sidebar. Instead of Mediathek they show Info (`BIO` in `data.js`) and Dokumente with "Mitarbeitendengespräch.docx", a joke link to VO's MAG form in `mag/` (copied from the repo `fkaworld-mag`; the old project `asapvo` still exists). Social media links: `SOCIAL` in `data.js`.
- On desktop, bio and social media are not in the sidebar but in a pop-up: Hilfe > Info (`about` in `app.js`).
- `google478da4299b1881ab.html` proves to Google that fka.world is VO's (Search Console). Keep it.
- The LCD is never wider than 581 screen pixels, also when maximized on a wide screen; it stays centered, volume stays next to the play buttons and the view buttons next to the search (VO, `--lx` in `site.css`).
- LCD lines that are too long scroll: 4 s at the start, slowly to the end, 4 s there, then again from the start (VO, `run` in `app.js`).
- The window cannot be moved (VO): it is either small and centered or maximized.
- Import CD and Eject buttons are removed, and so is the importing animation. The LCD starts with the fka logo (inline SVG in `index.html`, from VO's MAG form).
- Stored in the visitor's browser (localStorage, MEMORY block in `app.js`): playlists, unticked songs, folded sections, view, last played song and position. Not stored (VO): columns, sorting, last page; every visit starts at Musik.
- Shuffle covers all songs of the view, each once per round, also those without a file (VO); when the player moves on by itself it skips those. Repeat has three states: off, all, one.
- No Bandcamp embed. We host our own MP3s.
- Lyrics and titles in Bernese German are intentional. Never correct the spelling.

## Status
Real playback works for all 124 songs (local files, MP3 320 from Bandcamp). "Auf Bandcamp hören" only appears for releases without files.

## Local test server
`python serve.py`, then http://localhost:8123. Opening `index.html` directly or using `python -m http.server` does not work:
song links need `/song/...` to answer with `index.html`, and seeking needs partial MP3 downloads (Range requests).
**The web host must do both as well.**

## Song links
Format `/song/<slug>`, e.g. `fka.world/song/phone-off`. Slugs are made from the title in `data.js`; if a title exists twice, the newest release gets the plain link, older ones `-2`, `-3`.
The address changes when a song starts, the tab title always stays `VO & SEELE – FKA.WORLD` (VO). A link opens with the song ready but paused, browsers do not allow sound before a click.

## Next steps
1. Song pages for phones: VO builds them separately, NOT in the retro design (a retro draft was rejected).
   Until then phones show only the sidebar, also for song links.
2. (done) Cover Flow: third view button, `flow...` functions in `app.js`. Black stage on top, normal song list below; both stay in sync.
3. Desktop background behind the window (currently the flat color `--desk`)
4. Smaller blocks for singles in the album view
5. Decide: keep Podcasts?
6. Test in Safari, Firefox and on real phones. So far only checked in Chromium.

## Audio
- Path: `audio/<cover-slug>/<two-digit track number>.mp3`, e.g. `audio/gloub-nid-aus/05.mp3`
- To add a release: put in the files, then add its cover slug to `AUDIO` in `data.js`. All its tracks must be there.
- The four singles from GLOUB NID AUS play the album files (`SAME` in `data.js`, VO's decision).
- Hosting: Vercel project `fkaworld-itunes`, deployed with `vercel deploy --prod` from this folder.
  Do NOT connect the project to GitHub: a deploy from git would have no MP3s. `vercel.json` sends `/song/...` to `index.html`.
- MP3s stay out of git and are uploaded to the web host directly.

## Credits
Font: real Tahoma where installed (Windows, Mac). Fallback, mainly for phones: Wine's Tahoma (LGPL 2.1), narrowed by 8 %.
Letter spacing is slightly loose (0.1 px); VO found the original tight setting too cramped.
