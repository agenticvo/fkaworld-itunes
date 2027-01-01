# fka.world

The next fka.world website: the FKA discography inside a centered, 2006-style iTunes window.
Plain HTML, CSS and JavaScript. No framework, no build step. Keep it that way unless VO asks.

## Files
- `index.html`: markup of the window
- `css/site.css`: all styles. The last `:root` block holds `--lcd` (strength of the old-LCD effect, 0.8 chosen by VO)
- `js/data.js`: releases, links and sidebar. **Content changes happen here.**
- `js/icons.js`: icons as inline SVG, our own drawings (no brand logos; exceptions wished by VO: Instagram follows its old camera icon, Spotify its green favicon, Apple Music a white tile with a black note (a black glass version was rejected), Bandcamp only its blue parallelogram, YouTube its flat red play button, both without tiles; MX3 is its official 16 px favicon, unchanged and square, VO). A glossier Podcasts icon was rejected (VO)
- `favicon.svg`: the glossy blue iTunes note without the CD (VO), our own drawing. The same drawing is the Musik icon (`note` in `icons.js`); `favicon.ico` and `apple-touch-icon.png` are made from it. Keep them in step
- `js/app.js`: views, sorting, search, player display, menus, window
- `covers/`: 480 px JPGs, named by the cover slug in `data.js`
- `og.jpg`: preview picture for WhatsApp and others (VO): the window in Cover Flow, 1200 x 630, taken without the LCD effect (`--lcd:0`, it would flicker when scaled down). `/mag` keeps its own `mag/og.png`. If it changes, give it a new file name, because the apps keep the old one for a long time
- `404.html`: no error page (VO), sends every wrong address to the start page. Vercel uses it by itself
- `llms.txt`: short text about VO for AI assistants. SEO data (JSON-LD) is in the head of `index.html` and `mag/index.html`: keep the three in step
- `serve.py`: local test server
- `audio/`: MP3s in three separate folders (VO), not in git: `music/`, `podcasts/`, `radio/` (see below)

The three scripts are plain scripts sharing one scope and must load in this order: data, icons, app.

## How the layout works
The window starts at the original 650 x 419 px layout and enlarged with CSS `zoom: var(--s)`; `fit()` in `app.js` sets it. The zoom is capped at 1.75 (VO: never larger than that, even on big screens).
Below 700 px width, or on a phone in landscape, there is one scrolling page on the gray of the sidebar (`body.nar`, VO): the radio on top, the sidebar, the guestbook, and a larger Bunkosoft ad with much room at the very bottom. The radio's logo there is fka and Yangboy$ in one: the pixel rain turns one into the other all the time, also without the radio, with glitches; phones only (PIXEL LOGO in `app.js`, VO). While the radio is on, four round buttons (back, pause, next, stop) replace the button there, together about as wide (`tape`, VO). A blue radio button like Apple's old Aqua scroll bars was rejected (VO).
The player is desktop only for now (VO's decision); on phones only the radio plays. There the current song stands in the line under FKA Radio™, because they have no LCD.
A finished phone player layout is parked in `css/phone-player.css` (not loaded).

## Decisions already made
- All views show the same columns in the same order (`ORDER`, `W` in `app.js`); the album view only leaves out Album. Its covers scroll away with their songs, they do not stick to the top (VO). Columns can be resized and moved, the sidebar can be resized (110 to 280 px), and so can the Cover Flow stage by its lower edge (`#frz`, VO) and the guestbook by its title bar (`#grz`, VO); a reload resets all of them.
- Own pixel cursors, a bit larger than normal: drawings in `icons.js` (`CURSORS`), size `CUR_PX` at the end of `app.js`.
- Look: accurate to the original, glossy and smooth. A dithered 8-bit version was rejected.
- Three views (`VIEWS` in `app.js`): list, albums, Cover Flow. A grid of covers was built and rejected (VO). Every page (Musik, Podcasts, both iPods, the CD) remembers its own view, also after a reload; new visitors start with albums in Musik and on both iPods, Cover Flow in Podcasts and on the CD (`views`, `FIRST`, VO).
- Preset playlists are hidden (`hide:1` in `SIDE`), not deleted. Visitors make their own with the + button: drag songs, or in the album view a cover with all its songs, onto one (a faint copy of the row or cover follows the mouse, starting exactly on it, no message afterwards, VO), as often as they like, duplicates are allowed (VO); new songs go to the end, dragging a row inside the playlist changes the order (a line shows the place; only while sorted by the first column), double click renames, Delete removes the selected song or playlist (playlists only with Delete, not Backspace). Emptying a playlist's name and pressing Enter also deletes it. Never a browser dialog (VO). Playlists have no album view (button and menu entry grayed out, VO) and always open in the list view; the view buttons change that only until the playlist is left (VO). No right-click menu (VO): the browser's own is turned off on desktop too, phones keep theirs. Geräte (two iPods, one CD) are desktop only: selectable; "Donnie's iPod Touch" holds DONNIE DARKSOME (WAUD, ALEI), "iPod Classic (64GB)" holds AL¥X VANCE BITCH (CUMPILATION); both appear only there, not in Musik or its shuffle (`PODS` in `data.js`, VO); the CD is GLOUB NID AUS and plays, its icon follows the CD in the iTunes 7 logo (a mini cover was rejected); the iPod icons have glowing blue screens (VO). Empty pages stay completely blank.
- The interface is in German, worded like the German iTunes of 2006 (Mediathek, Titel, Länge, Interpret), with ß.
- Phones show the fka logo only as part of the morphing logo of the radio. Instead of Mediathek they show Info (`BIO` in `data.js`) and Dokumente with "Gästebuch", which scrolls down to the guestbook (`to` in `data.js`, VO), and "Mitarbeitendengespräch.docx", a joke link to VO's MAG form in `mag/` (copied from the repo `fkaworld-mag`; the old project `asapvo` still exists). Social media links: `SOCIAL` in `data.js`, on phones under the heading IG (VO).
- On desktop, bio and social media are not in the sidebar but in a pop-up: Hilfe > Info (`about` in `app.js`). Hilfe > Anleitung is the same kind of pop-up with keys and mouse actions (`HELP`, VO): new ones go there, not into the menu. The Instagram links are also in Erweitert > Social Media (submenu). Erweitert > Presse is grayed out until there is something to show (VO). The gray entries in Datei are fakes from the original, for the looks only (VO).
- `google478da4299b1881ab.html` proves to Google that fka.world is VO's (Search Console). Keep it.
- Dark mode of the phone page (VO): one button in the upper right corner that looks like a view button of the desktop window, never stays pressed, with an abstract, mysterious symbol (`half` in `icons.js`; a sliding switch with a moon was rejected) (`#night`, `body.night`, colours in one block of `site.css`). Starts light, the choice is stored in the browser. Phones only for now, desktop follows maybe later; independent of the LCD's hidden dark mode.
- The LCD is never wider than 581 screen pixels, also when maximized on a wide screen; it stays centered, volume stays next to the play buttons and the view buttons next to the search (VO, `--lx` in `site.css`).
- LCD lines that are too long scroll: 4 s at the start, slowly to the end, 4 s there, then again from the start (VO, `run` in `app.js`).
- The window can be moved by its metal (top and bottom bar) and resized with the lower right corner only (VO, `grab` in `app.js`). It sticks exactly to the cursor: no easing, snapping or wobbling (VO). It starts centered, a reload resets position and size; not while maximized. Double click on the top bar maximizes and restores (VO). Resizing changes the layout size, never the zoom.
- Marks in the menus (VO): black in the menu bar, blue in the opened menus, there without a white edge. The speaker beside the current song is glossy blue with a white edge and loses its sound waves while paused (`sp`, `sp0`).
- Import CD and Eject buttons are removed, and so is the importing animation. The LCD starts with the fka logo (inline SVG in `index.html`, from VO's MAG form). Dark mode of the LCD (VO): the double-D sign at its right edge (`dd` in `icons.js`) is always there and is a hidden switch; keep it secret, not in the Anleitung. Only the switch turns it dark, never by itself (turning dark after 15 s was removed, VO). A reload is always light. The change is almost instant, but after a short wait like in Windows 7 (`--df` in `site.css`); a slow fade was too slow. The play sign on the left is no button, it is always there for the balance (VO). A click on it once let stripes, then single pixels of rain fall over the LCD: rejected, too much like Google's snow. VO wants to think of something better for it. A screensaver with full pixel rain like in Matrix was built and rejected. A morph into the Yangboy$ logo and a logo bouncing around like the DVD logo were rejected.
- Stored in the visitor's browser (localStorage, MEMORY block in `app.js`): playlists, unticked songs, folded sections, the view of each page, dark mode of the phone page. Not stored (VO): last song, columns, sorting, last page; every visit and every reload starts at Musik with an empty LCD. Only a song link opens with its song.
- Play after a pause always continues the paused song, never the selected one (VO). Only double click or Enter starts another song; with an empty LCD, play starts the selected one.
- Shift over the play button turns it into a stop button; a click then empties the LCD, like Datei > Neu starten (`halt`, `stop` in `app.js`, VO).
- Shuffle covers all songs of the view, each once per round, also those without a file (VO); when the player moves on by itself it skips those. Repeat has three states: off, all, one.
- Radio in Mediathek (VO, `radio`/`onAir` in `app.js`): a page of its own without any list, only the Yangboy$ logo (`yangboys.png`, cut out from VO's picture, drawn in 8-bit pixels; it stands still and pixels trickle down through it only while the radio plays, no entrance animation; it starts with single drops and then varies in strength like a simple visualizer, always the same strength was too intense; now and then two thin strips glitch sideways, PIXEL LOGO in `app.js`, VO), "FKA Radio", VO's line "Highly produced at Darksome Studios FKA." and the button "Radio starten" (the title is always written FKA Radio™, in small bold Tahoma; a wide black web font like on the FKA Radio cover was rejected, VO). Only the button starts it: all songs of Musik shuffled, without end, the jingles and ads (FKA Radio and the Yangboy$ features on FKA Radio 2) 3 times as often as the others, Mon Nom and 2602 only 2 times, Rich normal; songs that exist as single and on an album count once for each of them on purpose, they are the hits; PHONE OFF and Älü 3 times in all, Kes Beides, nice gsi bro, its remix, instaworld and mis läbe isch so geil 2 times (`TIMES`, `HITS` in `data.js`, `airRound` in `app.js`, VO), also while other pages are open; the song shows in the LCD only. It ends with the same button, stop, or a song chosen by hand. Logo, title, line and button grow with a larger window, half as much as it, the full amount was too large (`--u` in `site.css`), the guestbook keeps its size (VO). Starting at once from the sidebar was rejected.
- Podcasts (`PODCASTS` in `data.js`): episodes with VO as a guest. Audio and covers come straight from the podcast's own host, the addresses are in its RSS feed. Exception: HipHop ir Aareschloufe is only on Spotify, so it plays from our own copy `audio/podcasts/hiphop-ir-aareschloufe.m4a`. It was 10 dB too quiet: speech levelled to about -16 LUFS, songs about 3 dB louder (VO). The recording had the songs in very poor quality, so Älü, Tiptop, Art Makes You, mis läbe isch so geil and Das isch Bärn are replaced with our own files at the exact place; the last two songs are not VO's, they stay as they were and are 3 dB quieter than the others (VO). AAC instead of MP3, because a second MP3 encoding was audible. Keep it under 100 MB. The untouched file is in `audio/podcasts/original/` (not uploaded). `audio/podcasts/aight-on-air.mp3` is only VO's copy in better quality: not used and not uploaded (`.vercelignore`), the episode streams from its host. Columns there: Titel, Länge, Podcast, Datum; small arrows to the episodes' own pages were removed (VO). They are not in Musik, its shuffle or FKA Radio. Öpis dSuufä und ä Gschicht is hidden for now (`hide:1`), it broke the vibe; maybe later again (VO). An episode without a file would show a link like "Auf Spotify hören" in the LCD. SoundCloud's stream addresses run out after two minutes, the player then asks again at the same place (`again` in `app.js`). Not on phones: the links there are hidden (`hide:1` in `SIDE`, VO).
- Guestbook (VO) in the lower third of the radio page: name, message, newest first (`guests` in `app.js`). On phones the message has several lines and below on the left are first a red Löschen that empties the form, then Senden (VO), on desktop it is one line and Enter sends it. On its right side an ad: "Board secured by" and VO's own Bunkosoft logo (`bunkosoft.png`, cut out from VO's picture, scratches repaired). Entries appear at once, without approval. Saved on the server by `api/guestbook.mjs` in a Redis database (Upstash, connected in the Vercel project, sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`); locally `serve.py` writes to `.guestbook-local.json`. At most 10 entries per hour and visitor.
- The list follows the playing song up and down only, never sideways, and puts it in the middle; a song double-clicked in the list stays where it is (`see` in `app.js`, VO).
- Keys (VO, `KEYS` in `app.js`): space = play/pause, left/right = previous/next song, everywhere except while typing or in an open menu or pop-up. When Cover Flow has the focus, left/right browse the covers.
- Tab does nothing on desktop, Enter and space never press buttons or links, and nothing gets a focus outline (VO). Enter still starts the selected song. Phones keep the browser's normal behavior.
- Browser back/forward stay in the window (VO, `here`/`guard` in `app.js`), desktop only, never on phones. Works from the first click or key on; browsers do not allow it earlier. Always pass `history.state` on when changing the address.
- No Bandcamp embed. We host our own MP3s.
- Lyrics and titles in Bernese German are intentional. Never correct the spelling.

## Status
Real playback works for all 129 songs (local files, mostly MP3 320 from Bandcamp). "Auf Bandcamp hören" only appears for releases without files.

## Local test server
`python serve.py`, then http://localhost:8123. Opening `index.html` directly or using `python -m http.server` does not work:
seeking needs partial MP3 downloads (Range requests). **The web host must do that as well.**

## Song links
Format `/#/<album>/<title>`, e.g. `fka.world/#/gloub-nid-aus/phone-off`; singles `/#/single/<title>`, e.g. `fka.world/#/single/reder` (VO: no numbered links). Made from the titles in `data.js`; a title may exist only once per album and once among the singles.
The address changes when a song starts, the tab title shows the song only while it plays, like Spotify: `PHONE OFF • VO, SEELE` (VO, `tab` in `app.js`), otherwise the default `FKA.WORLD – Webplayer` (`<title>` in `index.html`). A link opens with the song ready but paused, browsers do not allow sound before a click.

## Next steps
1. Song pages for phones: VO builds them separately, NOT in the retro design (a retro draft was rejected).
   Until then phones show only the sidebar and the radio, also for song links.
2. (done) Cover Flow: third view button, `flow...` functions in `app.js`. Black stage on top, normal song list below; both stay in sync. Proportions measured from the original iTunes (cover = 70 % of the stage). Text right under the cover, small, no shadow (VO); instead the reflection behind it is darker.
3. Desktop background behind the window (currently the flat color `--desk`)
4. Smaller blocks for singles in the album view
5. (done) Podcasts, see Decisions.
6. Test in Safari, Firefox and on real phones. So far only checked in Chromium.

## Audio
- Path of the music: `audio/music/<cover-slug>/<two-digit track number>.mp3`, e.g. `audio/music/gloub-nid-aus/05.mp3`
- `audio/radio/` is for single jingles that VO uploads only for FKA Radio; they must not appear in Musik. Still empty: when the first ones arrive, they need a list in `data.js` and a place in `airRound`.
- To add a release: put in the files, then add its cover slug to `AUDIO` in `data.js`. All its tracks must be there.
- The four singles from GLOUB NID AUS play the album files (`SAME` in `data.js`, VO's decision). So do the 2016 singles Reder and Wrung Leann 2000: they use the (od) files and have no cover, `covers/reder.jpg` and `covers/wrung-leann-2000.jpg` are placeholders (VO).
- "Kes Beides" (single): year 2018 taken from the file date, not confirmed.
- Easter eggs, always the last entries in `RELEASES`, so they stay at the very bottom of Musik (VO): "Schuss Demo (152kbit_Opus).ogg" (`audio/music/schuss-demo/01.ogg`, year unknown) and last "LEAM ISCH AUES.mp3" (`audio/music/unreleased/`, 2015, the first track ever). They are just files: the title is the file name, artist, album and genre stay empty on purpose. Placeholder covers. Links without the ending: `/#/leam-isch-aues`. The .ogg (`OGG` in `data.js`) does not play in Safari before 18.4.
- Hosting: Vercel project `fkaworld-itunes`, deployed with `vercel deploy --prod` from this folder.
  Do NOT connect the project to GitHub: a deploy from git would have no MP3s.
- MP3s stay out of git and are uploaded to the web host directly.

## Credits
Font: real Tahoma where installed (Windows, Mac). Fallback, mainly for phones: Wine's Tahoma (LGPL 2.1), narrowed by 8 %.
Letter spacing is slightly loose (0.1 px); VO found the original tight setting too cramped.
