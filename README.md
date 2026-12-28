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
- **Plugin system:** install plugins from a file, a link, pasted code or the built-in catalog. Three plugins are included: Linter, Version history and Site templates.
- **Focus mode, auto-closing brackets, autosave indicator** and smooth animations everywhere.
- **Line wrapping** for long lines (on by default on phones, toggle in the menu), plus a horizontal scroll slider and arrow keys when wrapping is off.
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

## Plugins
Open the plugin icon in the left bar. Plugins are single `.js` files that call `Pumb.plugin({...})`.

Included plugins:
| Plugin | What it does |
| --- | --- |
| Linter | Finds unclosed blocks, extra `end`, typos in commands and missing quotes, and warns on every run |
| Version history | Saves a snapshot on every run (up to 20 per file) and restores any of them |
| Site templates | Business card, calculator, quiz and notes, created as a new file in one tap |

Optional plugins (not installed by default, install them from the catalog in the plugin panel):
| Plugin | What it does |
| --- | --- |
| Code statistics | Lines, characters, pages, functions, buttons and the most used commands |
| Color palette | Pick a color and insert it, or a ready `style` line with that color |
| Emoji | A grid of emoji that insert into your code |
| Quick snippets | Adds buttons to the bottom bar: menu, form, card, counter, random number, timer |
| Pomodoro timer | 25 minutes of work and 5 minutes of rest |

### Write your own
```js
Pumb.plugin({
  id: "hello",
  name: "Hello",
  description: "Adds one command to the palette.",
  activate: function (api) {
    api.addCommand("Say hello", function () { api.toast("Hello from a plugin!"); });
  }
});
```
Available in `api`: `addCommand`, `addSnippet`, `addPanel`, `on("run" | "change", fn)`, `getCode`, `setCode`, `insert`, `createFile`, `goLine`, `toast`, `warn`, `storage.get/set`, `fileName`, `commandNames`, `onDisable`.

### Add plugins to the catalog
Put the plugin `.js` file into the `plugins/` folder and add an entry to `plugins/plugins.json` with its `url` (the file name). The editor reads `plugins/plugins.json` by default. To use another catalog, open the plugin panel, tap **Catalog source** and paste the full link to its `plugins.json`. Install only plugins you trust: a plugin is code that runs inside the editor.

## Install

### Android app (APK)
1. Open the **Releases** section of this repository (the **Releases** link on the repository page) and open the latest release.
2. Scroll down to **Assets** and tap **`Pumb-Plus.apk`** to download it. It is a ready APK, nothing to unzip.
3. Open the downloaded file and allow installing from this source if Android asks.
4. Launch **Pumb+**.

> The APK is signed with a debug key, so it can be installed directly but is not meant for the Play Store.

### Web app (no download)
Open the published site in Chrome and choose **Add to Home screen**. After the first visit the editor works offline.

## Build the APK yourself
The app is built automatically by GitHub Actions, so no computer is needed.
1. Create the file `.github/workflows/android.yml` and paste the contents of `android.yml` into it.
2. Open **Actions → Build Android APK → Run workflow**.
3. When the run finishes (green check), scroll to **Artifacts** at the bottom of the run page and tap **Pumb-Plus-APK**. It downloads as a zip file: unzip it and `Pumb-Plus.apk` is inside.

To get the APK on the **Releases** page (the easiest way to download it), create a release with a tag such as `v1.0.0`. Tags that start with `v` start the build automatically and attach `Pumb-Plus.apk` to the release.

## Project structure
| File | Purpose |
| --- | --- |
| `index.html` | The editor with the Pumb+ interpreter inside (one file) |
| `plugins/` | Plugin files (`linter.js`, `history.js`, ...) and the catalog `plugins.json` |
| `manifest.webmanifest`, `sw.js` | Web app install and offline support |
| `icon.png`, `icon-192.png`, `icon-512.png`, `splash.png` | Logo, app icon and launch screen |
| `package.json`, `capacitor.config.json` | Android app configuration (Capacitor) |
| `android.yml` | GitHub Actions workflow that builds the APK |

## Tech
Plain HTML, CSS and JavaScript, packaged for Android with [Capacitor](https://capacitorjs.com/). No frameworks and no build step for the editor itself.

## License
MIT. See the `LICENSE` file.
