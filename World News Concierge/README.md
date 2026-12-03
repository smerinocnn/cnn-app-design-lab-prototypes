# World News Concierge — v2 (Vossi)

A single-file HTML prototype of a mobile news-concierge app built on the Figma [Vossi Mobile Apps UI Kit 2.0](https://www.figma.com/design/dA5UIw67V11QmjeHmfBa9O/Vossi--Mobile-Apps-UI-Kit-2.0?t=x1R2wcJUV7ZE7pCS-0). Content snapshot: CNN homepage, 2026-12-02.

## Contents

- `world-news-concierge.html` — the entire prototype (~3,600 lines). No build step, no dependencies.
- `wnc-images/` — 17 real CNN photos pulled from today's homepage (spotlight + stories + summary + later + evening + doc).

## Run it

Open the HTML file directly in a browser:

```bash
open "world-news-concierge.html"
```

…or serve the folder locally so `wnc-images/` loads cleanly over `http://`:

```bash
cd "World News Concierge"
python3 -m http.server 8765
# then visit http://localhost:8765/world-news-concierge.html
```

## What's in it

The left rail is a design-time preview panel: pick a flow (Onboarding / Home / Morning / Midday / Evening / Search / Saved / Settings), a home variant (A pure chat / B hybrid / C feed), step through the screens, and toggle the Concierge drawer or dark theme.

### Flows

- **Home** — three variants on the same morning. **A** is a chat-first concierge, **B** is a hybrid dock with a spotlight, **C** is a CNN-style top-stories feed with a Vossi "Liquid Glass" bottom dock.
- **Morning** — 5-minute briefing, then the three-card summary, then an infographic spread, then the long-read analysis.
- **Midday** — rolling threads on the day's three biggest stories.
- **Evening** — lean-back recommendations (documentary, live channel, podcast, series) and the documentary detail hero.
- **Search** — recent + trending queries, with results filtered live against today's stories.
- **Saved** — a populated shelf with All / Articles / Audio / Documentary tabs, plus the empty state.
- **Settings** — profile and sections, topics chip-grid editor, notifications with quiet hours and theme segment.

### Today's lead stories

- **Spotlight** — new Covid-19 variant driving up US cases
- **Stories** — planet past 1.5°C for a full year · DOJ Nvidia chip probe · GOP breaks with Trump · MLB lockout · Maceo Parker dies at 83
- **Analysis** — *The planet just crossed 1.5°C for a full year. What that actually means*
- **Evening doc** — *Maceo: The Funk, The Horn, The Life*

### Dark theme

Toggle "Dark theme" in the left rail. It flips the page chrome and preview surface via a CSS custom-property override (`html[data-theme="dark"]`); the phone surface itself keeps its own iOS-faithful palette.

## How it's wired

- **State** — a single `state` object with `flow`, `step`, `variant`, `concierge`, `theme`, plus v2 in-memory fields (`savedTab`, `searchQuery`, `settingsTopics`, `notifPrefs`, `themeMode`). The rail-controllable fields persist to `localStorage`.
- **Dispatch** — `FLOWS[flow].screens[step]` identifies the current screen; `renderScreen(id)` switches to one of ~20 screen renderers.
- **Events** — a single delegated click handler on `#body` reads `data-action="…"` attributes (e.g. `goto-search`, `toggle-topic`, `set-theme-mode`).
- **Design tokens** — CSS custom properties mirror the Vossi semantic layer (`--vossi-fg-primary`, `--vossi-bg-elevated`, etc.) and flip under `[data-theme="dark"]`.
- **Content refresh** — the prototype was last refreshed with the `/update-content` and `/update-images` skills; both read today's CNN homepage, rewrite the `MOCK` object, and download photography into `wnc-images/`.

## Reset

Click **Reset preview** in the left rail to wipe both `localStorage` and the v2 in-memory state (search query, saved tab, topics selection, notification prefs, theme mode) and return to the default morning view.
