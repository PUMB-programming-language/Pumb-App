<p align="center">
  <img src="icon-512.png" alt="Pumb+ logo" width="160">
</p>

<h1 align="center">Pumb+ Editor</h1>

<p align="center">
  A mobile-first code editor for <b>Pumb+ (Pump Plus)</b>, a simple programming language for building websites.<br>
  Write, run and export websites right on your phone.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/platform-Android-3ddc84" alt="Android">
  <img src="https://img.shields.io/badge/works-offline-blue" alt="Offline">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="MIT">
</p>

## Features
- **Smart editor:** syntax highlighting, line numbers, auto-indent, auto `end` for blocks, and a quick-keys bar for symbols like `" { } ( )`.
- **Live preview:** the site re-runs while you type and runs in an isolated frame, with a separate console tab for errors.
- **VS Code-style side panel:** multiple files, search across all files, find and replace, and a file outline of pages and functions.
- **Command palette:** quickly run any action, from formatting code to switching themes.
- **8 themes:** Dark, Light, Dracula, Ocean, Forest, Neon, Sakura and Solarized.
- **Built-in help:** every command with a short description, tap to insert.
- **Export:** save your program as a `.pump` file or download a ready-to-publish website as a single HTML file.
- **Autosave:** your files stay in the app between launches.

## What is Pumb+?
Pumb+ (also called Pump Plus) is a small language where one line is one command. A program becomes a working website with no HTML, CSS or JavaScript needed:

```
h "Hello!"
set score = 0
button "Click me"
  set score = score + 1
end
text "Score: {score}"
```

## Install

### Android app (APK)
1. Open the **Releases** page of this repository and download `Pumb-Plus.apk`.
2. Open the file on your phone and allow installing from this source if Android asks.
3. Launch **Pumb+**.

> The APK is signed with a debug key, so it can be installed directly but is not meant for the Play Store.

### Web app (no download)
Open the published site in Chrome and choose **Add to Home screen**. After the first visit the editor works offline.

## Build the APK yourself
The app is built automatically by GitHub Actions, so no computer is needed.
1. Create the file `.github/workflows/android.yml` and paste the contents of `android.yml` into it.
2. Open **Actions → Build Android APK → Run workflow**.
3. When the run finishes, download the **Pumb-Plus-APK** artifact.

To attach the APK to a release, create a release with a tag such as `v1.0.0`. Tags that start with `v` start the build automatically.

## Project structure
| File | Purpose |
| --- | --- |
| `index.html` | The editor with the Pumb+ interpreter inside (one file) |
| `manifest.webmanifest`, `sw.js` | Web app install and offline support |
| `icon.png`, `icon-192.png`, `icon-512.png`, `splash.png` | Logo, app icon and launch screen |
| `package.json`, `capacitor.config.json` | Android app configuration (Capacitor) |
| `android.yml` | GitHub Actions workflow that builds the APK |

## Tech
Plain HTML, CSS and JavaScript, packaged for Android with [Capacitor](https://capacitorjs.com/). No frameworks and no build step for the editor itself.

## License
MIT. See the `LICENSE` file.
