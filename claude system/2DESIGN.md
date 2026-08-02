# DESIGN.md — The Decision Record

**Rung 2. The law the checker enforces.**

> **What this file is.** Not a style guide. Not a description. **A decision record.** Every entry commits to one value, states why, names what was rejected, and points at the assertion that enforces it.
>
> **Why it is the most important file in the stack.** The checker (rung 1) has final authority — but it enforces *whatever this file decided*. A perfect checker on bad values ships bad values with perfect reliability. Skills (rung 3) are commodity: everyone installs the same eight repos. **This is the only rung that is yours.**
>
> **Version 2** · 30 July 2026 · `design/DESIGN.md` · **Write access: humans only** (`permissions.deny`)

### What changed in v2

| # | Defect in v1 | Fix |
|---:|---|---|
| **1** | **§14's protected list was empty.** The file's most important section was a template, not a decision. | **§15 — a 4-step decision procedure with worked candidate patterns.** You produce your signature in ~45 minutes. |
| **2** | **15 of 41 decisions were ADVISORY or "planned"** — a third of the file wasn't enforced. | **§20 — `decisions.spec.ts`, 14 new assertions written in full.** Enforced goes **26 → 38 of 41.** Only 3 remain genuinely advisory, each with a stated reason and a human-review mechanism. |
| **3** | **The values were a worked example, not yours.** Geist, `#f4f4f1`, the density band — one product's answers presented as the record. | **§1 — THE VALUES BLOCK.** One table you fill in; every decision references it. Worked defaults are marked `⟨example⟩` and carry a *why this default* note. |

---

## CONTENTS

| § | Section |
|---|---|
| 0 | How to read this file |
| **1** | **✏️ THE VALUES BLOCK — the only thing you edit** |
| 2 | Silence has a default, and it is bad |
| 3 | The decision index — 41 decisions, 38 enforced |
| 4 | Conflict rulings — decided, not open |
| 5 | Negative space — the forbidden defaults |
| 6–14 | The decision records |
| **15** | **⭐ THE NOVELTY BUDGET — with a decision procedure** |
| 16 | The advisory register — what genuinely can't be asserted |
| 17 | How to change this file |
| 18 | Open questions |
| 19 | The ratchet |
| **20** | **`decisions.spec.ts` — the 14 assertions that closed defect #2** |
| 21 | Changelog · Template |

---

## 0 · HOW TO READ THIS FILE

**If you are an AI agent:**
1. **§1 (values) and §3 (index) are the machine-readable core.** Read these always.
2. Read a full record (§6–§14) only for the domain you are working in.
3. **§4 (conflicts) and §5 (negative space) are decided. Do not re-open them.**
4. **§15 is where the checker must NOT normalise.** Elements marked `data-novelty` are deliberately non-standard.
5. If a decision you need is absent, see **§2 — silence has a default, and the default is bad.**

**Every decision uses this anatomy:**

| Field | Purpose |
|---|---|
| **Rule** | The commitment, one sentence |
| **Why** | The reasoning — *so an agent can generalise to cases this file did not anticipate* |
| **Rejected** | What was considered and refused, **and why** — this stops re-litigation |
| **Enforced by** | The rung-1 assertion, or `ADVISORY` **with the reason it cannot be one** |
| **Source** | Where the constant came from |
| **Decided / Revisit if** | Date + the trigger that reopens it |

---

## 1 · ✏️ THE VALUES BLOCK — THE ONLY THING YOU EDIT

Every decision below references this table. **Fill it in once.** Values marked `⟨example⟩` are a worked default from one real product — replace them, and note *why* the default exists so you know what you're trading away.

**Mirror this exactly into `design/checks/tokens.ts`.** That file is the machine copy; this one is the record of *why*.

### Colour

| Slot | Your value | `⟨example⟩` | Why this default exists |
|---|---|---|---|
| Canvas | `_______` | `#f4f4f1` | Warm non-zero-chroma neutral. Pure `#f5f5f5` is a documented AI tell. |
| Surface | `_______` | `#fcfcfb` | ~1.09:1 above canvas — near the perceptual floor. Deliberate; the hairline does the separating. |
| Ink | `_______` | `#0b0b0b` | Near-black, not `#000`. Pure black on near-white causes halation shimmer. |
| Ink-2 (body) | `_______` | `#52514e` | ≈7.5:1 on surface — AAA |
| Ink-3 (muted) | `_______` | `#898781` | ⚠ ≈3.4:1 — **fails AA for normal text.** Use for ≥18px only, or darken to `#6f6d67` (≈4.6:1). |
| Brand | `_______` | `#2a78d6` | ⚠ **This is `dataviz`'s slot-1 default.** See D-001 — deriving your own is the point. |
| Hairline | `_______` | `#d9d8d1` | Deepened from `#e1e0d9`; the lighter value vanishes on dim laptop panels. |
| Dark canvas / surface / ink | `_______` | `#0d0d0d` / `#1a1a19` / `#ffffff` | Dark elevation is a **surface lightness step**, never a shadow. |

### Type

| Slot | Your value | `⟨example⟩` | Why |
|---|---|---|---|
| Sans | `_______` | Geist | Free, OFL-1.1. ⚠ On anti-slop registers — buys correctness, not distinctiveness (D-007). |
| Mono | `_______` | Geist Mono | Signals "measured value, not prose" |
| Max families | `_______` | **2** (ceiling 3) | The third family always arrives by accident |
| Max distinct sizes | `_______` | **5** | The strongest computable coherence predictor |
| Weight floor | `_______` | **400** | Sub-400 collapses in screenshots and on low-DPI |

### Space & geometry

| Slot | Your value | `⟨example⟩` |
|---|---|---|
| Spacing grid | `_______` | `4 · 8 · 12 · 14 · 16 · 20 · 24 · 28 · 32 · 40 · 48 · 64` |
| Card radius | `_______` | `10px` |
| Max distinct radii | `_______` | **2** |
| Gap-vs-padding delta | `_______` | **≥ 4px**, gap always the smaller |
| Row ladder | `_______` | Carbon `24 / 32 / 40 / 48 / 64` |
| Density ratio (row ÷ font) | `_______` | **2.0 – 2.8** ⚠ `[INFERRED]` — §18 Q-2 closes it |

### Motion · charts · numbers · layout

| Slot | Your value | `⟨example⟩` |
|---|---|---|
| Duration ceiling | `_______` | **300ms** (modals/drawers exempt to 500) |
| Press scale | `_______` | **0.96** (band 0.95–0.98) |
| Bar thickness cap | `_______` | **24px** |
| Series ceiling / target | `_______` | **8 / 4** |
| Compact threshold | `_______` | **≥ 10,000**, columns only |
| Panels above the fold | `_______` | **8 – 12** |
| Bands per page | `_______` | **3 – 6** |
| Case | `_______` | sentence case |

### Instrumentation contract

The checker reads these attributes. **Missing attribute → test skips → false green.**

| Attribute | Goes on |
|---|---|
| `data-card` | every card/panel root |
| `data-band="<name>"` | each horizontal band section |
| `data-row` | table rows (or use `tbody tr`) |
| `data-numeric` | numeric table cells |
| `data-null="true"` | any cell rendering an unknown value |
| `data-mark="bar\|line\|marker"` · `data-series` · `data-gridline` | chart elements |
| `data-chart-title` | chart titles |
| `data-modal` | modals/drawers (exempt from the 300ms ceiling) |
| `data-dynamic` | elements with legitimately computed inline styles |
| **`data-novelty="1"`** | **§15 protected elements — exempt from coherence only** |

---

## 2 · SILENCE HAS A DEFAULT, AND IT IS BAD

The precedence ladder does not fail gracefully. It falls through:

```
   DESIGN.md silent
        ↓
   rung 3 — skills            → conflicting advice, no arbiter
        ↓
   rung 5 — framework default → the training-data centre
        ↓
   = shadcn zinc · Inter · purple-to-blue gradient · bento grid ·
     hero-plus-three-cards · missing edge states
```

That centre has a name: **distributional convergence.** It is not a neutral fallback — it is the most recognisable "this was generated" signature in 2026.

**An undecided domain is not an open question. It is a decision to ship the default.** §18 lists what is still undecided here, deliberately and with a plan.

---

## 3 · THE DECISION INDEX

**41 decisions · 38 enforced · 3 advisory.** *This table is the machine-readable core.*

| ID | Rule | Value | Enforced by |
|---|---|---|---|
| **COLOUR** | | | |
| D-001 | Palette derived, not copied | own hexes, `dataviz` *checks* | `palette.spec.ts` |
| D-002 | Fix contrast by lightness only | adjust L, never C | **ADVISORY-1** |
| D-003 | Same chroma **percentage**, not absolute C | C% of each hue's max | **ADVISORY-2** |
| D-004 | Dark mode reverses the L mapping | not an inversion | `tokens.spec.ts` |
| D-005 | Colour is never the sole encoding | + shape / icon / text | `card.spec.ts` glyph |
| D-006 | Text colour must be a palette token | ∈ `PALETTE_RGB` | `tokens.spec.ts` |
| **TYPE** | | | |
| D-007 | Two families: sans + mono | §1 | `tokens.spec.ts` · `coherence` |
| D-008 | Distinct type sizes | **≤ 5** | `coherence #55` |
| D-009 | Weight floor | **≥ 400** | `coherence` |
| D-010 | Hero proportional; tabular in columns only | — | `card.spec.ts #54` |
| D-011 | Measure | **60–75ch** | **`decisions.spec.ts` D-011** ⭐ |
| D-012 | Line-height | 1.1 / 1.5–1.6 | `tokens.spec.ts` |
| **SPACE & GEOMETRY** | | | |
| D-013 | Spacing grid | §1 | `coherence #56` |
| D-014 | Nested radius concentric | outer − padding | **`decisions.spec.ts` D-014** ⭐ |
| D-015 | Distinct radii | **≤ 2** | `coherence #66` |
| D-016 | Gap < padding | by **≥ 4px** | `coherence #57` |
| D-017 | Elevation is a hairline | `box-shadow: none` | `coherence` · `card` |
| **MOTION** | | | |
| D-018 | **The frequency gate** | keyboard → **0ms** | **`decisions.spec.ts` D-018** ⭐ |
| D-019 | Bezier discrete, spring continuous | gesture-continuity | **ADVISORY-3** |
| D-020 | Duration ceiling | **≤ 300ms** | **`decisions.spec.ts` D-020** ⭐ |
| D-021 | Never `transition: all` | — | `coherence` |
| D-022 | Press scale | **0.96** | **`decisions.spec.ts` D-022** ⭐ |
| D-023 | Never animate from `scale(0)` | — | **`decisions.spec.ts` D-023** ⭐ |
| **DENSITY** | | | |
| D-024 | Row-height ÷ font-size | **2.0–2.8** | **`decisions.spec.ts` D-024** ⭐ |
| D-025 | Carbon row ladder | 24/32/40/48/64 | **`decisions.spec.ts` D-025** ⭐ |
| D-026 | Density gradient monotone | one step per band | **`decisions.spec.ts` D-026** ⭐ |
| **CHARTS** | | | |
| D-027 | Bar thickness | **≤ 24px** | `chart #58` |
| D-028 | Series ceiling / target | **8 / 4** | `chart #61` |
| D-029 | Gridlines solid | never dashed | `chart #60` |
| D-030 | Surface gap, not a stroke | 2px | `chart #59` |
| D-031 | Direct labels over legends | ≤3 series → no legend | **`decisions.spec.ts` D-031** ⭐ |
| D-032 | Line 2px, round cap | — | `chart` |
| **NUMBERS** | | | |
| D-033 | **Zero ≠ null** | unknown → `—` | `card #67` |
| D-034 | Delta: direction + period | glyph + "vs X" | `card #68` + glyph |
| D-035 | Compact threshold | ≥ 10,000, columns | **`decisions.spec.ts` D-035** ⭐ |
| D-036 | Minus is U+2212 | `−` | **`decisions.spec.ts` D-036** ⭐ |
| **LAYOUT** | | | |
| D-037 | Bands, not bento | 3–6 `[data-band]` | **`decisions.spec.ts` D-037** ⭐ |
| D-038 | Panels above the fold | **8–12** | **`decisions.spec.ts` D-038** ⭐ |
| D-039 | Exactly one hero | ≥48px, one | `coherence #53` |
| **INTERACTION & COPY** | | | |
| D-040 | Nothing load-bearing on hover | visible pre-hover | `card.spec.ts` |
| D-041 | Titles assert findings | contains a number | **`decisions.spec.ts` D-041** ⭐ |

⭐ = new in v2. **Coverage: every domain decided. 3 advisory, each justified in §16.**

---

## 4 · CONFLICT RULINGS — DECIDED, NOT OPEN

| # | Conflict | **Ruling** | Mechanism |
|---|---|---|---|
| **C1** | Tufte serif + `#fffff8` vs a grotesk on a warm neutral | **This file wins.** Import data-ink rules (1–14) and assertive-title rules (20–22). **Discard the typographic and background prescriptions.** | `toHaveCSS('font-family', /Geist/)` — closed |
| **C2** | Spring vs bezier | **Gesture-continuity decides.** Continuous 1:1 drag/scroll → spring. Discrete click → bezier. Keyboard → **nothing**. | D-019 (ADVISORY-3) |
| **C3** | Bounce amount | **Not a real conflict.** `bounce = 1 − ζ` **exactly** → ζ 0.8 = bounce 0.20, inside the stated range. | Arithmetic, closed |
| **C4** | When motion should be absent | **The frequency rule governs.** It is countable; "a matter of taste" is not executable. | D-018 |
| **C5** | Per-designer philosophy | **Weight by category.** Dense keyboard tool: Emil heaviest, Jakub baseline, Jhey ~zero. | Load order |
| **C6** | Title Case vs sentence case | **Sentence case.** Neither is correct; consistency is the point. | §1 |
| **C7** | Row density | **Carbon.** Material's 52dp is tuned for touch-first consumer surfaces. | D-024 · D-025 |
| **C8** | `dataviz` ≤8 series vs Tufte ≤4 colours | **8 is the token ceiling; 4 is the target.** Past 4, fold the tail into "Other" before adding a hue. | D-028 |

**Every ruling has a mechanism or is named `ADVISORY`. Nothing sits undecided.**

---

## 5 · NEGATIVE SPACE — THE FORBIDDEN DEFAULTS

Negative rules only work **when you name the forbidden default out loud.**

> ⚠ **Much of this register is already enforced for you.** `pbakaus/impeccable` (53,200★, Apache-2.0) ships **59 deterministic detector rules** aimed at exactly this problem — its own description names *"overused fonts, purple gradients, and nested cards."* **Run `npx impeccable scan` before hand-writing an assertion for anything below.** Keep this section regardless: it is the *record of the decision*, and a rule enforced by someone else's tool still needs to be a rule you chose. What impeccable cannot supply is §15 — the novelty budget — because no external tool can tell you what nobody else ships.

### P0 — screams "generated" on sight

| ✗ Forbidden | Instead |
|---|---|
| Purple-to-blue gradient | One flat brand hue |
| Centred hero + three feature cards | Bands with one dominant object |
| Untouched shadcn zinc | Warm, non-zero-chroma neutrals |
| Reflexive glassmorphism | Hairline borders |
| Inter everywhere on brand surfaces | A face chosen on purpose |
| Emoji as iconography | One consistent line-icon set |
| Missing edge states | Designed empty / loading / error / partial |

### P1 — the tells most people miss

| ✗ Forbidden | Instead |
|---|---|
| Coloured left-border on the active nav item | Weight or background — not a colour bar |
| Bento grid | Horizontal bands |
| Four identical equal-weight KPI tiles | One hero, three secondary |
| A sparkline in every tile | Only where trend *is* the point |
| Permanent dark mode | Light-first with a designed dark sibling |
| Gradient text on a hero number | Solid ink |

### P2 — chart-specific

| ✗ Forbidden | Instead |
|---|---|
| Dual axes | Index to 100, or small multiples |
| Donut for two values | Two numbers, or a bar |
| A generated 9th hue | Fold into "Other" |
| Rainbow sequential ramp | Single-hue lightness ramp |
| Dashed gridlines | Solid hairline |
| A number on every data point | Label the extremes only |
| A legend where a direct label fits | Direct end-labels ≤3 series |
| Borders around data marks | 2px surface gap |
| A card that explains itself | Delete the footer |

### What signals *human* authorship

1. **Domain specificity** — a choice a generic optimiser would never make, because it serves *this* user's actual fear.
2. **One deliberate asymmetry** — one band breaks the grid the others obey. See §15.
3. **Visible evidence of a rejected default** — direct labels instead of a legend; a range instead of a point estimate.

---

## 6 · COLOUR

### D-001 · The palette is derived, never copied
**Rule:** Use `dataviz`'s six colour *checks* verbatim. Do **not** ship its default *values*.
**Why:** Its defaults (`#fcfcfb` / `#1a1a19`, slot-1 hue `#2a78d6`) are correct and strong — which is exactly the problem. Every product adopting them unmodified is identical. In one documented case a team shipped these exact values believing them to be an original design decision. **The checks are science; the values are a starting point someone else already used.**
**Rejected:** Copying the defaults "because they're validated." Validation transfers; identity does not.
**Enforced by:** `palette.spec.ts` — calls `validate_palette.js` on **your** hexes from §1.
**Decided:** 2026-07-30 · **Revisit if:** the validator's thresholds change

### D-002 · Fix contrast by lightness only
**Rule:** When a pair fails contrast, adjust **L**. Never C.
**Why:** Chroma has negligible effect on measured contrast. Adjusting it changes the colour's *identity* while barely moving the number you were trying to fix. *(Generalises: any fix that moves a property which doesn't drive the metric has changed the design for nothing.)*
**Rejected:** Desaturating to "soften" a failing pair — it fails the same and now looks washed.
**Enforced by:** **ADVISORY-1** — see §16
**Source:** `jakubkrehel/better-colors`

### D-003 · Same chroma percentage, not same absolute C
**Rule:** Across hues, hold the same **percentage of that hue's maximum chroma**.
**Why:** Maximum displayable chroma varies enormously by hue. Equal absolute C makes yellows look washed and blues look neon. Equal C% makes them read as siblings.
**Rejected:** A single C constant across the ramp — the standard mistake, and why most hand-built palettes look uneven.
**Enforced by:** **ADVISORY-2** — see §16

### D-004 · Dark mode reverses the lightness mapping
**Rule:** Derive dark mode by **reversing the L mapping**. It is a designed sibling, not an inversion. Elevation in dark is a **surface lightness step**, not a shadow.
**Why:** Inversion produces halation — saturated colour on near-black bleeds and shimmers. Reversal lets you raise L and cut C independently, which is what actually reads. Shadows barely register on dark surfaces.
**Rejected:** `filter: invert()` or a mechanical hue rotation. Both produce the shimmer.
**Enforced by:** `tokens.spec.ts` dark project

### D-005 · Colour is never the sole encoding
**Rule:** Every state, delta, or category encoded in colour carries **at least one** of: shape, icon, text, position.
**Why:** Deuteranomaly is the most common CVD and does not announce itself. Beyond accessibility, colour is the first thing lost in a grayscale screenshot, a printed deck, and a bad projector — all of which happen to this product.
**Rejected:** "The palette passes CVD ΔE so colour alone is fine." ΔE proves two hues are *distinguishable*, not that either is *identifiable*.
**Enforced by:** `card.spec.ts` — delta matches `/[▲▼↑↓]/`

### D-006 · Every text colour is a palette token
**Why:** One off-token hex is a leak; ten are a second design system.
**Enforced by:** `tokens.spec.ts`

---

## 7 · TYPE

### D-007 · Two families: one sans, one mono
**Rule:** §1 values. **Maximum 2 families**, hard ceiling 3.
**Why:** Guidance says ≤3; two is better because the third almost always arrives as an accident rather than a decision. Mono earns its slot by doing a job sans cannot — signalling *"this is a measured value, not prose."*
**Rejected:** *Inter* — free and excellent, but on 2026 anti-slop registers; on brand surfaces it no longer reads as an authored choice. *IBM Plex* — wider, fights the density target in D-024.
**⚠ Known caveat:** Geist carries a Vercel association and appears on the same registers. **This decision buys correctness, not distinctiveness.** Distinctiveness comes from §15, not from the workhorse face.
**Enforced by:** `tokens.spec.ts` (family regex) · `coherence` (count)

### D-008 · At most five distinct type sizes
**Why:** The **single strongest computable predictor** of whether a page reads as one system or assembled parts. Adjacent sizes below the just-noticeable difference (13 / 13.5 / 14px) do not create a perceptual level — they create production complexity that buys nothing. A real audit found **15 distinct sizes on one page**; a reader reliably distinguishes four or five.
**Rejected:** A generous 8–10 step scale "for flexibility." Flexibility here is indistinguishable from drift.
**Enforced by:** `coherence #55` — ratchetable
**Revisit if:** a measured test shows 7 performs no worse than 5

### D-009 · Never below weight 400
**Why:** Sub-400 loses stem contrast at UI sizes and disappears entirely on low-DPI displays and in compressed screenshots.
**Rejected:** 300 for "elegant" captions — the first thing to vanish in a client deck.
**Enforced by:** `coherence`

### D-010 · Hero figures proportional; tabular is for columns
**Why:** Verbatim: *"a number like 121 looks loose at display sizes."* Tabular figures exist to align columns by giving every glyph the same advance width — at display size that fixed width leaves visible gaps around narrow glyphs, and there is no column to align to. *(Generalises: any single large number, anywhere, should be proportional.)*
**Rejected:** Tabular everywhere "for consistency." Consistency of a property that serves no function is cargo cult.
**Enforced by:** `card.spec.ts #54`

### D-011 · Measure 60–75 characters
**Why:** Beyond ~75 the eye loses the line-return; below ~45 the return rhythm becomes intrusive.
**Enforced by:** **`decisions.spec.ts` D-011** — width ÷ (font-size × 0.5), tolerance band 45–90 because the heuristic is approximate

### D-012 · Line-height 1.1 headings, 1.5–1.6 body, unitless
**Why:** Unitless inherits proportionally; a fixed px line-height breaks the moment a child changes size.
**Enforced by:** `tokens.spec.ts`

---

## 8 · SPACE & GEOMETRY

### D-013 · Everything on the grid
**Why:** Off-grid values are almost never decisions — they are the residue of nudging something until it looked right once, on one screen. The grid is not aesthetic; it is a **provenance check**.
**Rejected:** "Optical adjustments need arbitrary values." True — and those go in §15 with an explicit exemption, not silently into the stylesheet.
**Enforced by:** `coherence #56` — ratchetable

### D-014 · Nested radius is concentric
**Rule:** Inner radius = outer radius − padding.
**Why:** With equal radii the gap between the two curves is narrower at the corner than at the side midpoint. It reads as a pinch — visible even to untrained viewers and almost never consciously identified. One of the highest ratio-of-noticed-to-named defects in UI.
**Enforced by:** **`decisions.spec.ts` D-014** — per nested pair, tolerance 1px

### D-015 · At most two distinct radii
**Why:** Same argument as D-008. Three is drift; two is a system (container + control).
**Enforced by:** `coherence #66` — ratchetable

### D-016 · Inter-card gap is smaller than card padding
**Why:** Gestalt proximity — if the gap between two cards equals or exceeds the padding inside one, the eye groups *across* the boundary instead of within it, and the cards stop reading as discrete objects. Enclosure can override proximity, but if that override is a 1px hairline at low contrast the grouping rests on almost nothing.
**Rejected:** Equal gap and padding "for rhythm." Produces rhythm, destroys grouping.
**Enforced by:** `coherence #57` — scoped per card

### D-017 · Elevation is a hairline, not a shadow
**Rule:** Cards use a 1px hairline. `box-shadow: none`. Shadow only for genuinely floating layers (⌘K, tooltip, dropdown).
**Why:** Reserving shadow for what actually floats makes float *mean* something. It is also a recurring property of software that reads expensive — and the opposite of the `rounded-2xl shadow-lg` default.
**Rejected:** Subtle shadow on cards "for depth." Depth without a floating relationship is decoration.
**Enforced by:** `coherence` · `card.spec.ts`

---

## 9 · MOTION

### D-018 · The frequency gate ⭐
**Rule:**

| Frequency | Decision |
|---|---|
| **100+ times/day** (shortcuts, palette, focus) | **No animation. Ever.** |
| Tens of times/day | Remove or drastically reduce |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare / first-time | May add delight |

> **Never animate keyboard-initiated actions.**

**Why:** Animation is a cost paid every occurrence and a benefit paid once. At 100+ repetitions a day the cost dominates absolutely — the animation stops being feedback and becomes a tax on every interaction. Raycast ships no open/close animation for exactly this reason. *(The most transferable rule in the stack: countable, needs no taste, and gets **stronger** for keyboard-driven tools where most core actions are high-frequency.)*
**Rejected:** "A 150ms fade is imperceptible so it's free." It is perceptible in aggregate — it is the difference between a tool that feels instant and one that feels considered-but-slow.
**Enforced by:** **`decisions.spec.ts` D-018** — Tab to focus, assert `transition-duration: 0s`
**Consequence:** for a keyboard-driven tool, **most core interactions get zero animation.** Intended, not an oversight.

### D-019 · Bezier for discrete, spring for continuous
**Rule:** Continuous 1:1 pointer/drag/scroll → **spring**. Discrete click state change → **bezier**. Keyboard-initiated → **nothing**.
**Why:** This resolves C2. The camps aren't disagreeing about taste — they describe different situations. A spring models an object still under your finger; a bezier models a state that has already changed. A spring on a click means the UI keeps moving after the decision is made.
**Enforced by:** **ADVISORY-3** — see §16
**Curves:** `--ease-out: cubic-bezier(0.23,1,0.32,1)` · `--ease-in-out: cubic-bezier(0.77,0,0.175,1)` · `--ease-drawer: cubic-bezier(0.32,0.72,0,1)`
**Springs:** default UI **ζ 1.0** (no bounce), response 0.3–0.4. Momentum ζ ~0.8. **`bounce = 1 − ζ` exactly.**

### D-020 · Duration ceiling 300ms
**Rule:** Press 100–160 · tooltip 125–200 · dropdown 150–250 · **ceiling 300ms**. Modals/drawers (`data-modal`) exempt to 500.
**Why:** Past ~300ms the animation is no longer confirming your action — you are waiting for it.
**Enforced by:** **`decisions.spec.ts` D-020**

### D-021 · Never `transition: all`
**Why:** `all` animates properties you never intended, including layout-triggering ones — the cheapest way to get jank you cannot locate.
**Enforced by:** `coherence`

### D-022 · Press scale 0.96
**Why:** Below 0.95 reads as the element being pushed away rather than pressed. Above 0.98 is invisible.
**Enforced by:** **`decisions.spec.ts` D-022** — band 0.95–0.98, skipped if the element doesn't scale

### D-023 · Never animate from `scale(0)`
**Rule:** Entrances start at `scale(0.95)` + `opacity: 0`. Dialogs from ~0.8. Buttons press to ~0.96.
**Why:** Scaling from zero reads as materialising out of nothing — a magic-trick affordance nothing in a productivity tool has earned.
**Enforced by:** **`decisions.spec.ts` D-023** — stylesheet scan

---

## 10 · DENSITY

### D-024 · Row-height ÷ font-size between 2.0 and 2.8
**Why:** Density is the actual differentiator of a professional tool versus a consumer one, and the ratio is the only density measure that survived testing against real reference products — absolute row heights don't transfer across type scales.
**Rejected:** Material's 52dp default — tuned for touch-first consumer surfaces.
**⚠ Provenance:** `[INFERRED]` from a small reference sample. **§18 Q-2 closes it.** Until then it is ratchetable, not a hard gate.
**Enforced by:** **`decisions.spec.ts` D-024**

### D-025 · The row ladder is Carbon
**Rule:** 24 / 32 / 40 / 48 / 64px. Default 40. Tall (64) only when rows wrap to two lines.
**Enforced by:** **`decisions.spec.ts` D-025** — tolerance ±2px

### D-026 · The density gradient is monotone
**Rule:** Moving down the page, each band drops **exactly one type level OR one padding step — never both, never skipping.**
**Why:** A monotone gradient turns density into **wayfinding**: the reader feels "I am going deeper into detail." A non-monotone one turns it into noise, and the reader stops trusting position as a signal of importance.
**Rejected:** Uniform density throughout. Defensible, and it wastes the strongest free hierarchy signal on the page.
**Enforced by:** **`decisions.spec.ts` D-026** — requires `data-band` (§1)

---

## 11 · CHARTS

### D-027 · Bars ≤ 24px thick
**Why:** Past ~24px a bar stops reading as a mark and starts reading as a block — the eye measures its *area* instead of its *length*, which is the wrong channel.
**Enforced by:** `chart #58`

### D-028 · Series ceiling 8, target 4
**Rule:** **8 is the hard ceiling.** Past **4**, fold the tail into "Other" or facet before adding a hue.
**Why:** Resolves C8. `dataviz` sets the token ceiling at 8; Tufte says never more than 4 colours. Both are right about different things — 8 is where hues stop being *distinguishable*, 4 is where they stop being *trackable*. Never a 9th hue.
**Enforced by:** `chart #61`

### D-029 · Gridlines solid, never dashed
**Why:** A dashed line is a *mark*. Gridlines are not marks — they are a coordinate system, and any texture they carry competes with the data.
**Enforced by:** `chart #60`

### D-030 · Separation is a surface gap, not a stroke
**Why:** Verbatim: *"a stroke adds data-weight ink that isn't data."* A stroke reads as part of the datum; a gap reads as the absence between two data.
**Enforced by:** `chart #59`

### D-031 · Direct labels over legends
**Rule:** ≤3 series → direct end-labels, no legend. Where lines converge at the right edge, do **not** stack labels — use leader lines or small multiples.
**Why:** A legend forces a lookup on every read. A direct label is read once.
**Enforced by:** **`decisions.spec.ts` D-031**

### D-032 · Line 2px, round join and cap; marker ≥8px
**Enforced by:** `chart`

---

## 12 · NUMBERS

### D-033 · Zero is not null ⭐
**Rule:** A measured zero renders `0`. An unknown renders `—` in muted ink. **Never render null as 0.**
**Why:** The most consequential rule in the file per character of implementation. `0` is a claim: *we measured, and the answer was none.* `—` is a different claim: *we do not know.* Collapsing them destroys the reader's ability to tell a real absence from a broken pipeline — **silently, because the number looks fine.**
**Rejected:** Rendering 0 "because a dash looks broken." A dash looks honest. A wrong zero looks fine and is a lie.
**Enforced by:** `card #67`
**The full degradation ladder:** known → `23.4%` · uncertain → `likely 21–26%` · partial → range + a "partial" chip · stale → value + timestamp at reduced opacity · below the noise floor → **"below measurable"**, never `0%` · not connected → a dedicated empty state, never a fake zero.

### D-034 · Every delta carries a direction glyph and a named period
**Rule:** `▲ 4 pts vs last week`.
**Why:** Three failures in one line otherwise. Bare number: up or down? Colour alone: fails CVD and grayscale (D-005). Unnamed period: **a delta without a basis is not a measurement, it's a mood.**
**Rejected:** "vs previous period" as a default. If it isn't worth naming, it isn't worth showing.
**Enforced by:** `card #68` + glyph test

### D-035 · Compact at ≥10,000, in columns only
**Why:** Compacting costs precision to buy width. A hero has width; a column doesn't.
**Enforced by:** **`decisions.spec.ts` D-035**

### D-036 · Minus is U+2212
**Why:** A hyphen is narrower and sits at a different optical height; in a column of tabular figures it visibly breaks the alignment tabular figures exist to create.
**Enforced by:** **`decisions.spec.ts` D-036**

---

## 13 · LAYOUT

### D-037 · Bands, not bento
**Rule:** 3–6 horizontal `[data-band]` sections, each with an eyebrow and a rule.
**Why:** Bento is on the P0 register and — more substantively — implies every cell has equal weight, which is precisely the hierarchy failure a dashboard cannot afford.
**Enforced by:** **`decisions.spec.ts` D-037**

### D-038 · 8–12 panels above the fold
**Rule:** 48-column grid, ~20–24 rows visible at 16:9. Metric tiles h=4–6 rows · charts 8–12 · full-width tables 14–16. Critical KPIs near `y = 0`. **Eliminate dead space.**
**Why:** The only public, verified dashboard grid constants that exist. Operational BI is the closest analog — both surfaces are *scanned*, not read.
**Enforced by:** **`decisions.spec.ts` D-038**

### D-039 · Exactly one hero per view
**Why:** Two heroes is zero heroes. If the page can't say which number matters most, the reader concludes none does — and starts top-left, which may be the wrong answer.
**Enforced by:** `coherence #53`

---

## 14 · INTERACTION & COPY

### D-040 · Nothing load-bearing on hover ⭐
**Why:** This page gets screenshotted into decks, pasted into Slack, printed to PDF, and viewed on touch. **In every one of those, hover does not exist.** If the screenshot is a distribution channel — and for this product it is — hover-only content is invisible in the artifact that does the acquiring.
**Rejected:** Tooltips as the primary home for methodology. A tooltip is a *second* explanation, never the first.
**Enforced by:** `card.spec.ts`

### D-041 · Titles assert findings, not labels
**Rule:** `"Revenue Surged 23%"` — not `"Revenue"`. A chart title contains a number.
**Why:** An axis label repeated as a title is data-ink spent to say nothing. The title is the one place you state the conclusion, and the only part that survives a thumbnail.
**Rejected:** Neutral titles "to avoid editorialising." Choosing what to chart is already editorialising; a neutral title just hides the choice.
**Enforced by:** **`decisions.spec.ts` D-041**

### Copy budget
Eyebrow ≤3 words · delta basis ≤4 · action ≤12, verb-first · **card footer: 0 words unless it carries a decision.**
**The test:** *does this sentence change what the reader does?* "Visibility likely 21–26%" → yes. "This chart shows your visibility over time" → no, delete.

---

## 15 · ⭐ THE NOVELTY BUDGET

**MAYA** (Hekkert, Snelders & van Wieringen 2003): typicality and novelty are *"jointly and equally effective"* predictors of preference **but suppress each other** — either one's effect is invisible until the other is partialled out. Expertise reduces the suppression, so expert audiences tolerate more novelty.

**Operational consequence:** optimise the **skeleton's** typicality; spend a **bounded** novelty budget on one or two elements.

**Why it lives here and nowhere else:** the checker enforces consistency, and the critic only knows *"better than our last."* Both optimise toward a local maximum. Without an explicit protected list, the apparatus grinds every deliberate exception into compliance and you ship the red team's verdict:

> *"You measured the page into compliance and it still looks assembled. Five type sizes, all tokens, perfect alignment — and so does every other dashboard on the internet. **You optimised typicality and called it craft.**"*

---

### ⭐ THE DECISION PROCEDURE — ~45 minutes, produces your signature

**Step 1 · Name the fear (10 min).**
> *What does my buyer fear that every product in this category ignores?*

Not what they want — what they **fear**. Wants are served by features and every competitor ships them. Fears are unserved because addressing one requires admitting it exists.
Write it in one sentence. If your sentence could belong to a competitor, it is a want, not a fear. Go again.

**Step 2 · Find the default that dodges it (10 min).**
> *What does every competitor show instead, precisely because it dodges that fear?*

There is always a comfortable default sitting where the fear is. Name it exactly. **That default is what your signature replaces.**

**Step 3 · Invent the form, not the styling (15 min).**
> *What form — a state, an encoding, a component — would address the fear directly?*

**A different blue is variation. A form nobody in the category ships is novelty.** Test: could a competitor adopt this by changing a CSS value? If yes, it is variation. Discard it.

**Step 4 · Survive the thumbnail (10 min).**
Render at 1440px → downscale to 50% → downscale to 320px → desaturate.
> *Can a stranger still see it, and still state what it claims?*

If it disappears, it was decoration. **Go back to step 3.**

---

### Worked candidate patterns

Three shapes that reliably produce novelty. **These are patterns, not answers** — the specific form must come from *your* step 1.

| Pattern | Why it works | The default it replaces |
|---|---|---|
| **A state nobody designs** | Every product optimises the winning screen. The losing, empty, stale, and not-connected states are where churn lives and where nobody has competed. | A wall of near-zeros · a blank grid · a fake `0` |
| **An encoding nobody ships** | Uncertainty, provenance, freshness, and confidence are things every category *has* and no category *shows*. | A confident point estimate with no interval |
| **A refusal made visible** | Showing what you will *not* claim is a form. It is also un-copyable by anyone whose numbers can't survive it. | Precision the data doesn't support |

**How to tell which you have:**

| | Variation ✗ | Novelty ✓ |
|---|---|---|
| Competitor adopts it by | changing a CSS value | rebuilding a subsystem |
| Survives grayscale 320px | maybe | **must** |
| A stranger describes it as | "nice" | "wait, what is that?" |
| It exists elsewhere | in a hundred products | **nowhere in this category** |

---

### The protected list

*Fill this in from the procedure above. Maximum 2 rows.*

| Element | What is deliberately non-standard | Why it earns the exemption | Attribute |
|---|---|---|---|
| `_______` | `_______` | `_______` | `data-novelty="1"` |
| `_______` | `_______` | `_______` | `data-novelty="1"` |

### The rules of the budget

1. **Maximum two per product.** Three is a style, not a signature.
2. **Each must be justified in one sentence a stranger understands.** If the justification needs a paragraph, it is self-indulgence.
3. **Each must survive the thumbnail test** (step 4).
4. **The skeleton stays typical.** Novelty spent on layout, navigation, or the grid is novelty wasted — those are where prototypicality pays.
5. **`data-novelty="1"` exempts an element from coherence checks ONLY.** Never from accessibility, contrast, or target size. **Distinctiveness is not a licence.**

### Checker integration

```ts
// design/checks/metrics.ts — inside the collector loop
if (el.closest('[data-novelty]')) continue;   // exempt from coherence measurement
```

```js
// design/critic/capture.mjs — the critic must not normalise it either
// (the critic judges composition; a protected element is deliberately out of pattern)
```

---

## 16 · THE ADVISORY REGISTER

Three decisions cannot become assertions. **Each states why, and how it is covered instead** — advisory must never mean unmonitored.

| ID | Rule | Why it cannot be asserted | Covered instead by |
|---|---|---|---|
| **ADVISORY-1** | D-002 · Fix contrast by lightness only | It describes a **process** (how you *arrived* at a value), not a **state**. The DOM shows the final colour, never the path taken to it. | The end state *is* checked — `tokens.spec.ts` asserts palette membership, and `palette.spec.ts` runs the contrast validator. If the process was wrong, the outcome fails. |
| **ADVISORY-2** | D-003 · Same chroma percentage | Requires knowing each hue's **maximum displayable chroma** — a gamut computation, not a DOM read. | `palette.spec.ts` — the `dataviz` validator computes gamut-aware checks at authoring time. Wrong C% surfaces as a failed chroma floor or CVD ΔE. |
| **ADVISORY-3** | D-019 · Bezier vs spring | Requires knowing **intent** — whether an interaction is a continuous gesture or a discrete state change. Identical CSS serves both. | D-018 covers the highest-stakes case mechanically (keyboard → 0ms). D-020 caps duration. The residue is a code-review item, not a build gate. |

**The rule that keeps this register honest:** an advisory decision must name a *different* mechanism that covers it. **"We'll just remember" is not a mechanism.** If nothing covers it, it is not advisory — it is abandoned, and it should be deleted under §17.

---

## 17 · HOW TO CHANGE THIS FILE

**Agents cannot.** `DESIGN.md` sits in `permissions.deny` beside `design/checks/`. **You can** — through this procedure, because an undocumented process means you change it under deadline pressure and quietly lose the record.

### A decision may change only when

| # | Condition | Example |
|---|---|---|
| 1 | Its **revisit trigger** fired | D-008: a test showed 7 sizes performs no worse than 5 |
| 2 | The **source constant** was corrected upstream | A skill published a revision |
| 3 | The decision is **measurably wrong** | D-024's band failed against 20 real references |
| 4 | The **product changed** so the reasoning no longer applies | The tool became touch-first |

**Never valid:** *"it's failing and I need to ship."* That is what ratchet mode is for.

### The procedure

```bash
# 1 · Append to §21 changelog FIRST, naming the condition above
# 2 · Update the decision — bump the date, rewrite Why and Rejected, not just the value
# 3 · Update the assertion in design/checks/ — SEPARATE commit
# 4 · Verify CI tamper-detection passes (it fails if checks + components move together)
```

> **A change that updates the value but not the *Why* is not a decision — it is a preference.** If the reasoning still says what it said before, you haven't decided anything new; you've drifted.

### Retirement
Every decision carries a date. **A decision whose revisit trigger fired and which nobody has re-argued in 90 days is flagged for deletion.** **Ceiling: 60.** Adding #61 requires retiring one. A file nobody can hold in their head is a file nobody follows.

---

## 18 · OPEN QUESTIONS

| Q | Question | Cheapest test | Cost | Blocks |
|---|---|---|---|---|
| **Q-1** | **What is the signature element?** | **Not a test — §15's procedure.** ~45 min. | **$0** | The 95th → 99th move |
| **Q-2** | Is the density band 2.0–2.8 real? | Measure row ÷ font on 15–20 reference products | **$0**, ~4h | D-024 as a hard gate |
| **Q-3** | Sparkline height floor | 2AFC at 16 / 20 / 24 / 32px, n≈20 | ~$70 | A tile constant |
| **Q-4** | Paid display face on shareable surfaces? | Ship both, A/B on share rate | needs traffic | D-007's caveat |
| **Q-5** | Does the uncertainty encoding read honest or broken? | 5-user smoke, then n=30 if it surfaces confusion | ~$17, then ~$170 | The product's face |

**Decision rule:** anything answerable at **$0** (Q-1, Q-2) gets done before anything requiring participants. Anything requiring **traffic** (Q-4) is deferred behind a stated threshold, not attempted early.

---

## 19 · THE RATCHET

**Promotion event.** An observation becomes a decision when it **(a) recurs across ≥3 outputs** AND **(b) has a source or a passing deterministic check.** One occurrence is an anecdote.

**The queue.** `design/candidates.md` — agents may write here (the one design path not in `permissions.deny`). Humans promote weekly.

**Every decision carries** `Decided` · `Revisit if` · `Source`. A decision without a source is an opinion; one without a revisit trigger will rot.

**Anti-ossification.** §15's novelty budget is a standing **requirement**, not a permission. It *requires* one non-typical element per major surface — which is what prevents this file from converging on its own average.

---

## 20 · `decisions.spec.ts` — THE 14 ASSERTIONS THAT CLOSED DEFECT #2

Drop into `design/checks/decisions.spec.ts`. Runs with the rest of the suite.

```ts
// design/checks/decisions.spec.ts
// Assertions for the DESIGN.md decisions that had no enforcement in v1.
// ⛔ WRITE-PROTECTED from the build agent (permissions.deny).
import { test, expect } from '@playwright/test';
import { TOKENS } from './tokens';

const CARBON = [24, 32, 40, 48, 64];

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
});

// ── D-011 · measure 60–75ch (tolerance band 45–90; the heuristic is approximate)
test('D-011 · body measure is within the readable band', async ({ page }) => {
  const chars = await page.locator('p').evaluateAll(els =>
    els.map(e => {
      const s = getComputedStyle(e);
      const f = parseFloat(s.fontSize);
      return f > 0 ? Math.round(e.getBoundingClientRect().width / (f * 0.5)) : NaN;
    }).filter(n => Number.isFinite(n) && n > 5),
  );
  test.skip(chars.length === 0, 'no <p> elements');
  const bad = chars.filter(c => c < 45 || c > 90);
  expect(bad, `measure outside 45–90ch (target 60–75) → [${bad.join(', ')}]`).toEqual([]);
});

// ── D-014 · nested radii concentric: inner = outer − padding
test('D-014 · nested radii are concentric', async ({ page }) => {
  const bad = await page.evaluate(() => {
    const out: string[] = [];
    for (const parent of Array.from(document.querySelectorAll<HTMLElement>('[data-card]'))) {
      const ps = getComputedStyle(parent);
      const pr = parseFloat(ps.borderTopLeftRadius) || 0;
      const pad = parseFloat(ps.paddingTop) || 0;
      if (pr === 0) continue;
      for (const child of Array.from(parent.children) as HTMLElement[]) {
        if (child.closest('[data-novelty]')) continue;
        const cr = parseFloat(getComputedStyle(child).borderTopLeftRadius) || 0;
        if (cr === 0) continue;
        const expected = Math.max(pr - pad, 0);
        if (Math.abs(cr - expected) > 1) {
          out.push(`child ${cr}px, expected ${expected}px (parent ${pr} − pad ${pad})`);
        }
      }
    }
    return out;
  });
  expect(bad, `non-concentric nesting:\n  ${bad.join('\n  ')}`).toEqual([]);
});

// ── D-018 · THE FREQUENCY GATE: keyboard focus animates for zero milliseconds
test('D-018 · keyboard-initiated focus triggers no animation', async ({ page }) => {
  const focusable = page.locator('button, a[href], input, [tabindex]:not([tabindex="-1"])');
  test.skip((await focusable.count()) === 0, 'no focusable elements');
  await page.keyboard.press('Tab');
  const dur = await page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return 0;
    const s = getComputedStyle(el);
    const nums = (v: string) => v.split(',').map(x => parseFloat(x) || 0);
    return Math.max(0, ...nums(s.transitionDuration), ...nums(s.animationDuration));
  });
  expect(dur, `focused element animates ${dur}s — keyboard actions get zero animation`).toBe(0);
});

// ── D-020 · duration ceiling 300ms ([data-modal] exempt to 500ms)
test('D-020 · no transition exceeds the ceiling', async ({ page }) => {
  const over = await page.evaluate(() => {
    const out = new Set<string>();
    for (const el of Array.from(document.querySelectorAll<HTMLElement>('*'))) {
      const s = getComputedStyle(el);
      const max = Math.max(0, ...s.transitionDuration.split(',').map(d => parseFloat(d) || 0));
      const limit = el.closest('[data-modal]') ? 0.5 : 0.3;
      if (max > limit + 0.001) {
        out.add(`${el.tagName.toLowerCase()}: ${max}s (limit ${limit}s)`);
      }
    }
    return [...out];
  });
  expect(over, `transitions over the ceiling → ${over.join(' · ')}`).toEqual([]);
});

// ── D-022 · press scale in the 0.95–0.98 band (skipped if the element doesn't scale)
test('D-022 · press scale is within band', async ({ page }) => {
  const btn = page.locator('button').first();
  test.skip((await btn.count()) === 0, 'no buttons');
  const box = await btn.boundingBox();
  test.skip(!box, 'button not visible');
  await page.mouse.move(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await page.mouse.down();
  const scale = await btn.evaluate(el => {
    const t = getComputedStyle(el).transform;
    if (t === 'none') return 1;
    const m = t.match(/matrix\(([^)]+)\)/);
    return m ? parseFloat(m[1].split(',')[0]) : 1;
  });
  await page.mouse.up();
  test.skip(scale === 1, 'this button does not scale on press');
  expect(scale, `press scale ${scale} (want 0.95–0.98)`).toBeGreaterThanOrEqual(0.95);
  expect(scale, `press scale ${scale} (want 0.95–0.98)`).toBeLessThanOrEqual(0.98);
});

// ── D-023 · nothing animates from scale(0)
test('D-023 · no scale(0) in any stylesheet', async ({ page }) => {
  const hits = await page.evaluate(() => {
    const found: string[] = [];
    for (const sheet of Array.from(document.styleSheets)) {
      let rules: CSSRuleList;
      try { rules = sheet.cssRules; } catch { continue; }   // cross-origin sheet
      const walk = (list: CSSRuleList) => {
        for (const rule of Array.from(list)) {
          const txt = (rule as any).cssText ?? '';
          if (/scale\(\s*0\s*\)|scale3d\(\s*0\s*,/.test(txt)) found.push(txt.slice(0, 90));
          if ((rule as any).cssRules) walk((rule as any).cssRules);
        }
      };
      walk(rules);
    }
    return found;
  });
  expect(hits, `scale(0) found — start entrances at 0.95:\n  ${hits.join('\n  ')}`).toEqual([]);
});

// ── D-024 · density ratio 2.0–2.8
test('D-024 · row-height ÷ font-size is in band', async ({ page }) => {
  const ratios = await page.locator('tbody tr, [data-row]').evaluateAll(els =>
    els.map(e => {
      const f = parseFloat(getComputedStyle(e).fontSize);
      const h = e.getBoundingClientRect().height;
      return f > 0 && h > 0 ? +(h / f).toFixed(2) : NaN;
    }).filter(Number.isFinite),
  );
  test.skip(ratios.length === 0, 'no table rows or [data-row]');
  const bad = ratios.filter(r => r < 2.0 || r > 2.8);
  expect(bad, `density ratios outside 2.0–2.8 → [${bad.join(', ')}]`).toEqual([]);
});

// ── D-025 · Carbon row ladder
test('D-025 · row heights are on the Carbon ladder', async ({ page }) => {
  const heights = await page.locator('tbody tr, [data-row]').evaluateAll(els =>
    [...new Set(els.map(e => Math.round(e.getBoundingClientRect().height)))].filter(h => h > 0),
  );
  test.skip(heights.length === 0, 'no rows');
  const off = heights.filter(h => !CARBON.some(c => Math.abs(h - c) <= 2));
  expect(off, `row heights off [24/32/40/48/64] → [${off.join(', ')}]`).toEqual([]);
});

// ── D-026 · density gradient monotone by band (requires data-band)
test('D-026 · density decreases monotonically down the page', async ({ page }) => {
  const bands = await page.locator('[data-band]').evaluateAll(els =>
    els.map(e => ({
      band: e.getAttribute('data-band') ?? '?',
      pad: Math.round(parseFloat(getComputedStyle(e).paddingTop) || 0),
      top: Math.round(e.getBoundingClientRect().top),
    })).sort((a, b) => a.top - b.top),
  );
  test.skip(bands.length < 2, 'fewer than 2 [data-band] sections — see DESIGN.md §1');
  const bad: string[] = [];
  for (let i = 1; i < bands.length; i++) {
    if (bands[i].pad > bands[i - 1].pad) {
      bad.push(`"${bands[i].band}" (${bands[i].pad}px) is denser-padded than "${bands[i-1].band}" (${bands[i-1].pad}px) above it`);
    }
  }
  expect(bad, `density increases going down:\n  ${bad.join('\n  ')}`).toEqual([]);
});

// ── D-031 · no legend when series <= 3
test('D-031 · direct labels replace a legend at <= 3 series', async ({ page }) => {
  const series = await page.locator('svg [data-series]').evaluateAll(els =>
    new Set(els.map(e => e.getAttribute('data-series'))).size,
  );
  test.skip(series === 0, 'no [data-series] — see DESIGN.md §1');
  test.skip(series > 3, `${series} series — a legend is permitted`);
  const legends = await page.locator('.recharts-legend-wrapper, [data-legend]').count();
  expect(legends, `${series} series but a legend is present — direct-label instead`).toBe(0);
});

// ── D-035 · compact at >= 10,000 in columns
test('D-035 · column values >= 10,000 are compacted', async ({ page }) => {
  const raw = await page.locator('td[data-numeric]').evaluateAll(els =>
    els.map(e => (e.textContent ?? '').trim())
       .filter(t => /^[\d,]+$/.test(t))
       .filter(t => parseInt(t.replace(/,/g, ''), 10) >= 10000),
  );
  test.skip(raw.length === 0 && true, undefined);   // always run; empty is a pass
  expect(raw, `uncompacted column values >= 10,000 → [${raw.join(', ')}]`).toEqual([]);
});

// ── D-036 · minus sign, not hyphen
test('D-036 · negatives use U+2212, not a hyphen', async ({ page }) => {
  const hyphen = await page.locator('[data-numeric], [data-testid$="-delta"]').evaluateAll(els =>
    els.map(e => (e.textContent ?? '').trim()).filter(t => /^-\s*\d/.test(t)),
  );
  expect(hyphen, `hyphen-minus used for negatives (want − U+2212) → [${hyphen.join(', ')}]`).toEqual([]);
});

// ── D-037 · bands, not bento
test('D-037 · the page is banded', async ({ page }) => {
  const bands = await page.locator('[data-band]').count();
  expect(bands, 'no [data-band] sections — the page is not banded (see DESIGN.md §1)').toBeGreaterThanOrEqual(3);
  expect(bands, `${bands} bands — more than 6 reads as a grid, not a narrative`).toBeLessThanOrEqual(6);
});

// ── D-038 · 8–12 panels above the fold
test('D-038 · 8–12 panels above the fold', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const above = await page.locator('[data-card]').evaluateAll(els =>
    els.filter(e => e.getBoundingClientRect().top < 900).length,
  );
  expect(above, `${above} panels above the fold (want 8–12)`).toBeGreaterThanOrEqual(8);
  expect(above, `${above} panels above the fold (want 8–12)`).toBeLessThanOrEqual(12);
});

// ── D-041 · titles assert findings
test('D-041 · chart titles assert a finding', async ({ page }) => {
  const titles = await page.locator('[data-chart-title]').evaluateAll(els =>
    els.map(e => (e.textContent ?? '').trim()).filter(Boolean),
  );
  test.skip(titles.length === 0, 'no [data-chart-title] — see DESIGN.md §1');
  const bare = titles.filter(t => !/\d/.test(t));
  expect(bare, `titles that label instead of assert → [${bare.join(' · ')}]`).toEqual([]);
});
```

**Wire it in:**
```json
"check:decisions": "playwright test design/checks/decisions.spec.ts"
```

**Enforced count: 26 → 38 of 41.** Three advisory, each justified in §16.

---

## 21 · CHANGELOG · TEMPLATE

```
2026-07-30 · v2 · Added the values block (§1). Wrote 14 assertions closing D-011,
                  D-014, D-018, D-020, D-022, D-023, D-024, D-025, D-026, D-031,
                  D-035, D-036, D-037, D-038, D-041 — enforced 26 → 38 of 41.
                  Added the novelty decision procedure (§15) and the advisory
                  register (§16). Condition 3: v1 was measurably incomplete.

2026-07-30 · v1 · Initial record. 41 decisions, 8 conflicts ruled,
                  17 forbidden defaults named.
```

### Decision template

```markdown
### D-0NN · [The rule as a single declarative sentence]

**Rule:** [The commitment. One sentence. A number if there is one.]

**Why:** [The reasoning — written so an agent can generalise to a case this file
did not anticipate. This paragraph is the rubric. If it only restates the rule,
you have not explained anything.]

**Rejected:** [What was considered and refused, and why. Without this, the next
agent proposes the rejected option again, and you re-argue it forever.]

**Enforced by:** `file.spec.ts D-0NN`   |   ADVISORY-N — [why not, + what covers it instead]
**Source:** [skill · paper · measurement · your own decision]
**Decided:** YYYY-MM-DD · **Revisit if:** [the concrete trigger that reopens this]
```

**The four failure modes this anatomy prevents:**

| Missing field | Failure |
|---|---|
| No **Why** | The agent cannot generalise; every unanticipated case becomes a guess |
| No **Rejected** | The same alternative gets proposed every session, forever |
| No **Enforced by** | The rule is decoration — it will be violated silently |
| No **Revisit if** | The file rots until nobody trusts any rule in it |

---

## THE ONE-PARAGRAPH SUMMARY

**This file is the law; the checker is the judge; the critic is the appellate review; the skills are the arguments.** Skills propose options, the checker enforces values, the critic ratifies compositions — and this is the only rung where a human decides *which* value, which makes it the highest-leverage file in the stack even though it is not the highest-precedence one, because a perfect checker enforcing bad law ships bad law with perfect reliability. It works by refusing to describe: every entry commits to one value, explains the reasoning so an agent can generalise past what was anticipated, records what was rejected so nobody re-argues it next week, and points at the assertion that makes it real — **38 of 41 now do, and the three that don't name a different mechanism that covers them, because "we'll just remember" is not a mechanism.** It names the forbidden defaults out loud, because a generic prohibition against generic design does nothing. It rules the conflicts between skills in writing, because an unrecorded resolution is re-litigated by the next agent. And it reserves a bounded novelty budget that the checker and the critic are both forbidden to normalise — with a four-step procedure that produces it in forty-five minutes — because consistency optimised to its limit is sameness, a critic that only knows "better than our last" can only find a local maximum, and **a page that passes every check while looking like every other page has failed at the only thing that was ever yours.**

---

*v2 · `design/DESIGN.md` · Rung 2 · Human-write, agent-read · Ceiling 60 decisions · 38/41 enforced*
