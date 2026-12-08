# LyricGlow
One web app, three ways to run it. Spotify and Apple Music sources, synced word-by-word lyrics (from LRCLIB), blurred album-art glow, edge glow, speed-line bursts.

## Try it
Open `www/index.html` in a browser and press **Demo**. (Spotify login needs http, see below.)

## Controls (hidden until you ask)
The playback card is not always on screen. It appears when you hover the bottom-centre of the window, press a key (Space, left/right arrows, media keys), press **C** (toggle), or tap the screen on touch devices, then fades out. Buttons: shuffle, previous, play/pause, next, and the cast icon (opens the source menu). Click the bar to seek.

## Melt effect
Every 7-14 seconds the face/cover layer ripples and melts for about 3 seconds (SVG turbulence displacement). Press **G** to trigger it. It is skipped when the OS has "reduce motion" on.

## Demo cover
`www/assets/cover.jpg` is an illustrated stand-in. Overwrite it with any square image (for example your own Charlie Puth cover) and the background glow, cover card and melt all follow it. `preview.html` in the zip root is a one-file copy with the cover embedded; open it directly.

## Sources
- **Spotify**: create an app at developer.spotify.com, add redirect URI `http://127.0.0.1:5173/` (shown in the menu), paste the Client ID, Connect. Start any song in a Spotify app on any device; LyricGlow follows it (Premium needed for its play/next/prev buttons).
- **Apple Music**: needs an Apple Developer account to make a MusicKit developer token (JWT). Paste it, Connect, then search and play inside the app.
- Lyrics: not available from either service's public API, so both use LRCLIB timed lyrics. Songs missing there show the album card only.

## Windows
- Easiest: `npm i && npm run serve`, open http://127.0.0.1:5173 in Edge/Chrome, then Install app (PWA). Works for Apple Music (browsers have DRM).
- Installer: `npm i && npm run dist:win`. Stock Electron has no Widevine DRM, so use this for Spotify; Apple Music playback needs a Widevine build such as castlabs Electron.

## Android TV
```
npm i @capacitor/core @capacitor/cli @capacitor/android
npx cap add android && npx cap sync
```
In `android/app/src/main/AndroidManifest.xml` add:
```
<uses-feature android:name="android.software.leanback" android:required="false"/>
<uses-feature android:name="android.hardware.touchscreen" android:required="false"/>
```
and inside the main `<activity>`'s intent-filter add `<category android:name="android.intent.category.LEANBACK_LAUNCHER"/>`; set `android:banner` on `<application>` to a 320x180 image. Build with `npx cap open android` (Android Studio) and sideload the APK. Remote: OK = menu, left/right = prev/next, play/pause key works.
