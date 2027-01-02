# easyrender desktop

The desktop app opens on the studio, which builds 3D models on this computer with the user's own
Claude Code or Codex and Blender. The Go menu opens the signed-in web app in a second window. That part
has no second UI: it loads the hosted app (`https://easyrender.ai/dashboard` by default), so the
library, connectors and credits ship once, in `apps/web`. The shell adds the native parts: windows
and menu, one running instance, an `easyrender://` link handler, and an offline screen that retries
by itself.

It lives outside the root Bun workspace, like `apps/mobile`, with its own `bun.lock`. Electron
downloads a ~100 MB binary when it installs, and Vercel installs the root workspace on every build.

## Why Electron, not Tauri

- The app is WebGL: `<model-viewer>` and three.js render the GLB, plus AR/Quick Look assets.
  Electron ships one Chromium, so the viewer behaves the same on macOS, Windows and Linux. Tauri
  uses the system webview (WKWebView, WebView2, WebKitGTK), which differs per OS in WebGL and
  video decoding, and we would be debugging three engines.
- Everything is TypeScript on Bun. Tauri needs a Rust toolchain in CI and for contributors.
- Genfeed (`genfeedai/genfeed.ai`, `apps/desktop`) already ships Electron with the same release
  path (electron-builder, notarised macOS build), so there is a worked example to follow.
- The cost is size (~100 MB installed). That is acceptable for a creative tool people install once.

Revisit if the desktop app ever needs a heavy native core. It does not today: rendering runs on
Replicate and the shell only shows it.

## Run it

```bash
cd apps/desktop
bun install
bun run start      # builds, then opens the studio; its Library is production
bun run dev        # builds, then opens the web app window on http://localhost:3000/dashboard
```

## The studio

It runs in its own isolated Electron window with a dedicated preload (`preload-studio.cjs`), so the
hosted web app window never gains access to local CLI execution. `Cmd/Ctrl+5` brings it back.

- **First run:** the window asks for a photo and offers four samples, the same files the website
  shows (`apps/web/public/showcase`). A bar below says what is missing: Claude Code, Codex, Blender.
  One agent and Blender are enough. The bar goes away when nothing is left to fix, and the checks run
  again when the window gets focus back (`src/shared/setup.ts`).
- **Sign-in stays with the CLI:** the app asks `claude auth status` and `codex login status`, and
  shows the command to run when one says it is signed out. It never handles that login.
- **Engines:** the local `claude` CLI (`claude-opus-5-6`) and `codex` CLI (`gpt-6.3-astra`), with
  the local `blender`.
- **Generate 3D (`Photo -> GLB`):** builds the product twice, each in its own folder, with separate
  named parts. The app reopens both files in an empty Blender scene and compares each outline with
  the photo (`src/studio/model-check.py`). A texture without a UV map, which a web viewer cannot draw,
  goes to the correction as a fault. A fresh model picks the better build, twice with the order
  swapped, then one correction run fixes the faults it listed. The correction is kept only when it
  wins the same comparison. Opus 5.6 or Astra 6.3 can make both builds, or each can make one.
  With both CLIs ready the studio starts on one build each; otherwise the one that is there makes both.
- **Clean up 3D (`GLB -> Cleaned GLB`):** runs deterministic Blender cleanup (merge vertices,
  remove loose fragments, strip raw Bump nodes, guarantee UVs, render reopened-GLB preview) or
  full AI-guided cleanup with Claude Opus 5.6 or Astra 6.3.

- **Save to Library:** the button on a finished model sends the GLB and its photo to the user's
  account, for free, and nothing leaves the computer before that click. Signed out, it opens the
  system browser first, where Google sign-in works, and saves when the browser comes back
  (`src/studio/account.ts`: the site's OAuth with PKCE on a local port). The key is kept encrypted by
  the system keychain. File > Sign out of Easy Render forgets it. `Library` opens in the browser too.

Blender runs in the background, with no window. The studio uses a Blender that is already installed.
Without one the setup bar has a button that downloads the official build from blender.org into
`~/.easyrender/blender/`, checks its SHA-256 and unpacks it. The version, sizes and checksums are in
`src/shared/blender-release.ts`. Blender has no Intel Mac build, so there the button opens blender.org.

Start `bun run dev` at the repo root first when you use the local URL. `EASYRENDER_DESKTOP_APP_URL`
overrides the URL (https, or http on localhost only), for example a Vercel preview.

```bash
bun run typecheck
bun run test
bun run pack       # unsigned, unpacked app in release/ to check the packaging config
bun run dist       # installers for the current OS: dmg+zip, nsis, AppImage
```

## Release it

Releases are made on the Mac that holds the Developer ID certificate, from a commit that is on
`main`, with `APPLE_API_KEY` (path to the `.p8`), `APPLE_API_KEY_ID` and `APPLE_API_ISSUER` set:

```bash
bun run release 0.1.0 --check   # builds, signs, notarises and verifies; publishes nothing
bun run release 0.1.0
```

It builds for Macs with an Apple chip and publishes two GitHub releases:

- `desktop-vX.Y.Z`: the `.dmg` of that version.
- `desktop-latest`: the feed installed apps read (`src/updater.ts`). They check at start and every six
  hours, download in the background and install when the app quits. It also holds
  `easy-render-mac.dmg`, the newest version under a fixed name: the website's download page links to it.

## What it does

- Security: `contextIsolation`, `sandbox`, no Node in the page. The app origin stays in the window.
  Every other https link (Stripe Checkout, docs, Google) opens in the system browser; file,
  javascript and plain-http URLs are dropped (`src/shared/app-url.ts`).
- `easyrender://build?render=…&expires=…&signature=…` opens the studio on the photo of a preview from
  the website. The signature is the website's and lasts ten minutes; the app only asks its own origin.
- `easyrender://open/<path>` opens `/dashboard`, `/library`, `/connectors`, `/credits`, `/account`
  or `/r/<id>` in the running window.
- The page sees `window.easyrenderDesktop` (`{ isDesktop, platform }`) so the web app can adapt, for
  example to leave room for window controls.
- Menu: Go (Cmd/Ctrl+1 to 4), Open in browser, standard edit, view and window items.

## Not done yet

- **Windows and Linux releases.** Windows needs its own signing certificate and a test on a real computer.
- **Google sign-in.** Google blocks OAuth in embedded browsers, so "Continue with Google" opens in
  the system browser and the desktop session stays signed out. Email sign-in works in the window.
  The fix is a one-time code handed back through `easyrender://`. See the follow-up issue.
- **Window chrome.** The window uses the native title bar. A hidden title bar with the app rail
  under the traffic lights waits for the app shell in `apps/web` and `window.easyrenderDesktop`.
