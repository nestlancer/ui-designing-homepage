# homepage-financial-clarity — theme notes

Six templates copied from `homepage-financial-clarity-v1` into this lab (`samples/T02` … `T15`). Each renders in **light and dark** from one token layer. The earlier M01 · M03 · M04 · M05 shortlist stays in the gallery.

| ID | Template | Folder | Themes |
|----|----------|--------|--------|
| T02 | Collected Core | `samples/T02-collected-core/` | light + dark |
| T05 | Coin Stack | `samples/T05-coin-stack/` | light + dark |
| T06 | Pyramid Gates | `samples/T06-pyramid-gates/` | light + dark |
| T12 | Dark Vault | `samples/T12-dark-vault/` | dark (original) + light (new) |
| T14 | Pill Ledger | `samples/T14-pill-ledger/` | light + dark |
| T15 | Orbit Rails | `samples/T15-orbit-rails/` | light + dark |

## How the theme is wired

Every file carries the same three pieces, inline, no dependencies:

1. **Boot script** in `<head>`, before first paint: `?theme=` → `localStorage['nl-theme']` → `prefers-color-scheme`, then writes `data-theme="light|dark"` on `<html>`. No flash of the wrong theme.
2. **Two token blocks.** `:root` holds light; `[data-theme="dark"]` overrides the same variable names. Colour never appears twice — dark is a palette swap, not a second stylesheet.
3. **A round toggle** in the bar (`.theme-fab`, sun/moon, `aria-pressed`, `aria-label`), before the "All templates →" link. It flips the attribute, persists to `localStorage`, and swaps the logo to the opposite-signature SVG (`.logo-light` / `.logo-dark`).

`color-scheme` is set in both token blocks so form controls, scrollbars and the default canvas follow the theme.

## What changed per file

**T02 Collected Core** — new `--track / --arc-2 / --arc-3` tokens; donut track became a `.track-ring` class instead of a hard `#eef3f5` stroke; ring arcs, legend dots and status swatches all read the same three vars. Dark track is `#182931`, so the unfilled span is visible without glowing.

**T05 Coin Stack** — coins are dark metal in dark mode (`#2a4148 → #17272f`), with the coloured top disc kept at its status hue so the stack silhouette survives the flip. The stage becomes a teal-to-navy gradient; the shelves pick up a teal rim light instead of a grey shadow.

**T06 Pyramid Gates** — the three tier fills were hard hexes in SVG `fill=` attributes, which cannot read `var()`. They are now `--tier-1/2/3` tokens applied through inline `style="fill:var(--tier-x)"`, shared with the ledger swatches. Dark tier-3 / light tier-3 were darkened slightly so the 9.6 px white gate captions clear 4.5:1.

**T12 Dark Vault** — the only dark-native template, so the work ran backwards: `:root` now leads with light tokens and the original dark palette moved into `[data-theme="dark"]`. The vault card gradient, ring track, tick marks, live-dot glow, lit-arc `drop-shadow` and chip background all became tokens. The dial total dropped from 40 px to 33 px so `₹4,28,500` sits inside the inner ring in both themes. The arc remains decorative in both — it still encodes no percentage.

**T14 Pill Ledger** — fills keep their own gradients in both themes; only the pending and due stops shift, and the paid gradient's light end was pulled back so white 9.5 px status text clears 4.5:1 in both. The total pill goes from a mint gradient to teal glass.

**T15 Orbit Rails** — the dashed orbit turns teal-tinted in dark, the hub gains a soft radial halo, satellite pills lift on a deeper shadow, and the bar hairline becomes white-alpha.

Mobile fix carried along with the theme pass: at ≤ 620 px T14's fills stack name over status inside the same bar, so at 360 px you read `Milestone 2 — Design` / `PAID` rather than `Milestone …`.

## Verification

Rendered and checked through the local server (`python3 -m http.server 8124`), 6 templates × 2 themes × 2 widths:

- `scrollWidth` equals viewport at 1440 and 390 — no horizontal scroll, 24/24.
- Contrast sweep over every visible text node (colour vs. nearest opaque background): no failures. T14's pill labels are the one advisory case — the auditor reads `background-color`, and those labels sit on `background-image` gradients; checked by hand, every fill stop is ≥ 4.74:1 against white.
- Locked strings verbatim in both themes, 24/24 — H2, support line, all three rows with status and tabular ₹, `₹4,28,500 collected`, `PREVIEW · ILLUSTRATIVE`, `Preview, not a live checkout`, and the five rails.
- With JavaScript disabled, all figures and strings still render (nothing is injected by script).
- Toggle test: click flips `data-theme`, writes `localStorage`, updates `aria-pressed`, second click returns.
- Reduced-motion pass (`prefers-reduced-motion: reduce`, system dark and system light): no locked text hidden behind opacity or transform.
- No-JS icons: the sun/moon pair is scoped so exactly one shows even when `data-theme` is absent (the attribute is only written by the boot script).

## Known trade-offs

- T12's light theme is an invention, not a token swap of a design that already existed. It reads well but it is the newest surface in the set — worth the closest look.
- Dark mode is a *palette* move, not a *material* move. T05's metal and T14's glass are re-tinted, not re-rendered; if you want dark to change the material logic (matte, no gradients) that is a second pass.
- The gallery (`index.html`) pins both themes side by side in live iframes, so the two-column comparison is the real file in each theme, not a screenshot.
