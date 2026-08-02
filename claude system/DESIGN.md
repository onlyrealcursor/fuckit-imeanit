# DESIGN.md — landing page decision record

**Rung 2.** The law. `~/.claude/CLAUDE.md` holds routing; this holds *values*.

> Copy this to the project root when the project is scaffolded. Every entry commits to one
> value, states why, names what was rejected, and points at what enforces it.

**Status:** skeleton. Section A is **decided** — these hold regardless of brand.
Section B is **pending step 1** (direction) and gets filled the moment competitor DNA is
extracted and a genre is committed.

---

## A · DECIDED — brand-independent

These do not depend on who the client is. They are settled now so they are not re-argued
under deadline later.

| # | Rule | Value | Enforced by |
|---|---|---|---|
| **L-01** | Fold design height, mobile | **660px** at 390 wide — not 844 | `lp-critique-loop` gate 2 |
| **L-02** | Fold design height, desktop | **760px** at 1440 wide — not 900 | `lp-critique-loop` gate 2 |
| **L-03** | Hero height unit | `min-height: min(100svh, 760px)` — **never `100vh`** | `lp-fold-composition` §1 |
| **L-04** | Primary CTAs in the fold | **exactly 1** filled + ≤1 ghost | `lp-fold-composition` §4 |
| **L-05** | Headline length | **≤ 12 words**, states an outcome | `lp-fold-composition` §3 |
| **L-06** | Case | **sentence case** everywhere | CLAUDE.md R3 |
| **L-07** | Interaction motion ceiling | **≤ 300ms**; keyboard-initiated **0ms** | CLAUDE.md R1 · `emil-design-eng` |
| **L-08** | Narrative motion range | **600ms – 1.8s**, scroll-driven only | CLAUDE.md R1 |
| **L-09** | Press scale | **0.96** (band 0.95–0.98) | `better-ui` #9 |
| **L-10** | `transition: all` | **forbidden** | `impeccable` · `better-ui` #11 |
| **L-11** | Entrance transforms | from `scale(0.95)` + `opacity:0` — **never `scale(0)`** | `emil-design-eng` |
| **L-12** | Reduced motion | page renders **complete**, never blank | `lp-critique-loop` gate 6 |
| **L-13** | Body measure | **60–75ch** (`65ch` target) | `better-typography` |
| **L-14** | Quote measure | **40–55ch** — deliberately narrower than body | `social-proof-craft` §2 |
| **L-15** | Line-height | headings **1.1** · body **1.5–1.6** · quotes **1.4–1.5** · unitless | `better-typography` |
| **L-16** | Weight floor | **≥ 400** | `impeccable` · `better-typography` |
| **L-17** | Font families | **2** (display + text), hard ceiling 3 | `impeccable` `design-system-font` |
| **L-18** | Mobile input font-size | **≥ 16px** (prevents iOS zoom) | `web-design-guidelines` |
| **L-19** | Hit targets | **≥ 24px** desktop · **≥ 44px** mobile | `web-design-guidelines` |
| **L-20** | Logo wall base height | **24px** desktop / **20px** mobile, **optically normalized** | `social-proof-craft` §1 |
| **L-21** | Logos per wall | **6–8**, grayscale, opacity 0.55–0.70, no tiles | `social-proof-craft` §1 |
| **L-22** | Stats per strip | **3–4**, each with a named basis | `social-proof-craft` §3 |
| **L-23** | Minus sign | **U+2212** `−`, never a hyphen | `social-proof-craft` §3 |
| **L-24** | Ellipsis / quotes | `…` U+2026 · curly quotes | `web-design-guidelines` |
| **L-25** | Elevation | **hairline**, not shadow. Shadow only for genuinely floating layers. | `impeccable` `gpt-thin-border-wide-shadow` |
| **L-26** | Invented content | **zero.** No fake metric, quote, logo, or customer count. | CLAUDE.md R5 · `hallmark` gate 46 |
| **L-27** | Token discipline | after step 2, **no hardcoded hex or font-family** in any component | `hallmark` locked-tokens rule |
| **L-28** | Italic headings | **forbidden** — roman only | `hallmark` gate 38a |
| **L-29** | Re-drawn chrome | **forbidden** — no fake browser bars, phone frames, or IDE windows | `hallmark` gate 47 |
| **L-30** | Ship gate | all 8 gates in CLAUDE.md §5 green, measured | `lp-critique-loop` |

### Rejected, with reasons — do not re-propose

| Rejected | Why |
|---|---|
| `height: 100vh` on the hero | On iOS `100vh` excludes the dynamic toolbars, so the hero is taller than the screen and pushes the CTA off. `100svh` with a cap instead. |
| Title Case headings | Vercel's own guidelines flag it as their house style and specify sentence case on marketing. Consistency is the point. |
| Two filled CTAs | Two primary actions is zero primary actions — the reader defers, and a deferred decision is a lost one. |
| Three equal testimonial cards | Same hierarchy failure as three equal feature cards. Everything emphasised = nothing emphasised. |
| Equal-height logos | Equal height ≠ equal optical weight. A wordmark at 24px is ~8× the ink of a glyph at 24px. |
| Full-colour logo wall | Turns reassurance into a focal point and steals attention from the CTA. |
| Placeholder proof to "fill the layout" | A fabricated number the design makes persuasive is worse than an ugly honest section. Change the layout instead. |
| A third semantic auditor in one pass | Produces churn, not quality. One mechanical + one semantic + the ship gate. |
| Hand-writing checks impeccable owns | 57 maintained detectors beat N you maintain. Duplicate enforcement is duplicate maintenance. |

---

## B · PENDING — fills at step 1 (direction)

Cannot be decided until competitor DNA is extracted and a genre is committed.
**Leaving these blank is not neutral — silence defaults to the training-data centre:**
shadcn zinc, Inter, a purple→blue gradient, a centred hero over three cards. Fill them.

### Brand

| Slot | Value | Note |
|---|---|---|
| Genre | `______` | editorial · modern-minimal · atmospheric · playful |
| Macrostructure | `______` | one of hallmark's 21 — **not** feature-stack by default |
| Hero archetype | `______` | one of hallmark's 9 |
| Anchor hue (OKLCH) | `______` | **one** accent. Derived, not copied. |
| Canvas / surface / ink | `______` | warm non-zero-chroma neutrals; never `#fff`/`#000` |
| Display face | `______` | not Inter, not by reflex |
| Text face | `______` | |
| Type scale | `______` | ≤ 5 distinct sizes |
| Spacing grid | `______` | 4/8 base |
| Radius scale | `______` | ≤ 2 distinct radii |

### The novelty budget — max 2

The checker enforces consistency; the critic only knows "better than our last." Both
optimise toward a local maximum. Without an explicit protected list, the apparatus grinds
every deliberate exception into compliance and you ship a page that passes every check and
looks like every other page.

| Element | What is deliberately non-standard | Why it earns the exemption |
|---|---|---|
| `______` | `______` | `______` |
| `______` | `______` | `______` |

**The test for each:** could a competitor adopt it by changing a CSS value? If yes it is
variation, not novelty — discard it. Does it survive grayscale at 320px? If no it was
decoration — discard it.

### The fear

> What does the buyer fear that every competitor's page ignores?

`______`

Not what they want — wants are served by features every competitor ships. Fears are unserved
because addressing one requires admitting it exists. **If the sentence could belong to a
competitor, it is a want. Go again.**

---

## Changelog

```
(pending) · Section B filled from competitor DNA + committed direction
2026-08-01 · Section A decided. 30 brand-independent rules, 9 rejections recorded.
```
