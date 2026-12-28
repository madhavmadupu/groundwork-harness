---
name: ui-artifacts
description: Design rules and a light/dark token template for self-contained HTML output (widgets, dashboards, diagrams, report pages, published artifacts), plus the render-look-fix loop for slides, docs and office files. Use before writing any standalone HTML page or artifact, or when styling a deck or document. Don't use for a product's own web app, which follows that app's design system.
---
# UI artifacts

Consistency comes from removing choices: pick a role, not a colour; start from the template, not a blank page; follow numbers, not adjectives.

## HTML pages and artifacts
- **Start from [template.md](template.md).** Copy its HTML into a new file, keep its `:root` token block, and build inside `<main>`. The block carries light values and a `prefers-color-scheme: dark` override, because nothing outside the page supplies a theme.
- **Inline widgets are different.** When a host tool provides its own CSS variables (for example the visualize tool's `read_me`), use the host's variables and do not paste this block.
- **Colour by token only:** `var(--card)`, `var(--muted-foreground)`, `bg-[var(--card)]` in Tailwind. Never hardcode a light-only or dark-only colour (`#fff`, `bg-slate-900`) outside the token block. To add a colour, add a token with a light and a dark value.

| Group | Tokens |
|---|---|
| Surfaces | `--background`, `--card`, `--sidebar` |
| Borders | `--border`, `--card-border` |
| Text | `--foreground`, `--muted-foreground`, `--placeholder`, `--code-foreground` |
| Accent and status | `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--accent`, `--link`, `--success`, `--warning`, `--error` |
| Charts | `--chart-1` … `--chart-6` (for chart design itself, use the `dataviz` skill if present) |

- **Contrast:** at least 4.5:1 for body text and text on `--primary`; at least 3:1 for accents, status colours, chart marks and borders that carry meaning.
- **Type:** the template sets the font stack, 14px body, 1.45 line height. Do not set another font family. Nothing below 12px, SVG labels included.
- **One styling route:** plain CSS, or one Tailwind build if the host allows it. Everything else inline; no other CDNs.
- **Layout by size:** a single-purpose visual with at most one control row and under about 450px tall sits flush (no outer card, sections split by hairline `--border` dividers). Anything with tabs, filters, search or wide tables is a full page: `--background` page, panels in `--card` with `--card-border`.
- **Sizing traps:** no `100vh`, `h-screen` or `height: 100%` on the top-level container; no scroll box nested inside an inline widget.
- **Responsive:** works at 360px wide; one or two columns on narrow screens; tab strips scroll horizontally; detail views become a sheet or a back-button view.
- **Canvas:** read colours with `getComputedStyle(document.documentElement).getPropertyValue('--foreground')` and redraw on `matchMedia('(prefers-color-scheme: dark)')` change.

## Decks and documents
Use the matching format skill (`pptx`, `docx`, `xlsx`, `pdf`, `google-workspace`) for mechanics. Apply these on top:
- **Palette per topic:** one dominant colour at 60–70% of visual weight, one or two supporting tones, one sharp accent. If the palette would fit any other deck unchanged, it is not specific enough.
- **Slides:** every slide gets a visual element; vary layouts; dark–light–dark across the deck. Titles 36–44pt, hero numbers 60–72pt, body 14–16pt, captions 10–12pt; titles at least twice the body size; 30pt safe margins on a 720×405pt canvas.
- **Docs:** title 28–32pt, H1 24pt, H2 18pt, H3 14pt, body 11pt at 1.15 line spacing; dark grey body text, not black; at most two fonts; no two adjacent sections with the same shape; never open a section with a table.

## Before finishing: render, look, fix
Render every page or slide to an image (browser screenshot, or export to PNG/PDF), look at each one, and fix overlap, clipping, low contrast and empty areas in a second pass. If no renderer is available, report the visual check as **not run**.
