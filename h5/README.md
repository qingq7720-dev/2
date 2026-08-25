# NovelPreview H5

An original, fully clickable **Vue 3 + Vite + Vue Router (hash mode)** mobile H5 preview of a
novel-reader app. All content (titles, blurbs, chapters) is original placeholder text, all book
covers are pure CSS gradients, and all data is mocked in `src/data/mock.js` — no backend, no
external assets.

## Run

```bash
cd h5
npm install
npm run dev       # dev server at http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build locally
```

Open it in a mobile viewport (e.g. 390 × 844 in devtools). Routes use hash history, so the built
`dist/` folder also works from any static file server or `file://`.

## Screens

| Route | Screen |
|---|---|
| `#/` | Home (Hot / New tabs, banner, recommends, For You grid) |
| `#/genres` | Genre sidebar + book rows |
| `#/search` | Search with history chips + Most Popular ranking |
| `#/book/:id` | Book detail (hero, stats, chapters, View All sheet) |
| `#/read/:chapterId` | Reader (5 themes, font size, paywall, catalogue drawer) |
| `#/shelf` `#/mine` `#/login` | Bookshelf, profile, mock Google login |
| `#/vip` `#/pay/return` | Top up (VIP + coin packs) and payment result |
| `#/history` `#/transaction` `#/unlocked` | Reading / transaction / unlock lists |
| `#/settings` `#/feedback` | Settings (theme pickers, auto-unlock) and contact form |
| `#/agreement` `#/privacy` `#/acceptable-use-policy` | Policy documents |

Chapters 1–2 of every book are free; chapter 3+ is locked and uses the coin paywall
(wallet starts with 200 coins + 50 bonus, persisted to `localStorage`).

## Theming

All colors are CSS variables declared in `src/styles/theme.css`.

### Overall theme (`--primary-*`)

The core brand tokens are:

```css
:root {
  --primary-color: #ca279e;
  --primary-600: #8d169a;
  --secondary-color: #f77084;
  --primary-gradient: linear-gradient(to right, #f77084, #8d169a);
  --hot-color: #ff4266;
  /* ...text, surface, radius, shadow tokens... */
}
```

Edit them directly, or switch the whole preset via the `data-site-theme` attribute on `<html>`:

- `default` — pink/purple (`#ca279e`)
- `velvet` — soft rose (`#dc739e`)
- `pulse` — coral (`#ee806a`)
- `storyfolios` — blue (`#2563eb`)

In the app: **Mine page → floating "Theme" chip**, or **Settings → Appearance → Theme**.
To add a preset, add a new `html[data-site-theme="yourname"] { ... }` block overriding any tokens.

### Recharge template (`--recharge-*`)

The Top up page (and the reader paywall's pay button) uses a separate token group so the recharge
template can be re-skinned without touching the rest of the app:

```css
--recharge-vip-from / --recharge-vip-to / --recharge-vip-text   /* dark VIP cards */
--recharge-gold                                                  /* VIP accent + crown */
--recharge-offer-from / --recharge-offer-to                      /* FIRST-TIME OFFER ribbon */
--recharge-badge-best-from / --recharge-badge-best-to            /* "Best" badge gradient */
--recharge-badge                                                 /* HOT / +41% badges */
--recharge-coin-selected-bg                                      /* selected coin card bg */
--recharge-bonus / --recharge-coin-icon                          /* bonus text, coin icon */
--recharge-pay-from / --recharge-pay-to / --recharge-pay-text    /* Subscribe / pay button */
--recharge-channel-active-border                                 /* active payment channel */
```

Presets switch via `data-recharge-theme` on `<html>`: `default` (dark purple), `blue`, `rose`.
In the app: **Settings → Appearance → Recharge template color**.

Both attributes are persisted (with all other user state) under the
`novelpreview-h5` key in `localStorage` by `src/store.js`.

## Structure

```
h5/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js            # app bootstrap
    ├── router.js          # hash router, all routes
    ├── store.js           # reactive store + localStorage persistence + actions
    ├── toast.js           # tiny toast bus
    ├── styles/theme.css   # ALL design tokens + presets + base styles
    ├── data/mock.js       # books, chapters, packs, home curation
    ├── components/        # TabBar, NavBar, BookCover, BannerSwiper, BottomSheet, AppIcon, ToastHost
    └── pages/             # one SFC per route
```

## Notes

- No UI library (no Vant); every component is hand-rolled and driven by the tokens above.
- Payments, Google login, and "Add to Home Screen" are mocks — they update local state and toast.
- `PayReturn` accepts `?status=success|processing|declined` and has an in-page mock toggle.
