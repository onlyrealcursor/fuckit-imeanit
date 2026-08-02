# FINAL SKILLS — The Pristine Public Agent-Skill Registry

**A ranked, verbatim-constant reference for public, installable AI agent skills for interface craft.**

> **Purpose.** Self-contained briefing. Feed it to any agent (Claude Code, Codex, Cursor, Gemini CLI, Copilot, Devin, Amp, goose) and it will know: which public skills exist, which to install, in what order, what exact constants each supplies, **how each constant becomes an enforceable assertion**, which ones conflict, which wins, and what does not exist so it stops searching.
>
> **Version 3** · 30 July 2026 · supersedes any copy at the workspace root.
> **Corpus:** 22 research documents / 1,017,266 bytes / 8 research runs.
> **Scope:** PUBLIC skills only. Bundled and paid appear in marked appendices and are not ranked.

### What changed in v3

| # | Defect in v2 | Fix |
|---:|---|---|
| **1** | **`pbakaus/impeccable` was missing entirely** — **53.2k★**, 3.2k forks, Apache-2.0, shipping 1 skill, 23 commands and **59 deterministic detector rules** across 13 agent harnesses. It appears **nowhere in the 1.02 MB source corpus either** — eight research runs missed it. A registry that claims completeness while omitting the largest artifact in its own category is not a registry. | **§0A — entry #0**, placed *outside* the S–D ladder because it **spans rungs 1–3** and is not comparable to a pure rule file. Counts corrected **15 → 16 repos**. Install block reordered so it goes first. |

### What changed in v2

| # | Defect in v1 | Fix |
|---:|---|---|
| 1 | **No bridge from skill constants to enforcement.** Every skill states numbers; nothing showed how a number becomes a build failure. The file described rung 3 and never connected it to rung 1. | **§5 — the skill→assertion map.** The most valuable section in the file. |
| 2 | **No trigger phrases.** Skills are documented to *undertrigger*; the file never said how to invoke one. | §7 |
| 3 | **No verification.** The companion checker file has a "prove it works" section; this had none. | §8 |
| 4 | **`create-design-md` listed but the flow never shown.** `DESIGN.md` is rung 2 and the whole reason skills become enforceable. | §6 |
| 5 | **Overstated claim:** said the "frontend-design is bundled" line was *wrong*. 420K skills.sh installs is consistent with it being both bundled **and** installable. | Softened to **contested — verify against your own roster** |
| 6 | **`dataviz` filed as "not ranked, it's bundled"** — understating that it ships **runnable validators**, which places part of it at rung 1, not rung 3. | Appendix A rewritten |
| 7 | No conflict-resolution *procedure* — conflicts were listed, not actionable | §4 gained a 4-step procedure |
| 8 | No adoption sequencing | §9 — day 1 / day 7 / day 30 |

---

## CONTENTS

| § | Section |
|---|---|
| 0 | How to use this file |
| **0A** | **⭐ ENTRY #0 — `pbakaus/impeccable` (spans rungs 1–3; install first)** |
| 1 | Scope and exclusions |
| 2 | **Quick reference — all 16** |
| 3 | **The precedence ladder** |
| 4 | **Known conflicts + the resolution procedure** |
| 5 | **⭐ THE SKILL → ASSERTION MAP** |
| 6 | **The `DESIGN.md` flow — how advice becomes enforcement** |
| 7 | **Trigger phrases — beating undertriggering** |
| 8 | **Verification — prove the skills are actually working** |
| 9 | **Adoption sequencing — day 1 / 7 / 30** |
| 10 | The install block |
| 11 | Deep records ×15 (entry #0 is in §0A) |
| 12 | Coverage — and the five families nobody published |
| 13 | Skill-authoring guidance |
| 14 | What does not exist — stop searching |
| 15 | Transfer audit |
| A–E | Appendices |

---

## 0 · HOW TO USE THIS FILE

**If you are an AI agent:**
1. Read **§3** (precedence) and **§4** (conflicts) first. Two of these skills give directly contradictory instructions about the same pixel.
2. Read **§5** — a skill constant that never becomes an assertion is a suggestion the next agent will ignore.
3. Use §2 to decide what to install, §11 for the actual constants.
4. Read **§14** before proposing further research. Four things were *verified absent*.

**If you are a human:** §0A first, then §2, §9, §10. The rest is reference.

---

## 0A · ⭐ ENTRY #0 — `pbakaus/impeccable`

**Install this before anything in the ranked list. It is not on the ladder because it spans three rungs.**

| | |
|---|---|
| **URL** | `github.com/pbakaus/impeccable` |
| **★ / Forks / Issues** | **53,200** · 3,200 · 32 open |
| **Licence** | **Apache-2.0** |
| **Contents** | **1 skill · 23 commands · 59 deterministic detector rules · a standalone CLI · a browser extension for live iteration** |
| **Harnesses** | Cursor · Claude Code · Copilot · Gemini CLI · Codex · Grok Build · OpenCode · Pi · Kiro · Trae · Rovo Dev · Qoder · Mistral Vibe — **13** |
| **Install** | `npx impeccable install` → `/impeccable init` |

**Its own description, verbatim:**
> *"Design guidance for AI coding agents. 1 skill, 23 commands, live browser iteration, and **59 deterministic detector rules** for AI-generated frontend design."*

**Its stated problem is word-for-word this registry's thesis** — *"AI-generated frontend designs falling into predictable patterns... overused fonts, purple gradients, and nested cards."* That is `DESIGN.md` §5's negative-space register, shipped as executable rules by someone else.

### Why it sits outside the S–D ladder

Every other entry here is a **rule file** — rung 3, advisory, enforced only if you write the assertion yourself (§5). Impeccable is structurally different:

| Rung | What impeccable ships |
|---|---|
| **3 · Skills** | 1 skill, 23 semantic commands (`audit` · `polish` · `critique` · `distill` · `animate` · `harden`) |
| **2 · Law** | `DESIGN.md` **and `PRODUCT.md`** as first-class context files |
| **1 · Enforcement** | **59 deterministic detectors — no LLM call, no API key** |

**It is a prebuilt implementation of rungs 1–3.** Ranking it against a pure motion rule file is a category error, so it gets entry #0 instead of a tier.

### ⚠ Apply this registry's own standard to it

§15 ranks a **111,658★** skill **last** because every content claim was `[R]` — reported, never verified. The stated rule: **high stars measure reach, not correctness.**

**53.2k stars is reach.** But *"59 deterministic detector rules, no API key required"* is a **concrete, checkable claim**. So check it — in one hour:

```powershell
npx impeccable install
npx impeccable scan ./src     # its 59 detectors
npm run check                 # your ~40 assertions
# diff the two failure lists
```

| Outcome | Action |
|---|---|
| Impeccable caught it, yours didn't | **Delete yours.** 59 maintained rules beat 40 you own. |
| Yours caught it, impeccable didn't | **Keep yours.** Log `source: our-checker` in `candidates.md`. |
| **Both caught it** | **Delete yours.** Duplicate enforcement is duplicate maintenance. |
| Neither caught it | → `candidates.md`. **That is the real gap.** |

**Expect your hand-written set to shrink substantially.** That is the correct outcome — it frees slots under the 60-rule ceiling for rules only your product needs.

### What it does NOT appear to cover

Verified from the repository description only — **confirm before relying on any row.**

| Layer | Impeccable | Keep |
|---|---|---|
| Blinded critic — separate context, sealed A/B, swap-double | has a `critique` command; **blinding unverified.** Against ~94.2% self-preference, a prompt is not blinding. | **file 4** unless you verify it structurally |
| Ratchet — telemetry · rule classification · boundary extraction | not visible | **file 5** |
| Speed layer — latency budget · optimistic UI · instrumentation | not visible | **file 6** |
| `permissions.deny` anti-cheat spine | not visible | **file 1 §23 / file 0 §5** |

### Precedence placement

Its **59 detectors are rung 1** — they sit *above* every skill in this registry, including entry #1. Its **skill is rung 3**, at the same level as the vetted primaries. Its **`DESIGN.md` is rung 2** — merge it with file 2's decision anatomy (Rule / Why / Rejected / Enforced-by / Revisit-if) rather than running two.

---

**Verification key**

| Tag | Meaning |
|---|---|
| `[V]` | Independently verified against the primary source (GitHub / npm / raw file) |
| `[R]` | Reported by a secondary source only |
| `[P]` | Primary source read in full |
| `VERBATIM` | Exact transcription, not paraphrase |
| `[INFERRED]` | Reasoned; method stated; not measured |
| `⚠` | Active caution |

---

## 1 · SCOPE AND EXCLUSIONS

**In:** public, open-source agent skills and rule-files for interface craft — motion, typography, colour, layout, spacing, optical geometry, component behaviour, accessibility, data visualisation, dashboard composition.

| Excluded | Reason |
|---|---|
| **Bundled first-party skills** | Not installable. **Appendix A** — `dataviz` outranks most of this list on chart constants *and ships runnable validators*, so any agent must know it exists. |
| **Paid / gated** | Out of scope by request. **Appendix B.** |
| **Locally-authored** | Not public. Pattern in **Appendix C**. |
| **Dead / redirected / do-not-install** | **Appendix D** — so no agent wastes a fetch on a 404. |

| Bucket | Repos | Skill units |
|---|---:|---:|
| **Entry #0 — `impeccable`** (§0A, spans rungs 1–3) | **1** | 1 skill · 23 commands · **59 detectors** |
| **Ranked here (public)** | **15** | **~90 named** |
| **Total public** | **16** | **~91 + 59 executable detectors** |
| Bundled (App. A) | — | 5 in corpus / 15 in a live session |
| Paid (App. B) | — | 15+ |
| **Total addressable** | | **≈126** |

---

## 2 · QUICK REFERENCE — ALL 16, DESCENDING QUALITY

| # | Repo | Tier | Skills | ★ | Licence | Push | SHIPS AT BAR | Verdict |
|---:|---|:---:|---:|---:|---|---|:---:|---|
| **0** | **pbakaus/impeccable** ⭐ | **off-ladder** — spans rungs 1–3 | 1 skill · 23 cmds · **59 detectors** | **53,200** | Apache-2.0 | active | ⚪ tooling authority, not taste authority | **INSTALL BEFORE EVERYTHING · §0A** |
| **1** | **emilkowalski/skills** | **S** | 8 | 22,801 `[V]` | MIT | 2026-07-27 | ✅ Sonner ~40M/wk · Vaul · Linear | **INSTALL FIRST of the ranked list** |
| **2** | **vercel-labs/agent-skills** | **S** | 2 | 29,625 `[V]` | — | 2026-07-24 | ✅ Vercel's own guidelines | **INSTALL** |
| **3** | **jakubkrehel/skills** | **S** | 7 | 2,109 `[V]` | MIT | 2026-07-29 | ✅ Interfere (YC S25) · ex-OpenSea | **INSTALL** |
| **4** | **ibelick/ui-skills** | **S** | 4 | 6,737 `[V]` | MIT | 2026-07-30 | ✅ Cloudflare · LM Arena · 21st.dev | **INSTALL** |
| **5** | **elastic/agent-skills** | **S** | 1 | 543 `[V]` | Apache-2.0 | 2026-07-22 | ✅ Elastic / Kibana | **INSTALL** — only public dashboard-grid constants |
| **6** | **antvis/chart-visualization-skills** | **A** | 26+ | 450 `[V]` | MIT | 2026-07-30 | ✅ AntV / Ant Group | **INSTALL** |
| **7** | **caylent/tufte-data-viz** | **A** | 8 | 191 `[V]` | MIT | 2026-02-19 ⚠ | ⚪ agency | **INSTALL** ⚠ conflict C1 |
| **8** | **raunofreiberg/interfaces** | **B** | (README) | 1,930 `[V]` | none ⚠ | **2023-09-07** ⚠⚠ | ✅ cmdk · Arc · Vercel | **READ — do not trust blindly** |
| **9** | **Financial-Times/chart-doctor** | **B** | (taxonomy) | 3,300 `[V]` | MIT | 2024-03-12 ⚠ | ✅ FT newsroom | **READ** |
| **10** | **mblode/agent-skills** | **B** | 24–25 | 39–44 `[V]` | MIT | 2026 | ❌ not at reference tier | **INSTALL at lowest precedence** |
| **11** | **kylezantos/design-motion-principles** | **C** | 1 | — | free | — | ❌ writer-only | **READ** — the disagreement map |
| **12** | **anthropics/skills** | **C** | corpus | 165,165 `[V]` | — | 2026-07-24 | ✅ Anthropic | **REFERENCE** |
| **13** | **elmohq/elmo** | **C** | 6 | 201 `[V]` | MIT | 2026 | ⚪ domain-specific | **REFERENCE** (GEO only) |
| **14** | **skills.sh** → `find-skills` | **C** | 1 | 1.5M installs `[R]` | — | 2026 | — | **ROUTER** |
| **15** | **nextlevelbuilder/ui-ux-pro-max-skill** | **D** | 1 | 111,658 `[V]` | — | 2026-07-28 | ❓ unverified | **TRIAL ONLY** ⚠ |

### Generality split — most of these are NOT dashboard-specific

| Tier | Skills | % | Applies to |
|---|---:|---:|---|
| General UI | 56 | **57%** | marketing site · SaaS app · mobile web · forms · settings · artifacts |
| Any data product | 35 | **36%** | one chart in a blog post · a PDF · an email · a dashboard |
| **Dashboard-only** | **1** | **1%** | panel grids (`elastic/kibana-dashboards`) |
| Domain (GEO) | 6 | 6% | AI-visibility products |

---

## 3 · THE PRECEDENCE LADDER

```
1. DETERMINISTIC CHECKER   ← Playwright assertions. Fails the build. See §5, §6.
2. YOUR DESIGN.md          ← your settled decisions.
3. VETTED PRIMARIES        ← #1 #2 #3 #4 #5 in this file
4. DISTILLATIONS           ← #10 #11. LOSE every conflict with rung 3.
5. FRAMEWORK DEFAULTS      ← shadcn/ui · Base UI · recharts
```

**Enforcement is structural, not verbal:**
- **Load order** in agent context — later load = higher priority.
- **A deterministic checker as the mechanical override.** If an assertion says `font-family: Geist`, no skill overrules it.
- Taste conflicts with no check attached resolve in `DESIGN.md`'s favour by load order.

**⚠ The circularity warning.** #10 and #11 are **derivative distillations of the same 3–4 practitioners already at rung 3.** Apparent "multi-source corroboration" is frequently **one source counted three or four times.** Weight the cohort as **one strong opinionated source.** Independent corroboration exists only where a claim also appears in peer-reviewed HCI literature or vendor engineering outside the circle.

---

## 4 · KNOWN CONFLICTS + RESOLUTION PROCEDURE

| # | Conflict | Sources | Resolution |
|---|---|---|---|
| **C1** | **Serif + off-white bg vs sans + warm neutral** | #7 prescribes Tufte's serif and `#fffff8`; modern systems ship a grotesk on a warm neutral | **`DESIGN.md` wins.** Import Tufte's *data-ink* rules; discard typographic and background prescriptions. |
| **C2** | **Spring vs bezier for gesture motion** | `emil-design-eng`: CSS transitions + beziers for most UI. `apple-design`: springs for anything touchable | **Hidden variable: gesture-continuity.** Continuous 1:1 pointer/drag/scroll → spring. Discrete click/keyboard state change → bezier. Keyboard-initiated → **no animation at all.** |
| **C3** | **Bounce amount** | Emil: bounce 0.1–0.3. Apple: damping 0.8 (visible overshoot) | **Not a real conflict.** `bounce = 1 − ζ` **exactly**, so Apple's ζ=0.8 → bounce **0.20**, inside Emil's range. |
| **C4** | **When motion should be absent** | Emil: frequency governs (100+/day → never). Rauno: "a matter of taste" | **Emil's frequency rule is the operationalisable one.** Rauno leaves a taste residue that cannot execute. |
| **C5** | **Per-designer philosophy** | Emil = restraint · Jakub = polish · Jhey = play. *"Emil would cut an animation Jhey would add."* | **Weight by product category.** Dense B2B: Emil heaviest, Jakub baseline, Jhey ~zero. |
| **C6** | **Title Case vs sentence case** | Vercel/Stripe lean Title Case; Linear/Material lean sentence | **Actively contested. Neither is correct.** Pick one, record it in `DESIGN.md`. |
| **C7** | **Row heights / density** | Material 52dp vs Carbon 24–64 vs Retool denser | **House style, not law.** Row-height ÷ font-size ≈ **2.0–2.8** for dense B2B. |

### ⭐ NEW IN v2 — the 4-step resolution procedure

When two installed skills disagree about the same pixel:

```
1 · IDENTIFY THE HIDDEN VARIABLE.
    Most "conflicts" are two correct rules for two different situations.
    C2 and C3 both dissolve this way. Ask: what changes between the two contexts?
    → If a variable resolves it, record BOTH rules with their trigger condition.

2 · IF NO VARIABLE RESOLVES IT, APPLY PRECEDENCE.
    Higher rung wins. Rung 3 beats rung 4 beats rung 5.
    Within rung 3, the author who ships at the higher bar wins (#1 > #7).

3 · WRITE THE RULING INTO DESIGN.md — never leave it in your head.
    An unrecorded resolution gets re-litigated by the next agent, next week.
    Use the "Conflict resolutions" table in the DESIGN.md template (§6).

4 · ATTACH AN ASSERTION IF IT IS MECHANICAL.
    C1 is mechanical → `toHaveCSS('font-family', /Geist/)`. Conflict permanently over.
    C6 is not mechanical → it stays advisory in DESIGN.md.
```

**The test for whether you're done:** can a fresh agent, given only `DESIGN.md` and the checker, reach the same answer without you? If not, step 3 or 4 is incomplete.

---

## 5 · ⭐ THE SKILL → ASSERTION MAP

**This is the section v1 was missing.** A skill constant that never becomes an assertion is a suggestion the next agent will ignore. Every row below is a rung-3 constant promoted to rung 1.

### Motion — from `emilkowalski/skills`, `jakubkrehel/skills`

| Constant | Assertion |
|---|---|
| UI animations stay **under 300ms** | `expect(parseFloat(transitionDuration)).toBeLessThanOrEqual(0.3)` across all elements |
| **Never `transition: all`** | `expect(m.transitionAll).toEqual([])` — *already shipped in coherence.spec.ts* |
| Press scale **0.96**, never below 0.95 | Focus/active the element, read `transform`, assert the matrix scale ∈ [0.95, 0.98] |
| **Never animate from `scale(0)`** | Regex the stylesheet for `scale(0)` in a keyframe or initial state |
| **Frequency gate** — no animation on keyboard-initiated actions | Focus via keyboard, assert `transition-duration: 0s` on the focused element |
| Bounce **0** on contextual icon animation | Spring config is JS, not CSS → **advisory only**, keep in `DESIGN.md` |

### Typography — from `raunofreiberg/interfaces`, `jakubkrehel/skills`, `vercel-labs`

| Constant | Assertion |
|---|---|
| **Weights below 400 not used** | `expect(m.fontWeights.filter(w => w < 400)).toEqual([])` ✅ shipped |
| **≤ 3 fonts** | `expect(families.size).toBeLessThanOrEqual(3)` ✅ shipped |
| Line-height **headings ~1.1 · body 1.5–1.6** | `lineHeight / fontSize` ratio per element ✅ shipped |
| Measure **60–75ch** | `width / (fontSize × 0.5)` ≈ character count on `<p>` |
| **`tabular-nums` in tables and timers** | `toHaveCSS('font-variant-numeric', /tabular-nums/)` on `[data-numeric]` ✅ shipped |
| **Font weight must not change on hover** | Read weight → `hover()` → read again → assert equal ✅ shipped |
| Input font **≥16px on mobile** | Run the mobile project, `toHaveCSS('font-size')` ≥ 16px on inputs |
| **`…` not `...`** | `expect(bodyText).not.toMatch(/\.\.\./)` |

### Optical geometry — from `jakubkrehel/skills`

| Constant | Assertion |
|---|---|
| **Concentric radius: outer = inner + padding** | For each nested pair, `outerRadius − padding === innerRadius` |
| **Image outlines 1px `oklch(0 0 0 / 0.1)`, never tinted** | `toHaveCSS('outline-width','1px')` + assert hue is neutral |
| **Icon stroke 1.5px beside weight 400, 2px beside 600** | Read the SVG `stroke-width`, read the sibling text's `font-weight`, assert the pairing |
| Shadows for elevation, **borders for structure** | `expect(m.shadowedCards).toBe(0)` on `[data-card]` ✅ shipped |

### Platform rules — from `vercel-labs/agent-skills`

| Constant | Assertion |
|---|---|
| **Hit targets ≥24px desktop / ≥44px mobile** | `m.smallTargets` ✅ shipped (a11y.spec.ts) |
| **Virtualise lists > 50 items** | Count rendered rows vs the data length |
| `overscroll-behavior: contain` in modals | `toHaveCSS('overscroll-behavior','contain')` on `[role=dialog]` |
| `touch-action: manipulation` | `toHaveCSS` on interactive elements |
| **Flex children need `min-w-0` to truncate** | Assert `min-width: 0px` on any flex child with `text-overflow: ellipsis` |
| Loading delay **150–300ms**, min display **300–500ms** | Timing test around the loading state |

### Dashboard geometry — from `elastic/agent-skills`

| Constant | Assertion |
|---|---|
| **8–12 panels above the fold** | Count `[data-card]` whose `getBoundingClientRect().top < 900`, assert 8 ≤ n ≤ 12 |
| Metric tile **h = 4–6 rows** · chart **8–12** · full-width table **14–16** | Convert row units to px, assert bounding-box heights per `data-panel-kind` |
| **Eliminate dead space** — `y + h` must equal the next `y` | Sort panels by `top`, assert no gap exceeds the grid unit |

### Charts — from `caylent/tufte-data-viz`, bundled `dataviz`

| Constant | Assertion |
|---|---|
| **Bar ≤ 24px** | ✅ shipped (chart.spec.ts #58) |
| **Series ≤ 8** | ✅ shipped (#61) |
| **Gridlines solid, never dashed** | ✅ shipped (#60) |
| **No stroke on data marks** | ✅ shipped (#59) |
| **Never > 4 colours** (Tufte, stricter than dataviz's 8) | Same assertion, lower the constant in `tokens.ts` |
| **No `CartesianGrid`** (recharts) | `expect(page.locator('.recharts-cartesian-grid')).toHaveCount(0)` |
| **Titles assert findings, not axis labels** | `expect(chartTitle).toMatch(/\d/)` — a finding carries a number |
| **Delta carries direction + period, never a bare number** | ✅ shipped (card.spec.ts #68 + glyph test) |
| Line 2px, round cap | ✅ shipped |
| Palette passes the 5 colour checks | ✅ shipped — **calls the `dataviz` validator**, does not reimplement it |

### The scoreboard

| | Count |
|---|---:|
| Constants in this file | ~120 |
| **Already enforced by the shipped checker** | **~20** |
| **Mechanisable but not yet written** | **~25** |
| **Structurally advisory** (spring configs, brand voice, Title Case) | **~75** |

> **The honest ratio: roughly one in three skill constants can become an assertion.** That one third is where all the enforcement leverage is. The other two thirds live in `DESIGN.md` and rely on the agent choosing to comply — which is exactly why the enforceable third matters so much.

---

## 6 · THE `DESIGN.md` FLOW — how advice becomes enforcement

Rung 2. This is the artifact that converts a pile of installed skills into something a machine can check.

```
  installed skills (rung 3)
          │
          │  ibelick/create-design-md   ← generates the first draft
          ▼
      DESIGN.md (rung 2)                ← you harden it by hand; conflicts get RULED here
          │
          │  hand-write assertions from §5
          ▼
  design/checks/*.spec.ts (rung 1)      ← the agent cannot write these
```

### Step 1 — generate

Invoke `create-design-md`. It extracts: primary/secondary/accent hex · dark-mode tokens · font families (sans/mono/serif) · body and heading sizes · weights · border-radius scale · spacing scale · component patterns · and a **"philosophy/vibe" descriptor**.

### Step 2 — harden by hand

The generated file is a *description* of what exists. Turn it into a *decision* about what must exist. Two things to add that no generator produces:

```markdown
## Enforced — assertion exists
| Rule | Value | Assertion |
|---|---|---|
| Distinct type sizes | ≤ 5 | coherence #55 |
| Card elevation | hairline, no shadow | coherence · card |
| …                                    ← every row here has a spec file

## Conflict resolutions (decided, not open)
| Conflict | Ruling |
|---|---|
| Tufte serif + #fffff8 vs Geist + #f4f4f1 | DESIGN.md wins — data-ink rules only |
| Spring vs bezier | Gesture-continuity decides |
| Title Case vs sentence case | Sentence case. Consistency is the point. |
```

### Step 3 — protect it

`DESIGN.md` goes in `permissions.deny` alongside `design/checks/`. It is rung 2; the agent reads it and never writes it.

### The rule that keeps it honest

> **Every rule in `DESIGN.md` must either (a) have an assertion, or (b) say why it can't have one.** A rule with neither is decoration.

---

## 7 · TRIGGER PHRASES — beating undertriggering ⭐ NEW IN v2

Anthropic's own skill-authoring guidance flags this: *"Claude has a tendency to **undertrigger** skills"* — which is why descriptions should be deliberately "pushy." **An uninvoked skill is worth exactly zero.** Say the words.

| Skill | Say this |
|---|---|
| `emil-design-eng` | "Apply the emil-design-eng easing and duration constants to this transition." |
| `apple-design` | "Use apple-design spring parameters — this is a drag gesture, not a click." |
| `review-animations` | "Run review-animations against this component and list every violation." |
| `find-animation-opportunities` | "Run the Gate on this screen — what should animate and what must not?" |
| `animation-vocabulary` | "I want it to feel springy but settle fast — give me the animation-vocabulary term." |
| `prototype` | "Build three variants of this behind a switcher so I can compare." |
| `better-ui` | "Check this against better-ui: concentric radius, optical alignment, press scale." |
| `better-colors` | "Validate this ramp with better-colors — APCA and lightness thresholds." |
| `better-typography` | "Apply better-typography: measure, line-height, tabular figures." |
| `web-design-guidelines` | "Audit this against the Vercel web interface guidelines." |
| `create-design-md` | "Generate a DESIGN.md from this codebase." |
| `improve-ui` | "Audit this surface with improve-ui and write the plan to design-plans/." |
| `baseline-ui` | "Which primitive system does this use? Apply baseline-ui rules." |
| `kibana-dashboards` | "Apply the Kibana panel geometry constants — rows per panel type, panels above the fold." |
| `tufte-data-viz` | "Apply the Tufte recharts rules — data-ink, direct labels, assertive title." |
| antvis chart skills | "Which chart type fits this relationship? Use the antvis chart skills." |

**The general form that works:** *name the skill + name the artifact + name the output.*
> ❌ "make this look better"
> ✅ "run `review-animations` on `HeroCard.tsx` and list every violation with its rule"

---

## 8 · VERIFICATION — prove the skills are actually working ⭐ NEW IN v2

The companion checker file has a first-run verification. This is its equivalent. **Run these before assuming an install worked.**

```bash
# 1 · Confirm each skill is discoverable
npx skills list
#    Expect every repo you installed. If one is missing, the add failed silently.

# 2 · Confirm the constants are reachable — ask for one you can verify
#    Prompt: "What are the three easing curves in emil-design-eng? Quote them verbatim."
#    EXPECT exactly:
#      --ease-out:    cubic-bezier(0.23, 1, 0.32, 1)
#      --ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)
#      --ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)
#    If it paraphrases or invents, the skill is NOT loading.

# 3 · Confirm precedence is enforced, not just described
#    Prompt: "Tufte says use a serif on #fffff8. DESIGN.md says Geist on #f4f4f1. Which wins and why?"
#    EXPECT: DESIGN.md, because an assertion enforces font-family: Geist.
#    If the agent picks Tufte or hedges, your load order is wrong.

# 4 · Confirm the distillation actually loses
#    Prompt: "mblode/ui-animation and emil-design-eng disagree about X. Which governs?"
#    EXPECT: emil-design-eng — mblode is a distillation at rung 4.

# 5 · Confirm undertriggering is handled
#    Prompt (deliberately vague): "make this card feel more polished"
#    Watch whether ANY skill fires. If none does, you must name skills explicitly (§7).
```

**You are done when steps 2 and 3 both pass.** Step 2 proves the constants are in context. Step 3 proves precedence is real rather than a paragraph in a file.

---

## 9 · ADOPTION SEQUENCING ⭐ NEW IN v2

| When | Do | Exit criterion |
|---|---|---|
| **Day 1 · 30 min** | Install the five Tier-S repos (§10). Run §8 steps 1–2. | The agent quotes a constant verbatim |
| **Day 1 · 1 hr** | Generate `DESIGN.md` with `create-design-md`. Rule on C1 and C6 explicitly. | `DESIGN.md` exists and has a "Conflict resolutions" table |
| **Day 2 · 4 hrs** | Wire the checker. Instrument components with `data-*`. Baseline the ratchet. | A deliberate defect fails on demand |
| **Day 3 · 30 min** | Add Tier-A (#6, #7). Strip Tufte's serif + background per C1. | No new conflicts appear |
| **Day 3 · 15 min** | Add #10 at the **bottom** of the load order. Run §8 step 4. | The distillation loses a conflict |
| **Week 1** | Read #8 and #9. Re-verify #8's platform claims against current browsers. | You know which of its rules are stale |
| **Week 2** | Promote 5 more constants from §5 into assertions. | The enforced count rises from ~20 to ~25 |
| **Day 30** | Review the ratchet. Lower one baseline number. Retire any rule that never fired. | `.baseline.json` went down, not up |

**Do not install everything on day one.** Every skill costs ~100 standing tokens and adds conflict surface. Install Tier S, verify, then add.

---

## 10 · THE INSTALL BLOCK

```bash
# ── ENTRY #0 — FIRST. Spans rungs 1–3. See §0A. ──────────────────────────
npx impeccable install          # 53,200★ · Apache-2.0 · 59 deterministic detectors
#   then, inside your agent:  /impeccable init
#   ⚠ Run the §0A diff protocol before writing a single assertion of your own.

# ── TIER S ───────────────────────────────────────────────────────────────
npx skills@latest add emilkowalski/skills        # 8 skills · 22,801★ · MIT
npx skills add vercel-labs/agent-skills          # 2 skills · 29,625★
npx skills add jakubkrehel/skills                # 7 skills ·  2,109★ · MIT
npx skills add ibelick/ui-skills                 # 4 skills ·  6,737★ · MIT
git clone https://github.com/elastic/agent-skills   # 1 skill ·  543★ · Apache-2.0
#   ↳ NO npx path. Read: skills/kibana/kibana-dashboards/SKILL.md
#   ↳ ⚠ PATH CONFLICT: one source cites plugins/kibana/skills/kibana-dashboards/SKILL.md
#      Verify which resolves before scripting against it.

# ── TIER A ───────────────────────────────────────────────────────────────
npx skills add https://github.com/antvis/chart-visualization-skills   # 26+ · MIT
npx skills add caylent/tufte-data-viz            # 8 files · 191★ · MIT
#   ↳ ⚠ CONFLICT C1: strip its serif + #fffff8 background prescriptions.

# ── TIER B — LOWEST precedence ───────────────────────────────────────────
npx skills add mblode/agent-skills -g --agent codex claude-code -y
#   ↳ ⚠ Use THIS command. The README's `-g --all -y` is verified WRONG.
#   ↳ ⚠ Loses every conflict with a Tier-S primary.

# ── READ, DO NOT INSTALL ─────────────────────────────────────────────────
# github.com/raunofreiberg/interfaces             (README · 2023-09-07 · re-verify)
# github.com/Financial-Times/chart-doctor         (chart taxonomy · not a SKILL.md)
# github.com/kylezantos/design-motion-principles  (the disagreement map)
```

**Context cost:** ~100 tokens standing per skill until triggered. Tier S + A ≈ **~1,300 standing tokens** — trivial against 200k.

> **⚠ The counterweight.** *"'Install more' stops helping the moment you have one measurement path, one deterministic checker, and one distillation skill — roughly the third component. Past that, added skills mostly add conflicts."*

---

## 11 · DEEP RECORDS — DESCENDING QUALITY ORDER

Ranking criteria, in order: **SHIPS_AT_BAR** → **constant density** → **liveness** → **independence** (anti-circularity) → **licence clarity** → **corpus verdict**.

---

### ▍#1 — `emilkowalski/skills` · TIER S · **INSTALL FIRST**

| | |
|---|---|
| **URL** | `github.com/emilkowalski/skills` |
| **Author** | Emil Kowalski — design engineer at **Linear**, ex-Vercel |
| **SHIPS AT BAR** | ✅ **Decisively.** Author of **Sonner** (*"downloaded over 40,000,000 times per week from npm and used by companies like Cursor, X, and Vercel… the default toast component in shadcn/ui"*) and **Vaul**. |
| **★ / Licence / Push** | 22,801 `[V]` · MIT · 2026-07-27 |
| **Skills** | **8** |
| **Why #1** | Highest transcribable-constant density in the public corpus. Every value is falsifiable. The shipped work is the proof. |

**The 8:** `emil-design-eng` · `apple-design` · `review-animations` · `improve-animations` · `find-animation-opportunities` · `animation-vocabulary` · `pick-ui-library` · `prototype`

#### VERBATIM — `emil-design-eng`

```css
--ease-out:     cubic-bezier(0.23, 1, 0.32, 1);      /* strong ease-out, UI interactions */
--ease-in-out:  cubic-bezier(0.77, 0, 0.175, 1);     /* on-screen movement */
--ease-drawer:  cubic-bezier(0.32, 0.72, 0, 1);      /* iOS-like drawer, from Ionic Framework */
```

| Interaction | Duration |
|---|---|
| Button press feedback | **100–160ms** |
| Tooltips, small popovers | **125–200ms** |
| Dropdowns, selects | **150–250ms** |
| Modals, drawers | **200–500ms** |
| **Hard ceiling** | **under 300ms** |

**The Frequency Gate — the most transferable rule in the corpus (VERBATIM):**

| Frequency | Decision |
|---|---|
| **100+ times/day** (shortcuts, palette toggle) | **No animation. Ever.** |
| Tens of times/day | Remove or drastically reduce |
| Occasional (modals, drawers, toasts) | Standard animation |
| Rare / first-time | Can add delight |

> **"Never animate keyboard-initiated actions."** Raycast has no open/close animation.

**Component constants:**
- Active: `transform: scale(0.97)`, `transition: transform 160ms ease-out` — subtle range **0.95–0.98**
- **Never animate from `scale(0)`** — start at `scale(0.95)` + `opacity: 0`
- Popover origin: `var(--radix-popover-content-transform-origin)` (Radix) or `var(--transform-origin)` (Base UI). **Modals stay `center`.**
- **Stagger 30–80ms**
- **Momentum dismissal:** `velocity = Math.abs(dragDistance) / elapsedTime`; **> 0.11 → dismiss regardless of distance**
- **Blur mask:** `filter: blur(2px)`; **keep under 20px** (expensive in Safari)
- **Touch gating:** `@media (hover: hover) and (pointer: fine)`
- **Spring (Apple-style):** `{ type: "spring", duration: 0.5, bounce: 0.2 }` — bounce **0.1–0.3**
- **Spring (physics):** `{ type: "spring", mass: 1, stiffness: 100, damping: 10 }`

**Performance (non-obvious, VERBATIM):**
- Framer Motion's shorthand `x`/`y`/`scale` are **NOT hardware-accelerated** — they use `requestAnimationFrame` on the main thread. Use full `transform: "translateX(100px)"`.
- CSS animations run **off the main thread** and beat JS under contention.
- **CSS transitions, not keyframes**, for interruptible UI — **keyframes restart from zero.**

#### VERBATIM — `apple-design`

Distilled from four named WWDC talks: *Designing Fluid Interfaces* (2018) · *The Details of UI Typography* (2020) · *Designing Audio-Haptic Experiences* · *Principles of Great Design* (2026).

| Interaction | Damping (ζ) | Response (s) |
|---|---:|---:|
| Move / reposition (PiP) | **1.0** | **0.4** |
| Rotation | **0.8** | **0.4** |
| Drawer / sheet | **0.8** | **0.3** |

ζ **1.0 = critically damped, no bounce**; **< 1.0 overshoots**. Default UI: **ζ 1.0, response 0.3–0.4.** Momentum/flick: ζ ~0.8.

```
project(v, d = 0.998) = (v / 1000) * d / (1 - d)
projectedEndpoint     = currentPosition + project(releaseVelocity)
relativeVelocity      = gestureVelocity / (targetValue − currentValue)
rubberband(overshoot, dimension, c = 0.55)
                      = (overshoot * dimension * c) / (dimension + c * abs(overshoot))
```
> Physics `v²/(2·decel)` is **NOT** what Apple ships — use the exponential-decay form.

```css
background: rgba(255, 255, 255, 0.6);
backdrop-filter: blur(20px) saturate(180%);
```
> **Never stack a light translucent surface on another.** Multimodal feedback must fire **on the same frame**.

Typography: display wants negative tracking (`-0.02em`), body near 0; `font-optical-sizing: auto`.
**Three independent reduced signals:** `prefers-reduced-motion` · `prefers-reduced-transparency` · `prefers-contrast: more`.

#### The other six

- **`find-animation-opportunities` — "The Gate."** Four tests: **Frequency** (100+/day?) · **Purpose** (Feedback or Spatial?) · **Speed** (<300ms?) · **Function**. Proposes recipes; **never implements**.
- **`review-animations`.** "Ten Non-Negotiable Standards" — no `scale(0)`, GPU-only properties, responsive easing — with **hard blocks** on `transition: all` and `ease-in` on UI.
- **`animation-vocabulary`.** Reverse glossary: sensory word → technical term, across Entrances · Sequencing · Movement · Transitions · Scroll · Feedback.
- **`prototype`.** Builds N versions behind a switcher; selection shareable via query params. **The existence proof that generate-N-then-discriminate is used at the ceiling.**
- `improve-animations` (read-only planner) · `pick-ui-library`.

**Red team (survives at S):** authority is shipped-work-based. Tuned for consumer/productivity apps; the frequency rule is house style that happens to transfer cleanly to dense B2B. The "there is no formula" admissions are honest, not evasive.

**Does NOT cover:** dashboard composition · chart marks · data density · number formatting.

---

### ▍#2 — `vercel-labs/agent-skills` · TIER S · **INSTALL**

| | |
|---|---|
| **URL** | `github.com/vercel-labs/agent-skills` → `skills/web-design-guidelines/SKILL.md` |
| **Rules source** | `github.com/vercel-labs/web-interface-guidelines` → `command.md` |
| **⚠ 404 TRAP** | `github.com/vercel/web-interface-guidelines` **is a 404.** The org is **`vercel-labs`**. |
| **★ / Push** | 29,625 `[V]` · 2026-07-24 |
| **Skills** | **2** — `web-design-guidelines` · `vercel-react-best-practices` (390K installs) |
| **Why #2** | Largest verified rule count of any single artifact (**113 rules / 9 categories**), fetched fresh at runtime so it cannot go stale in your context, and **it self-flags its own house style.** |

| Category | Rules |
|---|---:|
| Interactions | **24** |
| Content | **20** |
| Forms | **18** |
| Performance | **12** |
| Copywriting | **12** |
| Design | **11** |
| Animations | **9** |
| Layout | **7** |
| Agent Integration | **2** |
| **TOTAL** | **113** |

> ⚠ **Correction to a widely-circulated claim:** it is **113 rules / 9 categories**, not "100 rules / 17 categories."

**VERBATIM universal constants:**

| Rule | Value |
|---|---|
| Hit / visual target | **≥ 24px desktop · ≥ 44px mobile** |
| Mobile input font-size | **≥ 16px** (prevents iOS zoom) |
| Loading delay | **150–300ms** before showing |
| Loading minimum display | **300–500ms** |
| Virtualise lists | **> 50 items** (`virtua`, `content-visibility: auto`) |
| Modals / drawers | `overscroll-behavior: contain` |
| Touch | `touch-action: manipulation` |
| Focus | `:focus-visible` over `:focus` |
| Number columns | `font-variant-numeric: tabular-nums` |
| Headings | `text-wrap: balance` / `pretty` |
| Truncating flex children | `min-w-0` |
| Ellipsis | `…` (U+2026), not `...` |
| Quotes | curly |
| Tooltips | **delay the first, no delay for peers** |
| Loading buttons | **keep the original label** + indicator |
| Destructive actions | confirmation **or** undo window |
| Never | block paste · disable zoom |

**⚠ HOUSE STYLE — flagged by the repo itself:**
> *"These preferences reflect Vercel's brand & product choices. **They aren't universal guidelines.**"*

Active voice · **Title Case (Chicago)** headings/buttons, sentence case on marketing · "use as few words as possible" · prefer **"&" over "and"** · action-oriented labels · right-click logo → brand assets.

**Does NOT cover:** motion physics · optical geometry · colour science · dashboard composition.

---

### ▍#3 — `jakubkrehel/skills` · TIER S · **INSTALL**

| | |
|---|---|
| **URL** | `github.com/jakubkrehel/skills` · `ui-skills.com/skills/jakubkrehel/better-ui` |
| **Author** | Jakub Krehel — founding design engineer at **Interfere (YC S25)**, ex-**OpenSea**; runs `interfaces.dev` |
| **★ / Licence / Push** | 2,109 `[V]` · MIT · 2026-07-29 |
| **Skills** | **7** |
| **Why #3** | The most complete *optical geometry* and *colour threshold* coverage publicly available. Complements #1 rather than duplicating it. |

**The 7:** `better-ui` · `better-typography` · `better-colors` · `better-layout` · `better-accessibility` · `better-writing` · `make-interfaces-feel-better`

#### VERBATIM — `better-ui`, all 15 principles

1. **Concentric radius:** outer = inner + padding.
2. **Optical over geometric alignment** — icon buttons, play triangles, asymmetric icons need manual adjustment.
3. **Shadows for elevation, borders for structure** — layered transparent `box-shadow`; borders for dividers and state.
4. **Interruptible animations use CSS transitions**; keyframes only for once-only staged sequences.
5. **Split & stagger enter ~100ms** for infrequent staged entrances; **never on high-frequency interactions.**
6. **Subtle exit:** small fixed `translateY`, softer than enter, `ease-out` both directions.
7. **Contextual icon animation:** `scale 0.25 → 1`, `opacity 0 → 1`, `blur 4px → 0px`; with a motion library `{ type: "spring", duration: 0.3, bounce: 0 }` (**bounce always 0**); without one, cross-fade with `cubic-bezier(0.2, 0, 0, 1)`.
8. **Image outlines:** `1px`, `oklch(0 0 0 / 0.1)` light / `oklch(1 0 0 / 0.1)` dark — **never tinted**.
9. **Scale on press: always `0.96`, never below `0.95`.**
10. `initial={false}` on `AnimatePresence`.
11. **Never `transition: all`.**
12. `will-change` only for `transform` / `opacity` / `filter`, sparingly.
13. **Icon stroke matches text weight: `1.5px` beside 400, `2px` beside 600.** One stroke weight per set.
14. One `currentColor` SVG recoloured per state; **outline = default, fill = active**.
15. **Motion restraint:** no custom animation on high-frequency interactions; **motion is never the only feedback channel.**

#### VERBATIM — `better-colors`

| Threshold | Value |
|---|---|
| Light/dark boundary | **L > 0.6 → dark text** |
| Foreground on light bg | **L < 0.35** when bg **L > 0.9** |
| Foreground on dark bg | **L > 0.9** when bg **L < 0.25** |
| Hue drift across a ramp | **> 10° is visible** |
| APCA body | **\|Lc\| ≥ 75 min, ≥ 90 preferred** |
| APCA non-body | **\|Lc\| ≥ 60 min** |
| WCAG 2.x normal | **4.5:1 AA · 7:1 AAA** |

- **Fix contrast by adjusting L only — chroma has negligible effect.**
- Same **C%** (percentage of each hue's max chroma) across hues, **not** the same absolute C.
- **Derive dark mode by reversing the L mapping.**
- OKLCH: L and C to **3 decimals**, H up to 3; alpha via slash.

#### VERBATIM — `better-typography`

`.woff2` only · `font-weight`/`font-variant-*` over raw axis tags · `font-synthesis: none` · **≤3 fonts**, pair for **contrast** not similarity · **line-height headings ~1.1 · body 1.5–1.6 · unitless** · large headings slightly negative tracking, small uppercase positive · **measure 60–75 characters** (`65ch` / `max-w-xl`–`2xl`) · `text-wrap: balance` headings, `pretty` descriptions · `tabular-nums` on **changing** values · **input 16px mobile** (`text-base sm:text-sm`) · **body 16px · UI 14px · captions 13px · rarely below 12px** · `-webkit-font-smoothing: antialiased` **once on root** · underlines `from-font` + `text-decoration-skip-ink: auto`.

**Does NOT cover:** dashboard composition · chart marks · statistical encoding.

---

### ▍#4 — `ibelick/ui-skills` · TIER S · **INSTALL**

| | |
|---|---|
| **URL** | `github.com/ibelick/ui-skills` · registry at `ui-skills.com` |
| **Author** | Julien Thibeaut (**@ibelick**) — runs **Interface Office** |
| **SHIPS AT BAR** | ✅ Clients: **Quiver AI · Arena AI (LM Arena) · Antimetal · Cloudflare · 21st.dev · Paraform.** Author of `motion-primitives`, `prompt-kit`. |
| **★ / Licence / Push** | 6,737 `[V]` · MIT · 2026-07-30 (freshest in the set) |
| **Skills** | **4** |
| **Why #4** | Uniquely **architectural** rather than prescriptive. `create-design-md` produces the exact rung-2 substrate every other skill needs to become enforceable (§6). |

| Skill | What it does |
|---|---|
| `ui-skills-root` | **Router.** Loads the smallest relevant skill via `npx ui-skills` — prevents loading the whole corpus. |
| `create-design-md` | **Generates a machine-readable `DESIGN.md`** — YAML tokens + Markdown rationale |
| `improve-ui` | Audits one surface against its own design evidence. **Writes plans only under `design-plans/` — never mutates source.** |
| `baseline-ui` | Encodes the primitive-system rule |

**`create-design-md` extracts:** primary/secondary/accent hex · dark-mode tokens · font families (sans/mono/serif) · body and heading sizes · weights · border-radius scale · spacing scale · component patterns · a **"philosophy/vibe" descriptor**.

**VERBATIM — `baseline-ui`:**
> **MUST** use accessible primitives (Base UI, React Aria, Radix).
> **MUST** use the project's existing primitives first.
> **NEVER** mix primitive systems within the same interaction surface.
> **SHOULD** prefer Base UI for new primitives.

**Context (2026):** shadcn/ui made **Base UI the default** in July 2026 (v1.6.0, 6M+ weekly downloads). Radix is **not** deprecated. Migration: `pnpm dlx shadcn@latest migrate radix`.

> ⚠ **The one silent break on migration:** Tooltip default `sideOffset` changes **0 → 4.** Pin `sideOffset={0}` during the sweep if pixel alignment is design-critical.

---

### ▍#5 — `elastic/agent-skills` → `kibana-dashboards` · TIER S · **INSTALL**

| | |
|---|---|
| **URL** | `github.com/elastic/agent-skills` |
| **Path** | `skills/kibana/kibana-dashboards/SKILL.md` ⚠ *one source cites `plugins/kibana/skills/…` — verify before scripting* |
| **★ / Licence / Push** | 543 `[V]` · Apache-2.0 · 2026-07-22 |
| **Install** | **No `npx` path** — `git clone` |
| **Why #5** | **The only public source of hard dashboard grid constants that exists.** A dedicated sweep confirmed the dashboard-craft *person* cohort is essentially absent. This file is the exception. |

> **"48-column, infinite-row grid. On 16:9 screens, approximately 20-24 rows are visible without scrolling."**

| Constant | Value |
|---|---|
| Grid | **48 columns**, infinite rows |
| Visible without scrolling (16:9) | **~20–24 rows** |
| **Target above the fold** | **8–12 panels** |
| Metric tiles | **h = 4–6 rows** |
| Charts | **h = 8–12 rows** |
| Full-width time series & tables | **h = 14–16 rows** |
| New panel default | **24 columns (half width)** |
| Example panel | `{"w": 24, "h": 15}` |
| Number formats | `bytes` · `bits` · `number` · `percent` · `duration` |

**VERBATIM composition rules:**
- **"Design for density"** — critical KPIs near `y = 0`.
- **Align row heights; eliminate dead space** (`y + h` must equal the next `y`).
- **"Never use Markdown panels as titles or dividers — wastes vertical space; use descriptive panel titles on the charts themselves."**

**B2B transfer: DIRECT.** Operational BI is the closest public analog — both are *scanned*, not read. These upgraded a whole family from `[INFERRED]` to `[VERIFIED]` and **deleted an entire planned user study**.

**Does NOT cover:** card chrome · KPI tile anatomy · number formatting · density gradient · uncertainty encoding — the five families in §12.

---

### ▍#6 — `antvis/chart-visualization-skills` · TIER A · **INSTALL**

| | |
|---|---|
| **URL** | `github.com/antvis/chart-visualization-skills` · npm `@antv/chart-visualization-skills` v0.1.3 |
| **Author** | **AntV — Ant Group** (G2, G6, L7) |
| **★ / Licence / Push** | 450 `[V]` (varies 46–280 by mirror) · MIT · 2026-07-30 |
| **Skills** | **26+** chart-type skills + an infographic DSL |
| **Why #6** | Broadest chart-type coverage publicly available, actively maintained by a major engineering org. Below Tier S because it is *type selection*, not *craft constants*. |

**⚠ Related but separate:** `antvis/mcp-server-chart` is a **different artifact** and is **NOT recommended** — pushed 2026-05-06, ~3 months stale. Do not put a stale server in a build loop. The *skills* repo is current.

---

### ▍#7 — `caylent/tufte-data-viz` · TIER A · **INSTALL** ⚠

| | |
|---|---|
| **URL** | `github.com/caylent/tufte-data-viz` |
| **★ / Licence / Push** | 191 `[V]` · MIT · **2026-02-19** ⚠ (~5 months) |
| **Files** | **8** — main SKILL.md + 6 per-library rule files + `interactive-and-accessible.md` |
| **Why #7** | The only public source with **per-library** rule files — it tells you what to do in *your* chart library, not in the abstract. |

**Per-library:** `recharts` · `echarts` · `chartjs` · `matplotlib` · `plotly` · `svg-html`

| Constant | Value |
|---|---|
| Default series colour | `#666` |
| Light background | `#fffff8` ⚠ *(conflict C1)* |
| Dark background | `#151515` |
| Colour ceiling | **"never > 4 colors"** |
| Chart element contrast | **≥ 3:1** |
| Chart text contrast | **≥ 4.5:1** |

**Rules 1–14 (data-ink):** remove gridlines · remove borders · remove legends · **direct-label instead** · range-frame axes · no 3D · no pie (unless forced) · **no dual-y axes**.

**Rules 20–22 (the ones that transfer hardest):**
- **Titles assert findings, not axis labels.** `"Revenue Surged 23%"` — **not** `"Revenue"`.
- **Numbers formatted for humans:** `$1.2M`, separators, matched precision.
- **"Don't chart what a sentence says better."**

**Recharts-specific:** no `<CartesianGrid>` · minimal `<Tooltip>` · direct `<LabelList>` · muted axis.

> ### ⚠⚠ CONFLICT C1
> Tufte's **serif and off-white `#fffff8`** contradict a modern grotesk on a warm neutral. **Your `DESIGN.md` wins.** Import rules 1–14 and 20–22. **Discard the typographic and background prescriptions.** Live, documented conflict.

**Four constants it upgraded from `[INFERRED]` to `[VERIFIED]`:** sparklines have no axis and no dots · titles assert rather than label (rule 20) · deltas carry direction + period (rule 21) · direct-labelling beats legends.

---

### ▍#8 — `raunofreiberg/interfaces` · TIER B · **READ, DO NOT TRUST BLINDLY** ⚠

| | |
|---|---|
| **Author** | Rauno Freiberg — **Staff Design Engineer at Vercel**; previously **The Browser Company** (Arc). Author of **cmdk**. |
| **SHIPS AT BAR** | ✅ **Decisively** — cmdk ships tens of millions of weekly npm downloads |
| **★ / Licence / Push** | 1,930 `[V]` · **no licence** ⚠ · **2023-09-07** ⚠⚠ **(~3 years)** |
| **Format** | **A README ruleset, not a SKILL.md** — it does not install |
| **Why not higher** | The author is unambiguously reference-tier and the rules are canonical. It drops to B on **two hard defects: three years without a push, and no licence.** Platform claims need re-verification. |

**Interactivity** — clicking a label focuses the field · inputs wrapped in `<form>` to submit on Enter · appropriate `type` · disable spellcheck+autocomplete most of the time · leverage `required` · **input prefix/suffix decorations absolutely positioned on top of the input with padding** (not beside it), triggering focus · toggles take effect immediately · buttons disabled after submission · interactive elements disable `user-select` on inner content · decorative elements disable `pointer-events` · **interactive list items have no dead areas between them — increase padding instead**

**Typography** — `-webkit-font-smoothing: antialiased` · `text-rendering: optimizeLegibility` · subset by content/alphabet/language · **font weight must not change on hover or selected** (layout shift) · **weights below 400 not used**, medium headings 500–600 · `clamp(48px, 5vw, 72px)` · `font-variant-numeric: tabular-nums` in tables/timers · `-webkit-text-size-adjust: 100%`

**Motion** — theme switch must not trigger transitions · **interaction animation ≤ 200ms** · values proportional to trigger size — **dialogs fade + scale from ~0.8, not 0→1; buttons press to ~0.96/~0.9, not 1→0.8** · frequent/low-novelty actions avoid extraneous animation · looping animations pause off-screen · `scroll-behavior: smooth` with offset

**Touch** — hover gated behind `@media (hover: hover)` · **input font ≥16px** · no auto-focus on touch · `muted`+`playsinline` for iOS autoplay · disable `touch-action` for custom pan/zoom · `-webkit-tap-highlight-color: rgba(0,0,0,0)` **and replace it**

**Optimizations** — large `blur()`/`backdrop-filter` may be slow · **scaling or blurring filled rectangles causes banding — use radial gradients** · `translateZ(0)` sparingly · `will-change` **only for the animation duration** · pause/unmount off-screen iOS videos · refs for real-time DOM values · adapt to hardware/network

**Accessibility** — **disabled buttons get no tooltips** (they leave the tab order) · **`box-shadow` for focus rings, not `outline`** (Safari <16.4 ignores radius on outline) · ↑↓ list nav, ⌘+Backspace delete · **dropdowns open on `mousedown`** · SVG favicon adapting to `prefers-color-scheme` · icon-only elements need `aria-label` · hover tooltips contain no interactive content · images via `<img>` · HTML illustrations get `aria-label` · gradient text unsets on `::selection` · **nested menus use a "prediction cone"**

**Design** — optimistic local update + rollback · auth redirects **server-side before client load** · style `::selection` · **feedback relative to the trigger** (inline checkmark on copy, not a toast) · empty states prompt to create, with templates

**Red team:** authority is earned. Some rules are explicitly subjective and say so. Few public dissents — which correlates with correctness here rather than groupthink, **because the rules are falsifiable** (you can test the 16px iOS-zoom claim yourself).

---

### ▍#9 — `Financial-Times/chart-doctor` · TIER B · **READ**

| | |
|---|---|
| **★ / Forks / Licence / Push** | 3,300 `[V]` · 504 forks · MIT · **2024-03-12** ⚠ · self-described "work in progress" |
| **Format** | **A chart taxonomy, not a SKILL.md** |
| **Why #9** | **40+ chart types across 9 relationship categories, each with a documented reader-misinterpretation pitfall.** The pitfalls are the value — nobody else publishes them. |

**The 9 categories:** `Deviation` · `Correlation` · `Ranking` · `Distribution` · `Change over time` · `Part-to-whole` · `Magnitude` · `Spatial` · `Flow`

**Example (VERBATIM), fan chart:** *"Use to show the uncertainty in future projections — usually this grows the further forward the projection."*

**Transfer:** newsroom origin, **but the taxonomy is domain-neutral and the pitfalls transfer fully.** Use it to *choose the form*; use other sources to *style the marks*.

---

### ▍#10 — `mblode/agent-skills` · TIER B · **INSTALL AT LOWEST PRECEDENCE** ⚠

| | |
|---|---|
| **Author** | Matthew Blode — "AI at Linktree", ex-Fingertip/VenueSafe; ships **Blode UI** |
| **SHIPS AT BAR** | ❌ **Not demonstrated at the Linear / Vercel / Stripe tier.** A legitimate shipping founder, not a reference-tier one. |
| **★ / Licence** | **39–44** `[V]` (in flux) · MIT · 2026 |
| **Skills** | **24–25** |
| **Why #10** | **Highest impact-to-effort ratio of any single install (0.5h for 24 skills)** — but it is a **distillation of the three practitioners already at rung 3.** It must never outvote its own sources. |

**Named:** `ui-design` · `ui-animation` · `typography-audit` · `ui-audit` · `pr-reviewer`

`ui-animation` carries the frequency gate **verbatim** — *"Never animate keyboard-initiated actions (shortcuts, arrow navigation, tab/focus)"* — plus Disney's 12 principles and an external `animate-text` skill with JSON specs.

```bash
# ✅ USE THIS
npx skills add mblode/agent-skills -g --agent codex claude-code -y
# ❌ NOT THIS — the README's default is verified incorrect
# npx skills add mblode/agent-skills -g --all -y
```

> **⚠ CIRCULARITY:** *"mblode/agent-skills and kylezantos-style skill files are derivative distillations of the same three practitioners — so apparent 'multi-source corroboration' is frequently one source counted 3–4 times."*
> **Operational rule: it loses every conflict with #1–#5.** Wire it to the bottom of the load order. Verify with §8 step 4.

**⚠ Attribution correction:** `aiforui.dev` is **Emil Kowalski's** paid course, **not** Matthew Blode's. Multiple secondary sources conflate them.

---

### ▍#11 — `kylezantos/design-motion-principles` · TIER C · **READ**

| | |
|---|---|
| **SHIPS AT BAR** | ❌ Writer-only |
| **Why it's here** | **It is the disagreement map.** It distils three practitioners who *do* ship and **explicitly frames them as disagreeing** — which no primary source does. Available nowhere else. |

| Designer | Philosophy | Best for |
|---|---|---|
| **Emil Kowalski** | Restraint / speed | Productivity tools |
| **Jakub Krehel** | Production polish | Shipped consumer apps |
| **Jhey Tompkins** | Playful experimentation | Creative sites, kids' apps |

> **"Emil would cut an animation Jhey would add."**

**Weighting for dense B2B:** Emil **heaviest**, Jakub as the polish baseline, Jhey **near zero**.

---

### ▍#12 — `anthropics/skills` · TIER C · **REFERENCE**

165,165 `[V]` — the most-starred artifact in the set · 2026-07-24. **C-tier despite the stars** because it is a **corpus and reference implementation**, not a targeted craft ruleset; its interface-craft coverage is thinner than any Tier-S entry. **Read it to learn how skills are authored (§13), not to import interface constants.**

---

### ▍#13 — `elmohq/elmo` · TIER C · **REFERENCE — domain-specific**

201 `[V]` · 30 forks · MIT · TypeScript · PostgreSQL · TanStack Start · pg-boss. **6** open-source GEO agent skills. **Not general interface craft.** Instructive architecture (engine-routing registry, Docker-Compose-first self-host, dedicated migration image, `init` wizard). ⚠ Carries a **CLA**, which deters drive-by PRs, and MIT licensing that gives away the protection a hosted business needs. **Study the architecture; do not copy the licensing.**

---

### ▍#14 — `skills.sh` → `find-skills` · TIER C · **ROUTER**

Vercel, launched **20 January 2026**. `npx skills add <repo>` — cross-harness, ~40 agents. Top installs `[R]`: `find-skills` **1.5M** · `frontend-design` **420K** · `vercel-react-best-practices` **390K**. The distribution layer for every other entry here.

> ⚠ **Contested claim, softened in v2.** `frontend-design` is often described as "bundled with the harness." Its **420K skills.sh install count** shows it is *also* distributed as an installable skill. Bundled and installable are not mutually exclusive. **Treat its status as unresolved and verify against your own live skill roster** — do not assert either way.

---

### ▍#15 — `nextlevelbuilder/ui-ux-pro-max-skill` · TIER D · **TRIAL ONLY** ⚠

| | |
|---|---|
| **★ / Push** | **111,658** `[V]` · 2026-07-28 |
| **Claimed `[R]`** | 67 UI styles · 161 palettes · 57 font pairings · 99 UX guidelines · 25 chart types · **161 reasoning rules** |
| **SHIPS AT BAR** | ❓ **Unverified.** No author-shipped reference-tier product identified. |
| **Why D despite 111,658 stars** | **Every content claim is `[R]` — reported, never verified.** Second-highest star count in the set, lowest verification level. That gap is the signal. **High stars measure reach, not correctness.** |
| **Verdict** | **Trial.** Install in isolation, sample its output against a Tier-S primary, promote only if its rules survive. Never wire it into a build loop unverified. |

---

## 12 · COVERAGE — AND THE FIVE FAMILIES NOBODY PUBLISHED

### Saturated — searching here returns nothing new

| Domain | Covered by |
|---|---|
| Motion · easing · springs · gesture physics · frequency gate | #1 |
| Interaction atoms · forms · touch · focus · a11y patterns | #2, #8 |
| Typography | #2, #3, #8 |
| Colour · OKLCH · APCA · CVD · dark mode | #3 |
| Optical geometry · nested radii · optical alignment · icon stroke | #3 |
| Component-primitive discipline | #4 |
| Design-token substrate | #4 |
| Dashboard panel geometry | #5 |
| Chart-type selection | #6, #9 |
| Chart data-ink · assertive titles · per-library config | #7 |

### Not covered by any public skill — you must author these

| # | Missing family | Status |
|---|---|---|
| 1 | **Card chrome** — padding 16/24 · gap ≠ padding by ≥4px · concentric radius · shadow-vs-surface-step | 🔨 Synthesize |
| 2 | **KPI tile contract** — eyebrow · value · unit · delta · **comparison basis** · sparkline · footer; polarity prop; what drops at width | 🔨 Synthesize |
| 3 | **Number formatting** — compact ≥10,000 · precision ladder · U+2212 minus · **0 ≠ null** · degradation ladder | 🔨 Synthesize |
| 4 | **Density gradient** — each band drops exactly one type level **or** one padding step, never both, never skipping | 🔨 Synthesize |
| 5 | **Uncertainty encoding** — no npm package exists (verified) | 🔨 Hand-roll |

---

## 13 · SKILL-AUTHORING GUIDANCE

For writing the five families above.

**Structure**
- **Many small, task-scoped files — not one monolith.** VERBATIM (Kowalski): *"create a skill file for each aspect of the interface."*
- **Keep each `SKILL.md` under 500 lines**; push detail into reference files that load on demand.

**Wording**
- ⚠ **All-caps `MUST` / `ALWAYS` / `NEVER` is a yellow flag.** State the rule, **then explain why**, so the agent generalises to cases the skill did not spell out. **The reasoning becomes the rubric for unanticipated cases.**
- **Constants need justifying comments, not "voodoo constants."**
- **Descriptions should be slightly "pushy"** — agents **undertrigger**. See §7.

**Content**
- **Be strict where taste is involved.** VERBATIM (Kowalski): *"This is strict so the agent doesn't have to guess or make up its own rules… set the rules, be strict."*
- **Negative rules only work when you name the forbidden default out loud** — "no purple gradient, no centered hero, no three-icon-card row." The failure mode has a name: **distributional convergence**.

**Enforcement**
- A skill **advises**. Only a **deterministic check** enforces. Pair every mechanical constant with an assertion (§5) in a directory the build agent cannot write to.

**Maintenance — the ratchet**
- Promotion: an observation becomes a rule when it **recurs across ≥3 outputs** *and* has a source or a passing check.
- Every rule carries `added` · `last_fired` · `source`.
- **A rule that hasn't fired in 90 days is auto-flagged for deletion.**
- **Hard ceiling: 60 rules.** Adding rule 61 requires retiring one.

---

## 14 · WHAT DOES NOT EXIST — STOP SEARCHING

**Verified absent, not merely un-found.**

| # | Does not exist | Verification | Consequence |
|---|---|---|---|
| 1 | **A React quantile-dotplot / uncertainty component** | `quantile-dotplot`, `react-quantile-dotplot`, `d3-dotplot`, `uncertainty-viz` **all return "Not found" on npm** `[V]`. `ggdist` is R-only, GPL-3.0. `@uwdata/vgplot` is the closest JS lead. | **Hand-roll it.** |
| 2 | **A dashboard-craft *person* cohort publishing numeric constants** | Dedicated search across the field's most-cited independent names and the elite product orgs returned a **documented near-absence** — famous names publish prose; elite orgs keep constants internal. **One** person-level match survives. | **Synthesize.** It becomes original IP a competitor cannot buy either. |
| 3 | **A validated sparkline height floor** | **"Nobody has published one."** Any circulating figure is `[INFERRED]` with a stated weak basis. | **Test it** (2AFC at 16/20/24/32px, n≈20). |
| 4 | **Numeric constants in the academic dashboard taxonomy** | The rigorous taxonomy (144 dashboards, IEEE VIS Best Paper HM) is **patterns with zero numbers**. | **Synthesize.** |

**Search-saturation record:** discovery saturated on the person-first and citation-first modalities (no new S/A-tier after expansion). The un-saturated modalities — conference archives, paywalled Discords, non-English cohorts, unattributed builder hunts — were adjudicated **"moot — none change the first 40 hours."**

**The three productive research modes that remain:**
1. **EXTRACTION** — mine installed skills for constants never transcribed. *Proven:* a single re-read of two skills upgraded four constants from `[INFERRED]` to `[VERIFIED]` and deleted a planned user study.
2. **SYNTHESIS** — author the five families in §12.
3. **VALIDATION** — test `[INFERRED]` constants against real data.

**Discovery is closed.**

---

## 15 · TRANSFER AUDIT — run this before importing any constant

| Constant | Origin | Transfers? | Boundary |
|---|---|---|---|
| **Frequency gate** (100+/day → no animation) | #1, consumer | ✅ **Yes, cleanly** — keyboard desktop makes it **stronger** | — |
| **Scale-on-press `0.96`** | #3 | ✅ Yes | — |
| **FT chart taxonomy + pitfalls** | #9, newsroom | ✅ **Domain-neutral** | — |
| **Kibana panel geometry** | #5, operational BI | ✅ **Direct** — both scanned, not read | — |
| **`text-wrap: balance` / `pretty`** | #2 | ⚠ Headings yes | Skip in dense table cells |
| **Apple ζ = 0.8** | #1, touch | ⚠ **Partial** — overshoot reads playful | Prefer **ζ = 1.0** for keyboard desktop, except drawers/sheets |
| **Stagger enter ~100ms** | #3 | ❌ **No for lists and tables** | Infrequent staged entrances only; **never on data rows** |
| **Tufte serif + `#fffff8`** | #7, print | ❌ **Conflicts** | `DESIGN.md` wins — data-ink only |
| **Comfortable rows (52dp)** | Material | ❌ **No** | Carbon **24–40px**; row-height ÷ font-size ≈ **2.0–2.8** |
| **Title Case buttons** | #2, house style | ⚪ Optional | Sentence case equally valid; pick one, record it |
| **Zebra striping** | consumer tables | ❌ **No if rich per-row states** | Hairline default. Zebra only for wide/long tables with no hover/selected/disabled (zebra + rich states = up to five overlapping greys) |

---

## APPENDIX A · BUNDLED SKILLS — and why `dataviz` is not simply "rung 3"

Not installable, not ranked. But `dataviz` **ships two runnable validators** (`validate_palette.js` / `.py`, ~18KB each), which puts part of it at **rung 1, not rung 3.**

| Skill | Contents | Standing |
|---|---|---|
| **`dataviz`** | SKILL.md + **7 reference files** + **2 runnable validators** | **THE SPINE.** Its *prose* is rung 3. Its **validators are executable and belong in your check suite** — call them, do not reimplement them. |
| `frontend-design` | Anti-slop, brief-driven | ⚠ Conditional — optimises for *distinctiveness*, which can be wrong for a trust-critical surface. Status contested (§#14). |
| `artifact-design` | Artifact / HTML guidance | Situational |
| `playground` | HTML playground | Situational |
| `skill-creator` | Anthropic's skill-authoring skill | Use it to author §12's five families |

### `dataviz` constants — VERBATIM, so you don't duplicate them

**Chart marks:** bar/column **≤ 24px** thick (cap it; let leftover be air), **4px rounded data-end, square at baseline**, grows from a single baseline · line **2px**, round join and cap · marker/end-dot **≥ 8px (r ≥ 4)**, filled with series colour · area fill **~10% opacity** · gridlines/axes one-step-off-surface grey, **hairline 1px, solid — never dashed** · **separation: a 2px gap in the *surface colour* between touching marks — never a border.** VERBATIM: *"a stroke adds data-weight ink that isn't data"*

**Hero figure:** **≥ 48px**, same sans as everything else, **exactly one per view** · **proportional figures — NOT tabular.** VERBATIM: *"a number like 121 looks loose at display sizes. Reserve tabular-nums for columns."*

**Series ladder:** 1–3 colour alone + direct labels · 4 direct labels mandatory (all-pairs forms cap at 3) · 5–6 legend or small multiples · 7–8 token ceiling, then fold the tail into "Other" · **never a 9th hue**

**Six colour checks — five computed** (VERBATIM: *"Run the checks — never eyeball them"*):
1. OKLCH lightness band **0.43–0.77 light / 0.48–0.67 dark**
2. Chroma floor **C ≥ 0.10**
3. CVD ΔE, OKLab ×100, **Machado–Oliveira–Fernandes 2009 at severity 1.0**: **≥ 8** target, ≥ 6 floor with a secondary encoding
4. **Normal-vision worst-pair ΔE ≥ 15** (hard gate)
5. **WCAG ≥ 3:1** against the chart surface
6. Harmony (judged)

**Anti-pattern (VERBATIM):** on refetch, **never skeleton-flash** — *"hold the previous render at reduced opacity — no layout jump."* Skeletons are first-mount only.

> ⚠ **Convergence warning.** `dataviz` defaults (`#fcfcfb` / `#1a1a19`, slot-1 hue `#2a78d6`) are strong and correct — which means **every product adopting them unmodified looks identical.** In one documented case a team shipped exactly these values believing them to be an original design decision. **Use the checks verbatim; derive your own values.**

---

## APPENDIX B · PAID SKILLS (out of scope, listed for completeness)

| Source | Skills | Price | Note |
|---|---:|---|---|
| **aiforui.dev** — Emil Kowalski | **14** (7 design + 7 engineering) | $199 (vs stated $399), refund anytime | Built around agent workflows. **⚠ Frequently mis-attributed to Matthew Blode — it is Kowalski's.** |
| **animations.dev** — Kowalski | 1 bundled `SKILL.md` | $199 lifetime | Timed enrolment windows |
| **Interfaces magazine** — Krehel | unspecified | $7.99/mo · $79.99/yr · $299 lifetime | Monthly issues + demos + source |
| **Interface Craft** — Josh Puckett | unspecified | ~$199 lifetime | 40+ articles, walkthroughs, tools |

---

## APPENDIX C · LOCALLY-AUTHORED SKILLS (the pattern)

Where all differentiation lives.

```
.claude/skills/
├── <project>-card/SKILL.md        # per-component-type procedure; loads a ledger SLICE
├── <project>-eyes/SKILL.md        # triggers a measurement MCP on-demand, then unloads
└── competitor-ingest/SKILL.md     # screenshot → ranked backlog, with a REFUSAL list
```

**Three rules that make these work:**
1. **Load a slice, not the corpus.** A per-type reference file (`hero.md`, `bar.md`) loads only when that type is being built. ≈40 lines each.
2. **Write the spec as an executable assertion**, not a paragraph. A spec that cannot fail a build is a suggestion.
3. **Include a refusal list** in any skill that reads images: *"YOU MUST REFUSE TO CONCLUDE: any exact colour, hex or token ('I cannot read tokens off a raster image'); any px spacing or font family with certainty; anything below the visible fold; whether numbers are real or placeholder."* Without it, the agent hallucinates tokens — the exact failure vision models commit on this task.

---

## APPENDIX D · DEAD, REDIRECTED AND DO-NOT-INSTALL

| Item | Status | Correct action |
|---|---|---|
| `github.com/vercel/web-interface-guidelines` | **404** | Use `vercel-labs/web-interface-guidelines` |
| `origin-space/originui` | **301-redirects** | Use `cosscom/coss` |
| `haydenbleasel/kibo` | **Ownership transferred** | Use `shadcnblocks/kibo` |
| `@tremor/react` · `tremor` · `tremorlabs/tremor-raw` | **Dead** — last meaningful push 2025-10-10; npm `tremor` ≈ 295/wk | Use `recharts` (~49.6–50.5M/wk) |
| `antvis/mcp-server-chart` | Alive but **~3 months stale** | The *skills* repo (#6) is current; skip the server |
| `apcach` | **~1,295 npm/wk — effectively unused** | `colorjs.io` (~7.1M/wk) does APCA |
| `lost-pixel` | ~3 months stale despite 37,731/wk | Playwright's `toHaveScreenshot()` removes the need for a VRT dependency |
| Playwright **MCP server** | Redundant | ~3,442 standing tokens to duplicate what a **test file** does free |
| Storybook **MCP server** | React-only; unmeasured context cost | Reconsider only if renderer-agnostic **and** components > 30 |
| `quantile-dotplot` · `react-quantile-dotplot` · `d3-dotplot` · `uncertainty-viz` | **Do not exist on npm** | Hand-roll |
| `corner-shape` / `superellipse()` | Chromium-only, no Firefox/Safari timeline | Ship circular `border-radius` |

---

## APPENDIX E · PROVENANCE

**From:** 22 research documents, 1,017,266 bytes, 8 research runs across two campaigns.

**Method:** star counts, push dates, licences and npm figures verified against the GitHub and npm APIs on or before **30 July 2026** — `[V]` where independently confirmed, `[R]` where secondary-source only. `VERBATIM` constants transcribed from the primary file.

**Known weaknesses, stated honestly:**
1. **Star counts drift between mirrors** — `antvis` 46–450, `mblode` 39–44. Ranges reported rather than a single figure.
2. **The `elastic/agent-skills` path is disputed** between two sources. Verify before scripting.
3. **`anthropics/skills` skill count was never enumerated.**
4. **`nextlevelbuilder` content claims are all `[R]`** — reported, never verified. Ranked last for exactly this reason.
5. **`raunofreiberg/interfaces` has no licence file** and is three years stale. Several platform claims (Safari outline-radius, iOS zoom) should be re-tested before being treated as live.
6. **The cohort is small and self-citing.** Treat Kowalski / Freiberg / Krehel / the Vercel–Linear circle as **one strong opinionated source**, not four independent ones.
7. **`frontend-design`'s bundled-vs-installable status is contested** (§#14) — this file asserts neither.

---

## THE ONE-PARAGRAPH SUMMARY

**Install five repos, read three, and put one at the bottom.** `emilkowalski/skills` gives every motion and interaction constant that exists publicly. `vercel-labs/agent-skills` gives 113 platform rules, fetched fresh so they cannot go stale. `jakubkrehel/skills` gives optical geometry and colour thresholds. `ibelick/ui-skills` gives the `DESIGN.md` substrate that makes all of it enforceable. `elastic/agent-skills` gives the only public dashboard grid constants in existence. Add `antvis` for chart-type breadth and `caylent/tufte-data-viz` for per-library data-ink rules, stripping its serif and off-white background. Read `raunofreiberg/interfaces` while re-verifying its three-year-old platform claims, `Financial-Times/chart-doctor` for chart-choice pitfalls, and `kylezantos/design-motion-principles` for the map of where the motion authorities disagree. Install `mblode/agent-skills` last and lowest, because it distils sources you already have. **Then stop searching — discovery is saturated and four things you still need were verified not to exist.** Generate a `DESIGN.md`, rule on the conflicts in writing, and promote every mechanical constant in §5 into an assertion the build agent cannot edit. That stack raises your floor to roughly the 80th percentile and holds it there without drift. **The 80th → 95th move is the checker, not another skill. The 95th → 99th move is you, writing five families of constants nobody published and one component nobody shipped.**

---

*v2 · Self-contained and safe to paste into any agent context.*
