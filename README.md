# azAd HTML-Template

An HTML5 ad template for image and video banner ads. Just drop in a media file (image or mp4-video), adjust a few plain settings and its ready to use in an ad campaign — no HTML/CSS editing required.

> [!NOTE]
> This project is based on / builds on top of the [azAd Boilerplate](https://github.com/behring5/azAd), which provides the underlying click-tag handling, ad tag generator, and helper functions (`create()`, `track()`, `azLog()`).

## Quick start

1. Download the `./dist` folder.
2. Add a media file you want to use as html ad
3. Open the `index.html` and edit the AD SETTINGS.
4. zip it and upload it to a CDN server/Ad Server

---

## Settings (`index.html`)

| Setting                | Description                                                                                                    |
| ---------------------- | -------------------------------------------------------------------------------------------------------------- |
| `mediaType`            | `'image'` or `'video'`                                                                                         |
| `mediaSrc`             | path to your image or video file                                                                               |
| `adWidth` / `adHeight` | fixed pixel size (e.g. `300`/`250` for an MPU). Leave both `0` for a fullscreen/responsive ad                  |
| `mediaVerticalAlign`   | `'center'` (default), `'top'` or `'bottom'` — only relevant for responsive ads that don't fill the full height |
| `backgroundColor`      | background color behind the media (hex or rgba)                                                                |
| `mediaBorder`          | add a lightgrey border around the ad                                                                           |
| `videoLoop`            | loop the video                                                                                                 |
| `videoProgressBar`     | show a playback progress bar                                                                                   |
| `videoSoundButton`     | show a button letting the user turn sound on/off                                                               |
| `videoAutoplay`        | autoplay the video (muted, as required by browsers)                                                            |
| `vtrPixels`            | VTR tracking pixel URLs per quartile (`q0`/videostart, `q1`, `q2`, `q3`, `complete`)                           |
| `vtrTrackEveryLoop`    | if the video loops, re-fire the VTR pixels on every loop instead of only the first play                        |

Set `clickTag` via the `?clicktag=` URL parameter when the ad is served, or hardcode it like `var clickTag = 'https://yourclick-url.com'` for local testing.

---

## Project structure

```
src/
  index.html          ad markup + the settings block above
  azAd.js              azAd Boilerplate: click-tag handling, ad tag generator, DOM/log helpers
  azAd-html.js          media setup: builds the image/video element and wires up the optional features
  style.scss / style.css / style.min.css
  assets/               drop your creative files here
scripts/
  build.js              build & zip script
```

## Build & zip

```
npm install       # once
npm run build     # compiles style.scss -> dist/style.min.css, merges + minifies azAd.js
                  # and azAd-html.js -> dist/azAd-html.min.js, writes dist/index.html
npm run zip       # runs the build, then zips dist/* into azAd-html-template.zip
                    at the repo root
```

The `dist/` folder (and the assets folder) are not included in the zip — assets are added by ad ops directly to the ad server or manually alongside the zip contents, depending on the ad server's requirements.
