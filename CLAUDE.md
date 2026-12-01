# TAPE·94

Dean's personal cassette-deck style remote for Spotify, inspired by the look of the Android app "deckade". It runs as a web app (PWA) on his Samsung Galaxy Z Fold 8 Ultra and controls whatever device is playing his Spotify (usually his desktop) through the Spotify Web API. Dean has Spotify Premium.

## Files
- `index.html`: the entire app (HTML, CSS, JS in one file, no build step, no dependencies)
- `manifest.webmanifest`, `sw.js`, `icon-*.png`: let Android install it full-screen from Chrome ("Add to home screen")
- Internal localStorage keys use the prefix `t92_` (from the old name TAPE·92). Leave them as-is.

## How it works
- Auth: Spotify Authorization Code + PKCE, entirely in the browser. The redirect URI is the page's own URL (`location.origin + location.pathname`). The Client ID is entered on the setup screen (or hard-code `CLIENT_ID_DEFAULT`).
- Scopes: user-read-playback-state, user-modify-playback-state, user-read-currently-playing, user-library-read, user-library-modify
- Polls `GET /me/player` every 2 s and the queue every 15 s. Controls: play/pause, next/prev, seek, volume, shuffle, repeat, device transfer, search (REQ) with play / add-to-queue, a like (heart) button, a sleep timer, and keep-screen-on (Wake Lock).
- `?demo` in the URL runs a fake player for testing the UI without Spotify.
- The EQ and level meter are decorative animations. Spotify does not expose live audio, and audio-analysis is not available to new apps.

## Spotify API notes (February 2026 Dev Mode changes)
- Liked Songs uses `PUT/DELETE /me/library?uris=spotify:track:...` and `GET /me/library/contains?uris=...`. The old `/me/tracks` endpoints are removed.
- `GET /search`: `limit` max is 10.
- Dev Mode apps: the owner needs Premium, and new apps allow 5 users.

## Layout
- Fills the viewport exactly (100dvh, no page scroll). Targets:
  - Cover screen portrait (~411x960 CSS px): single column, playlist fills the remaining height
  - Cover screen landscape (max-height 560px): deck on the left, EQ / CONFIG / PLAYLIST tabs on the right
  - Inner screen (min-width 700 and min-height 561, ~859x954): two columns. Deck + playlist on the left, EQ + config on the right
- 8 color themes in the `THEMES` object, applied through CSS variables. The THEME button opens the picker.

## Next steps
1. Put it on GitHub Pages: create the repo `tape94` (public), push these files to `main`, and enable Pages from the `main` branch root. Use the `gh` CLI if it's installed and signed in.
2. Dean creates a Spotify developer app at developer.spotify.com/dashboard. The redirect URI is the exact Pages URL with a trailing slash (e.g. `https://USERNAME.github.io/tape94/`). Check "Web API" and paste the Client ID into the setup screen.
3. Test on the Fold, then install with Chrome's menu → Add to home screen.
4. Possible later project: a native Android (Kotlin) version that can show on the lock screen.
