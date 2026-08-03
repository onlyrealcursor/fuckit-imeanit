# THE SYSTEM

**One design system. One primary generator. Zero invented values. A human gate that is pairwise.**

Follow this top to bottom. Every step has a prompt you can paste and a DONE check that is either true or false. If a DONE check is false, do not advance.

---

# PART I — THE LAWS

Absolute. Not preferences.

## NEVER

| # | Never | Because |
|---|---|---|
| N1 | Put a competitor screenshot into a generative tool | Models reproduce the distribution you show them. Feed it Profound, it returns `#000` + Inter + 8px + green. |
| N2 | Write a hex, rgb, oklch or raw px value inside a component | Every value resolves to a token or CI fails. This is the ship gate. |
| N3 | Use more than one donor | Multiple references average to zero position. |
| N4 | Ask a model "is this good" or "score this 0–10" | Zero-shot VLMs are near chance on UI quality (UIClip, UIST '24). |
| N5 | Use a model as a **pairwise** judge | Pairwise LLM judgements flip 35% under distractors vs 9% pointwise (arXiv 2504.14716). |
| N6 | Splice regions from two generated pages | Regions carry spacing rhythm. Components are safe; regions are not. |
| N7 | Make a vendor's in-app schema your source of truth | `.lovable/`, Claude Design's project. Proprietary, and they ship monthly. |
| N8 | Trust v0 Design Mode to write source | Regressed May 2026 — it now sends a JSON diff + screenshot to the model. |
| N9 | Build the dashboard before the hardest screen | Easy-first produces systems that collapse on contact with complexity. |
| N10 | Let a test skip and call it a pass | A skipped assertion reads green. Assert instrumentation exists. |
| N11 | Ship an invented number, logo, quote or customer count | Not even as a placeholder. Change the layout instead. |
| N12 | Say "modern", "clean", "sleek", "premium" in a prompt | Adjectives are a fuzzy blob. Name a thing instead. |
| N13 | Run three generators on one page | Cost is 3×. The judge is the bottleneck, not the generator. |
| N14 | Touch Layer 2 again after freeze | Until 20 paying customers say something specific. |

## ALWAYS

| # | Always | Because |
|---|---|---|
| A1 | Put the prohibition list at the TOP of every design prompt | A short ban list outperforms three paragraphs of positive direction. |
| A2 | Name a specific reference, never an adjective | Models hold crisp representations of named things. |
| A3 | Re-reference the design system at the start of every major request | Forces the model to reload constraints mid-session. |
| A4 | Seed `index.css` + `tailwind.config.ts` before any Lovable UI | Its token discovery reads top-level files only. |
| A5 | Judge pointwise with a model, pairwise with a human | Thurstone: humans compare better than they rate. Models rate better than they compare. |
| A6 | Scan the running URL, not the source | URL scans surface ~5× more findings. |
| A7 | Select one whole page, then transplant components only | Components carry tokens. Regions carry rhythm. |
| A8 | Keep the root of truth in your own Git repo | Vendors change. Your repo doesn't. |

---

# PART II — THE FLOW

```mermaid
flowchart TD
    START([Start]) --> P0

    subgraph P0["PHASE 0 · DECIDE — human only, ~1 day"]
        S1["1 · Name the fear"] --> S2["2 · Name the default that dodges it"]
        S2 --> S3["3 · Pick ONE donor<br/>pass the transfer test"]
        S3 --> S4["4 · Write 5 mechanical sentences"]
        S4 --> S5["5 · Close the donor forever"]
    end

    P0 --> G0{"Could a competitor<br/>write your fear sentence?"}
    G0 -->|Yes| S1
    G0 -->|No| P1

    subgraph P1["PHASE 1 · COMPILE THE SYSTEM — 2 days"]
        S6["6 · tokens.css<br/>3-layer indirection"] --> S7["7 · registry:base<br/>extends: none"]
        S7 --> S8["8 · specs/ prose layer"]
        S8 --> S9["9 · token-audit.js in CI"]
        S9 --> S10["10 · 25 primitives"]
        S10 --> S11["11 · kitchen-sink page"]
    end

    P1 --> G1{"token-audit = 0<br/>AND kitchen sink<br/>survives 320px grayscale?"}
    G1 -->|No| S10
    G1 -->|Yes| P2

    subgraph P2["PHASE 2 · WIRE THE BACKENDS — 1 day"]
        S12["12 · v0 · Design Systems 2.0"]
        S13["13 · Lovable · seed + Knowledge"]
        S14["14 · Claude Design · /design-sync"]
        S15["15 · Claude Code · gates + briefs"]
    end

    P2 --> G2{"WIRING GATE<br/>Same trivial component from all four.<br/>Any shadcn zinc / Inter / 8px?"}
    G2 -->|Yes| S12
    G2 -->|No| P3

    subgraph P3["PHASE 3 · BUILD — the long middle"]
        S16["16 · HARDEST SCREEN FIRST<br/>the provenance view"] --> S17["17 · Then page by page"]
        S17 --> S18["18 · Route by page type"]
    end

    P3 --> P4

    subgraph P4["PHASE 4 · JUDGE — every page"]
        T1["T1 · Deterministic<br/>token-audit = 0, no h-scroll,<br/>CWV, contrast, thumbnail"]
        T1 --> T2["T2 · Model POINTWISE<br/>rubric, forked context"]
        T2 --> T3["T3 · Human PAIRWISE<br/>A or B more on-system?"]
    end

    P4 --> G3{"All three green?"}
    G3 -->|No| S17
    G3 -->|Yes| G4{"Lineup test:<br/>stranger groups you<br/>with competitors?"}
    G4 -->|Yes| S1
    G4 -->|No| FREEZE([FREEZE · ship · 20 customers])

    style P0 fill:#0b8c7420,stroke:#0b8c74
    style P1 fill:#0b8c7420,stroke:#0b8c74
    style P2 fill:#0b8c7420,stroke:#0b8c74
    style P3 fill:#0b8c7420,stroke:#0b8c74
    style P4 fill:#b0352820,stroke:#b03528
    style G0 fill:#b0352820,stroke:#b03528
    style G1 fill:#b0352820,stroke:#b03528
    style G2 fill:#b0352820,stroke:#b03528
    style G3 fill:#b0352820,stroke:#b03528
    style G4 fill:#b0352820,stroke:#b03528
```

**Tool roles — fixed:**

| Tool | Role | Never |
|---|---|---|
| **Claude Code** | Compiler + judge + repo owner | Compete in its own race |
| **v0** | Primary generator, dense product UI | Design Mode for source writing |
| **Lovable** | Marketing site, flows, Supabase | Anything you judge visually (non-Enterprise) |
| **Claude Design** | Divergent exploration, stakeholder decks | Production path until handoff test passes |

---

# PART III — THE STEPS

---

## PHASE 0 · DECIDE

> Nothing here is automatable. This is the ceiling of your product. Everything after protects this answer.

### STEP 1 — Name the fear

Open a blank page. Not a tool. Answer in one sentence:

> **What does my buyer fear that every competitor's product is arranged to avoid mentioning?**

Not what they want — wants are served by features everyone ships. Fears go unserved because addressing one means admitting it exists.

**DONE:** You have one sentence, and it could NOT appear on a competitor's site. If it could, it's a want. Go again.

---

### STEP 2 — Name the default that dodges it

There is always a comfortable default sitting exactly where the fear is. Name it precisely.

Example shape: *"The fear is that the number is unverifiable. The default that dodges it is a confident point estimate with no interval. My signature replaces that."*

**DONE:** One sentence naming the exact thing you will refuse to ship.

---

### STEP 3 — Pick ONE donor

One product, one field, structurally incompatible with yours.

**The transfer test — apply before committing:** name three mechanical properties of the donor that survive being applied to *a dense table of numbers*. If its magic lives in photography, video or motion, it will not transfer.

Measured candidates that pass:

| Donor | Measured mechanics |
|---|---|
| **Ramp** | ONE weight (400) across 1,337 elements · 11 sizes · 5 radii · colours in `lab()`/`oklab()` |
| **Mercury** | custom face, weights 360/400/420/480/530 · 12 sizes · 6 radii · blue-tinted neutrals, never `#000`/`#fff` |
| **Stripe** | one family (Söhne) · two weights (300/400) · 15 sizes · 8 radii |

**DONE:** One donor named. Three transferable mechanics written down.

---

### STEP 4 — Write five mechanical sentences

Open the donor. Write five sentences describing **why it feels the way it feels — mechanically**.

Not *"it feels calm."* That cannot be executed. Instead:

```
Numbers are the largest object on every screen.
Only two type sizes are visible at once.
Nothing is separated by lines — only by empty space.
The accent colour appears exactly once per screen.
Every chart is a single hairline with no fill.
```

**DONE:** Five sentences. Every one executable by someone who has never seen the donor.

---

### STEP 5 — Close the donor. Permanently.

Close the tab. Do not open it again. From here you work from the sentences, not the image.

**DONE:** Tab closed. Sentences saved to `DESIGN.md`.

---

## PHASE 1 · COMPILE THE SYSTEM

### STEP 6 — Generate tokens

**Tool:** Claude Code
**Prompt:** [P-01](#p-01--tokens)

**DONE:** `tokens.css` exists with three layers. ≤ 5 type sizes. ≤ 2 radii. One accent. Zero values not on a scale.

---

### STEP 7 — Generate the registry

**Tool:** Claude Code
**Prompt:** [P-02](#p-02--registrybase)

**DONE:** `npx shadcn build` emits `/r/*.json`. Open one — it has `"extends": "none"` and your `cssVars`. Hosted at a public URL.

---

### STEP 8 — Generate the specs layer

**Tool:** Claude Code
**Prompt:** [P-03](#p-03--specs-layer)

> Tokens solve fabrication and drift. **Only prose specs solve composition intent** — source reveals APIs, never *when to use a modal instead of an inline message*. This step is the one no manifest can replace.

**DONE:** `specs/foundations/`, `specs/components/`, `specs/patterns/` exist. `patterns/` names layout rules, section spacing, and component-selection logic.

---

### STEP 9 — Build the audit script

**Tool:** Claude Code
**Prompt:** [P-04](#p-04--token-audit)

**DONE:** `node scripts/token-audit.js` exits 1 on a planted `#2563EB` and exits 0 when it's replaced with a token. **Test it by planting a violation. An audit you haven't seen fail is not an audit.**

---

### STEP 10 — Build 25 primitives

**Tool:** v0 (once wired) or Claude Code
**Prompt:** [P-05](#p-05--primitive)

Button · Input · Select · Checkbox · Radio · Switch · Textarea · Label · Card · Badge · Chip · Avatar · Tooltip · Popover · Dialog · Sheet · Tabs · Table row · Table header · KPI tile · Chart shell · Empty state · Error state · Skeleton · Toast

**DONE:** All 25 exist with every state: default, hover, active, focus-visible, disabled, loading, empty, error.

---

### STEP 11 — Build and judge the kitchen sink

One page rendering every primitive in every state. **Judge this before any real page exists.**

**DONE (all four):**
- `token-audit = 0`
- Screenshot at 320px, grayscale — hierarchy still readable
- No horizontal scroll at 320 / 390 / 768 / 1440 / 1920
- A stranger can point at the single most important element

> Get the primitives right and every page is 80% right for free. Get them wrong and you will repeat one error twelve times and call it consistency. **Agencies build the kit then compose. Vibecoders compose then patch.**

---

## PHASE 2 · WIRE THE BACKENDS

### STEP 12 — v0

1. Design Systems page → import → add your registry repo **and one real consumer app** (docs call the consumer app "often the most valuable source")
2. Review the auto-generated **starter** before approving — a wrong starter poisons every future chat
3. Set as **team default**
4. For scripted runs use the SDK with `locked: true` on `tokens.css` and `registry.json` — **the web UI cannot lock files**

**DONE:** New chat auto-attaches the skill. An API edit to a locked file is refused.

---

### STEP 13 — Lovable

1. Seed `src/index.css` (HSL custom properties) and `tailwind.config.ts` **before any UI prompt** — token discovery reads top-level files only; component-local stylesheets are ignored
2. Create `src/index.ts` barrel — components are discovered from a barrel when one exists, else from `src/components/`
3. Fill Project Knowledge (10,000 char limit) with [P-06](#p-06--lovable-knowledge)
4. Enterprise only: create a design-system project, release it, attach it

**DONE:** Ask Lovable to list discovered tokens. Your palette appears. It does not invent one.

---

### STEP 14 — Claude Design

1. From Claude Code: `/design-sync`
2. Or import the registry repo in a new Claude Design project

**DONE:** Generated canvas uses your components **by name**.

**Then run the handoff test immediately** — [P-11](#p-11--handoff-test). If under 80% of components are real imports, Claude Design is exploration-only. Decide this now, not in month two.

---

### STEP 15 — Claude Code

Create these four files:

| File | Purpose |
|---|---|
| `CLAUDE.md` | The laws in Part I, verbatim |
| `.claude/skills/brief/SKILL.md` | Emits target-shaped briefs — [P-07](#p-07--brief-compiler) |
| `.claude/skills/judge/SKILL.md` | `context: fork` pointwise judge — [P-09](#p-09--model-judge) |
| `.claude/hooks/token-purity.sh` | `PostToolUse` blocking hook |

Route skills structurally, not verbally:

```yaml
---
name: marketing-craft
paths: ["app/(marketing)/**", "components/marketing/**"]
---
```

Turn off unused skills without uninstalling — `/skills` menu, `Space` to cycle, `Enter` to save.

**DONE:** Editing a component with a hardcoded hex is **blocked**, not warned.

---

### ⛔ THE WIRING GATE

Ask all four for the same trivial component: *"a card with a title, a value and a delta."*

**FAIL if any returns:** shadcn zinc · Inter by default · an 8px radius you never declared · any hex not in `tokens.css`

**Do not proceed on a fail.** Every page after this inherits the failure silently.

---

## PHASE 3 · BUILD

### STEP 16 — The hardest screen first

For a GEO product: the **provenance screen**. *This prompt, this model, this date, these sources retrieved, displaced here, this is what changed.*

**Not the dashboard.**

Three reasons: hard screens first produce systems that hold; nobody has solved it so there is nothing to copy, only a placeholder to fixate on; and it is simultaneously your structural innovation and the screenshot that goes in your buyer's board deck.

**Tool:** v0 with [P-08](#p-08--page-generation)
**This is the one page where running 2–3 candidates is correct** — you are still discovering where your rules collide with your content.

**DONE:** Passes all three judge tiers. The causal chain is legible without a tooltip.

---

### STEP 17 — Page by page

Route by type. Do not race every page.

| Page type | Run | Why |
|---|---|---|
| Novel / high-stakes | 2 candidates, judge, select one **whole** | Composition genuinely undecided |
| Variant of a solved page | 1 tool, derive from the solved page | A race buys variance, not quality |
| Plumbing — settings, billing, auth | 1 tool, copy conventions loudly | Originality here is expensive and nobody thanks you |

**Hand-code, do not generate:** virtualised tables over 1,000 rows · chart internals · focus-trap and roving-tabindex widgets · animation choreography.

---

### STEP 18 — After every page

```bash
node scripts/token-audit.js && npm run gate
```

**DONE:** Exit 0. If not, fix before the next page. Debt compounds silently.

---

## PHASE 4 · JUDGE

Run all three tiers in order. Nothing reaches T3 that failed T1.

### T1 — Deterministic. No taste, no model.

| Gate | Threshold |
|---|---|
| **Token audit** | **0 violations — this is the ship gate** |
| Distinct sizes / radii | **Delta alarm only** — "this PR added 3 sizes". Not an absolute count. |
| Type families | ≤ 2 |
| Weights | ≤ 3, at least one non-standard if variable |
| Horizontal scroll | none at 320 / 390 / 768 / 1440 / 1920 |
| LCP · CLS · INP | < 2.5s · < 0.1 · < 200ms |
| Contrast | ≥ 4.5:1 body · ≥ 3:1 large |
| Reduced motion | renders **complete**, never blank |
| Invented content | zero |
| Thumbnail | 320px grayscale 3s — the claim still reads |
| **Skip check** | **any skipped assertion = FAIL** |

> **Build the skip check first.** A page with no instrumentation passes every other gate by skipping them. A gate that passes when broken is worse than no gate.

---

### T2 — Model judge. POINTWISE, never pairwise.

**Tool:** Claude Code, `context: fork`
**Prompt:** [P-09](#p-09--model-judge)

Fork gives a genuinely isolated context with no access to your conversation — structural blinding, not a request to pretend.

**Pointwise, because:** pairwise LLM judgements flip 35% under distractors vs 9% for absolute scores.

---

### T3 — Human judge. PAIRWISE, never scoring.

**Prompt:** [P-10](#p-10--human-gate)

**Pairwise, because:** Thurstone's law of comparative judgment — humans are reliably consistent comparing, unreliable rating. Exactly inverted from models.

**You may not override the tally on a hunch.** Familiarity makes you overestimate your own distinctiveness.

---

### THE LINEUP TEST — once per quarter

Your screenshot between two competitors', all logos removed, shown to someone outside the category:

> **Which two look like the same company?**

If they group all three, you are mid-U — different enough to be unfamiliar, not different enough to be memorable, which is the worst available position in a homogeneous category. Return to Step 1.

---

## FREEZE

When the product is coherent: **stop touching Layer 2** until 20 paying customers tell you something specific.

Keep `candidates.md`. An observation becomes a rule when it recurs across ≥3 outputs AND has a source or a passing check. Ceiling 60 rules. A rule that hasn't fired in 90 days is deleted.

---

# PART IV — THE PROMPT LIBRARY

Copy-paste. Replace `⟨…⟩`.

---

## P-01 · Tokens

**Tool:** Claude Code

````text
<task>
Generate tokens.css using three-layer indirection.
</task>

<forbidden>
Do not emit any of these. They are what my competitors ship.
- Inter, Geist, Roboto, Open Sans, Space Grotesk, DM Sans
- Any Tailwind default: neutral-900, neutral-500, green-500, slate, zinc
- Purple-to-indigo or purple-to-blue gradients
- Pure #000 or pure #fff
- 8px as the default radius
- Neutral greys with zero chroma
</forbidden>

<direction>
These five sentences are the entire brief. Execute them literally.
1. ⟨sentence 1⟩
2. ⟨sentence 2⟩
3. ⟨sentence 3⟩
4. ⟨sentence 4⟩
5. ⟨sentence 5⟩

Typeface: ⟨name⟩. Variable. Must support tabular figures.
</direction>

<constraints>
- OKLCH only.
- Exactly 5 type sizes. No more.
- Exactly 2 radii.
- One accent hue. At most 2 functional colours (up/down).
- Grey ramp: 9 steps, ONE stated temperature (warm | cool | true neutral).
  Every grey on the ramp. No exceptions.
- Weights: at most 3, and at least one non-standard axis position
  (e.g. 510, not 500) if the face is variable.
- Three layers:
    --ds-*     upstream primitives
    --color-*  semantic aliases with fallback: var(--ds-x, <literal>)
    components reference ONLY --color-*
</constraints>

<output>
tokens.css, plus a one-line comment above each token stating what it MEANS.
If you cannot write the sentence, delete the token.
</output>
````

---

## P-02 · registry:base

**Tool:** Claude Code

````text
<task>
Build a shadcn registry from tokens.css. This is the single source of truth
that v0, Claude Design, the shadcn CLI and MCP clients all consume.
</task>

<requirements>
- registry-item.json of type "registry:base"
- "extends": "none"  ← REQUIRED. Without it we inherit shadcn defaults,
  which is the exact aesthetic we are escaping.
- cssVars.theme / .light / .dark carrying every token from tokens.css
- font block with the weight array, including the non-standard axis positions
- config: style, iconLibrary, tailwind.baseColor
- registry-item entries for all 25 primitives
</requirements>

<verify>
Run `npx shadcn build`. Then open /r/⟨name⟩.json and confirm:
  1. "extends": "none" is present
  2. every token in tokens.css appears in cssVars
  3. no hex literal appears anywhere outside cssVars
Report the three checks as pass/fail before finishing.
</verify>
````

---

## P-03 · Specs layer

**Tool:** Claude Code

````text
<task>
Write the prose spec layer. Tokens solve fabrication and drift. Only prose
solves COMPOSITION INTENT — source code reveals APIs but never reveals when
to use a modal instead of an inline message.
</task>

<structure>
specs/foundations/  colour, spacing, typography, radius, elevation, motion
specs/components/   one file per primitive, 8 sections each:
                    metadata · overview and when NOT to use · anatomy ·
                    tokens used · props · states · code example · cross-refs
specs/patterns/     THE IMPORTANT ONE. Layout rules, spacing between
                    sections, component-selection logic, density rules,
                    what breaks the grid and why.
</structure>

<rules>
- Every rule states WHY, so an agent can generalise to cases we did not
  anticipate. A rule that only restates itself teaches nothing.
- Every rule names what was REJECTED and why, so nobody re-argues it.
- No adjectives. "Calm" is not executable. "Separation is empty space,
  never a line" is.
</rules>
````

---

## P-04 · Token audit

**Tool:** Claude Code

````text
<task>
Write scripts/token-audit.js — the primary ship gate.
</task>

<must-detect>
- hex literals (#fff, #2563EB)
- rgb() / rgba() / hsl() literals outside tokens.css
- oklch() literals outside tokens.css
- raw px in padding, margin, gap, font-size, border-radius
- font-family declared anywhere but tokens.css
- any --color-* reference that does not exist in tokens.css
</must-detect>

<behaviour>
- Scan src/**/*.{ts,tsx,css}. Exclude tokens.css itself.
- For each violation print: file:line, the value, and the CORRECT token to
  use instead. A message that does not name the fix will be ignored.
- Exit 1 on any violation. Exit 0 on none.
</behaviour>

<then>
Plant `color: #2563EB` in one component. Run the script. Show me it exits 1.
Remove it. Show me it exits 0.
An audit I have not watched fail is not an audit.
</then>
````

---

## P-05 · Primitive

**Tool:** v0 (system attached) or Claude Code

````text
<component>⟨name⟩</component>

<forbidden>
- any hex, rgb or raw px
- any Tailwind colour utility (bg-white, text-black, bg-slate-100)
- transition: all
- entrance from scale(0)
- box-shadow on anything that does not genuinely float
</forbidden>

<required-states>
default · hover · active · focus-visible · disabled · loading · empty · error
Every one. States are not optional.
</required-states>

<constraints>
- Bind to semantic tokens only: bg-card, border-border, text-muted-foreground
- Nested radius is concentric: inner = outer − padding
- Hit target ≥ 24px desktop, ≥ 44px mobile
- Interaction motion ≤ 300ms. Keyboard-initiated: 0ms.
- Press scale 0.96
- tabular-nums on anything numeric
</constraints>

<verify>
List every CSS value you emitted that is not a token reference.
If the list is non-empty, fix it before showing me the component.
</verify>
````

---

## P-06 · Lovable Knowledge

**Tool:** Lovable → Project Knowledge (10,000 char limit)

````text
# DESIGN SYSTEM — NON-NEGOTIABLE

Tokens live in src/index.css and tailwind.config.ts. They are the ONLY
source of colour, spacing, radius and type. Never write a custom style in
a component. Never use bg-white, text-black, or any raw colour.

If a value you need does not exist as a token, STOP and tell me.
Do not invent one.

# FORBIDDEN — these are what our competitors ship
Inter · Geist · Tailwind neutral-900 / neutral-500 / green-500 ·
purple-to-indigo gradients · pure #000 or #fff · 8px default radius ·
three equal feature cards · bento grid as the default layout ·
gradient text · neon glow on dark · emoji as icons

# COMPOSITION
⟨paste specs/patterns/ here — layout rules, section spacing,
 component-selection logic⟩

# VOICE
Sentence case everywhere. No em-dashes. No "seamless", "elevate",
"unleash", "effortless".

# PROTECTED FILES — do not modify without asking
src/index.css · tailwind.config.ts · src/index.ts
````

---

## P-07 · Brief compiler

**Tool:** Claude Code → `.claude/skills/brief/SKILL.md`

````text
---
name: brief
description: Emit target-shaped briefs for one screen from one spec
argument-hint: [screen-name]
---

Read DESIGN.md, tokens.css, banned.md and specs/patterns/.

For the screen "$ARGUMENTS" emit TWO briefs — one for v0, one for Claude
Design. Each must contain, in this order:

1. FORBIDDEN LIST FIRST. Always first. A short prohibition list does more
   work than three paragraphs of positive direction.
2. The registry URL and the instruction to use only its components.
3. The five mechanical sentences, verbatim.
4. The screen's job in one sentence: who opens it, when, and what decision
   they make.
5. The exact data objects on screen.
6. Named references, never adjectives. Never "modern" or "clean".
7. The acceptance criteria it will be judged against.

Then print the two briefs in fenced blocks, ready to paste.
Do not summarise them. Do not add commentary.
````

---

## P-08 · Page generation

**Tool:** v0, design system attached

````text
<forbidden>
Do not produce any of these. They are what every competitor in my category ships.
- Inter, Geist, or any font not in the attached system
- Tailwind defaults: neutral-900, neutral-500, green-500, slate, zinc
- purple/indigo gradients · pure #000 or #fff · 8px radius
- three equal cards in a row · bento grid · gradient text
- a centred hero over three feature cards
- any value not verifiable in the attached design system
If you cannot build something from the system, say so. Do not invent.
</forbidden>

<system>
Use ONLY components and tokens from the attached design system.
Re-read it before you start. Name the components you are using before you
use them.
</system>

<screen>
⟨screen name⟩
</screen>

<job>
Opened by ⟨who⟩, ⟨when⟩, to decide ⟨what⟩.
</job>

<data>
⟨exact objects and fields on screen⟩
</data>

<direction>
⟨the five mechanical sentences, verbatim⟩

Density: ⟨spacious | dense⟩ — and it does not change within this screen.
Reference: composed like ⟨named thing⟩. Not "modern". Not "clean".
</direction>

<required>
- designed empty, loading and error states — not afterthoughts
- one clear focal point; if everything is emphasised nothing is
- hierarchy from size and space, not from colour
- survives grayscale at 320px
</required>

<verify-before-output>
List every CSS value you emitted that is not a token from the system.
If that list is non-empty, fix it and re-check before showing me anything.
</verify-before-output>
````

---

## P-09 · Model judge — POINTWISE

**Tool:** Claude Code → `.claude/skills/judge/SKILL.md`

````text
---
name: judge
description: Score one screenshot against the system. Pointwise only.
context: fork
agent: general-purpose
---

You are scoring ONE screenshot. You have no history and no knowledge of
which tool produced it. Do not speculate about its origin.

Score each dimension 0-3. Cite the specific element you are pointing at.
If you cannot cite an element, score 0 — an uncited score is a guess.

1. FOCAL POINT — is there exactly one clearest element? Name it.
2. TOKEN FIDELITY — any colour, spacing or radius that looks off-system?
   List each with its location.
3. HIERARCHY WITHOUT COLOUR — described in grayscale, does the importance
   order still hold?
4. STATE COMPLETENESS — are empty, loading and error states visible or
   accounted for?
5. DENSITY CONSISTENCY — does spacing rhythm hold across the whole screen,
   or does it change partway down?
6. REJECTED DEFAULT — is there visible evidence of a default being refused?
   A direct label where a legend would be. A range where a point estimate
   would be. Name it or score 0.

Output a table: dimension | score | cited element | fix.

Do NOT give an overall score. Do NOT compare to anything.
Absolute scoring only — pairwise judgement by a model flips under
distractors and cannot be trusted.
````

---

## P-10 · Human gate — PAIRWISE

**For a human. Two screenshots, logos stripped, order randomised.**

````text
Look at A and B. For each question pick one. You may not pick "both" or
"neither". Do not score them.

1. Which has one clearer most-important thing?
2. Which looks like one person designed the whole thing?
3. Which would you believe was built by a careful team?
4. Which survives being shrunk to a thumbnail?
5. Which looks less like every other tool you have seen this year?

Count the wins. Higher total ships.
No overriding the count on a hunch.
````

---

## P-11 · Handoff test

**Tool:** Claude Design → Claude Code. Run once, at Step 14.

````text
In Claude Design, build one screen that uses two named components from my
system: ⟨ComponentA⟩ and ⟨ComponentB⟩.

Hand off to Claude Code.

Then in Claude Code, diff the emitted code against my registry and answer:

1. Does it IMPORT the real components — `import { ⟨ComponentA⟩ } from
   "@/registry/..."` — or does it RE-DECLARE lookalike markup?
2. Count: components reused vs components reinvented.
3. Do the emitted colours reference my tokens or are they fresh literals?

DECISION RULE:
  ≥ 80% real imports  → Claude Design may be a production path
  < 80%               → Claude Design is exploration-only, permanently

State which. Do not soften it.
````

---

# PART V — THE DAILY LOOP

```
1. /brief ⟨screen⟩              → two briefs, ready to paste
2. paste into v0                → generate
3. node scripts/token-audit.js  → must exit 0
4. npm run gate                 → viewports, CWV, contrast, skip-check
5. /judge ⟨screenshot⟩          → pointwise, forked, cited
6. fix the top 3 findings       → not all of them; the top 3
7. repeat 3-6 until clean
8. once per page: human pairwise vs the last good page
9. commit
```

**If step 3 fails twice on the same value, the token is missing. Add it to `tokens.css` deliberately — do not work around it locally. Working around it is how drift starts.**

---

# PART VI — THE ONE-PAGE CONTRACT

Pin this.

> 1. The Git registry is the ONLY source of truth. No vendor schema is authoritative.
> 2. Every colour, spacing, radius and size in shipped code resolves to a token. CI enforces `token-audit = 0`.
> 3. Composition rules live in `specs/patterns/` and are re-read every session.
> 4. One primary generator. Not three.
> 5. No competitor screenshot enters a generative tool. Ever.
> 6. Model judges pointwise. Humans judge pairwise. Never the reverse.
> 7. Claude Design is exploration-only until the handoff test passes ≥ 80%.
> 8. A skipped test is a failed test.
> 9. Hardest screen first. Primitives before pages. System before primitives.
> 10. Zero invented content — no fake metric, logo, quote or customer count.

---

*Re-verify all vendor mechanics after 1 Nov 2026 — v0, Lovable and Claude Design all ship monthly, and v0's Design Mode has already regressed once.*
