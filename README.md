# azAd HTML-Template

An HTML5 ad template for image and video banner ads. Just drop in a media file (image or mp4-video), adjust a few plain settings and its ready to use in an ad campaign — no HTML/CSS editing required.
<br><br>

> [!NOTE]
> This project builds on top of the repository [azAd Boilerplate](https://github.com/behring5/azAd), which provides the underlying click-tag handling, helper functions (`create()`, `track()`, `azLog()`) and all other features like preview mode or ad tag generator. For more info see [github page](https://github.com/behring5/azAd).

<br>

## 🚀 Quick start

1. Download the `./dist` folder or [azAd-html-template.zip](./azAd-html-template.zip)
2. Add a media file (image or video) into the folder
3. Open the `index.html` and edit the AD SETTINGS.
4. zip it and upload it to a CDN server/Ad Server

---

## ⚙️ Settings (`index.html`)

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

<br>

> [!IMPORTANT]
> Set clickout via the `?clicktag=` URL parameter when the ad is served, or hardcode it into index.html `var clickTag = 'https://yourclick-url.com'`
