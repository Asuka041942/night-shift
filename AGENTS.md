# NIGHT SHIFT (《公主请上班》) — Agent & Repo Rules

This repository (`https://github.com/Asuka041942/night-shift`) deploys two completely isolated Cloudflare Pages sites:
- **Full 30-Day Buyout Edition (`main` branch)** → `https://nightshift.goldfishwork.com/` (Cloudflare Pages project `night-shift`; also mirrored on GitHub Pages)
- **Free 12-Day Demo (`demo` orphan branch)** → `https://demo.goldfishwork.com/` (Cloudflare Pages project `gongzhu-demo`, physically stripped of District 2 `万o广场` & Days 13–30; never merge `demo` into `main` or vice versa!)

## 1. Prevent Version Divergence Across Conversations & Tools
- **ALWAYS sync before editing**: At the start of any task, run `git status` and `git pull --ff-only origin main` before modifying any file. If `origin/main` is ahead, integrate on top of the latest `main` — NEVER overwrite files from older chat scratch folders or manual export copies.
- **Work directly in this repo**: Make all changes here and deploy via `git commit && git push origin main` (confirming with the user before pushing when the scope was not yet explicitly approved).

## 2. File Architecture & `index.html` Inline Bundle
- Runtime loading: `index.html` loads `<script src="data.js?v=X.Y"></script>` and inlines the exact contents of the 4 runtime JS files inside its final `<script>...</script>` tag in this exact order, separated by `\n\n;\n`:
  1. `engine.js`
  2. `telemetry.js`
  3. `ui.js`
  4. `effects.js`
  followed by the Service Worker / early-CTA bootstrap IIFE.
- **Keep standalone files and `index.html` 100% in sync**: Whenever you edit `engine.js`, `telemetry.js`, `ui.js`, or `effects.js`, you MUST re-splice the updated file(s) back into `index.html` and verify exact substring match + JS syntax parse on all files before committing.

## 3. Release Version & PWA Cache Checklist (`sw.js`)
Whenever releasing gameplay, data, or UI changes to `main`, bump the version string (`X.Y`) consistently across all 4 places so returning mobile PWA players do not stay stuck on cached assets:
1. `sw.js`: `CACHE = 'ns-cache-vX-Y'` and `./data.js?v=X.Y`
2. `index.html`: `<link rel="preload" as="script" href="data.js?v=X.Y">`, `<script src="data.js?v=X.Y"></script>`, `ns_sw_v` (`'X.Y'`), and `sw.js?v=X.Y`
3. `ui.js` (and synced in `index.html`): menu footer `版本 vX.Y`
4. Keep `data.js` formatted as `window.STREET_DATA=<JSON>;\n` with `schema: 1`.

## 4. Product & UI Guardrails (User Decisions)
- **Preserve live features**: Never drop the cross-domain archive migration button (`.migrate-inline-btn`) in `collection()`, the Afdian support modal (`support_qr.png`), PWA manifest/icons, or existing storylines (`Anora`, `Karaoke`, `Health`, `Ah-Jie`, `Champagne Tower`, etc.).
- **Tiered PC-98 customer portraits (`clients_pc98.jpg`)**: Customer cards (both in 客卡图鉴 and night-shift `.customer-card`) use the unified 5×4 PC-98 16-bit pixel + Galgame eyes sprite sheet `clients_pc98.jpg` (3 SSR with luxury night backgrounds + bespoke faces, 9 SR with bespoke faces including Black foreigner `client_mxa0l3g5`, 8 shared R/N Galgame big-eyes faces; locked album cards & anonymous street-corner `.hunt-portrait` clues keep SVG silhouettes). Keep `clients_pc98.jpg` precached in `sw.js`.
- **No heavy blur filters**: Avoid SVG `<feGaussianBlur>`, CSS `filter: blur()`, or `backdrop-filter` in core screens to keep mobile frame rates and load times fast.
- **Ending/Achievement hints**: Write `hint` text in natural, concise Chinese clues without raw stat comparator jargon (`≥`, `≤`, internal flag names).

## 5. Verification Before Pushing
Before pushing any runtime change to `origin main`:
1. Verify syntax parse (`new vm.Script(...)`) on `data.js`, `engine.js`, `telemetry.js`, `ui.js`, `effects.js`, `sw.js`, and the inline `<script>` extracted from `index.html`.
2. Verify all 4 standalone JS files match inside `index.html`'s inline bundle.
3. Verify `data.js` loads cleanly into `engine.js` with no broken event/ending/client references and no stale `v(prev)` cache strings.
