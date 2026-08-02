# The Anti-Slop Agent Skill Stack for B2B SaaS Design Engineering

## TL;DR
- The single best *new* discovery for your exact use case is **Dammyjay93/interface-design** (~5.2k stars, MIT; renamed from `claude-design-skill`, old URLs redirect) — the only high-craft skill explicitly scoped to "dashboards, admin panels, SaaS apps, tools, settings pages, data interfaces" and explicitly "Not for marketing pages, landing pages, campaigns, or brand-only work." It encodes falsifiable rules (14px/1.25 type scale, three-layer light-mode shadow stacks, 60/30/10 color, concentric radius, 30–80ms stagger) and ships `/design-review` + `/design-deslop` command passes.
- What separates agency-grade skills from slop generators is **specificity + negative constraints + verification loops**: skills that ban named tells (Inter, purple/indigo gradients, `scale(0)` entries, `transition: all`, em-dashes, 3-equal-feature-card layouts), bind to *semantic* tokens, and iterate against real browser screenshots (Chrome DevTools MCP / Playwright) produce non-slop output; skills that say "use good spacing" do not.
- For a React/Next/Tailwind v4/shadcn B2B app, install a **routed stack** of ~7 skills: `interface-design` (core craft) + `emilkowalski/emil-design-eng` (motion) + `jakubkrehel/better-*` (layout/typography/color/a11y) + `mattbx/shadcn-skills` + `ibelick/create-design-md` (persist a DESIGN.md) + `vercel-labs/web-design-guidelines` (audit), paired with **Chrome DevTools MCP + shadcn MCP** and a CLAUDE.md that routes by task. Skip landing-page skills (taste-skill, Anthropic frontend-design) for product surfaces — they are explicitly out of scope for dense UI.

---

## Executive Summary: what actually separates agency-grade skills from slop

After reading the actual SKILL.md bodies (not just READMEs), five mechanics reliably distinguish skills that produce Linear/Stripe/Vercel-tier output from ones that produce "AI slop":

1. **Falsifiable specificity, not platitudes.** The good skills contain numbers you can check: `interface-design` specifies a 14px base at 1.25 ratio (`caption 11 · body 14 · h4 16 · h3 18 · h2 22 · h1 28 · display 44+`), a light-mode shadow as literal `0 0 0 1px rgba(0,0,0,.06), 0 1px 2px -1px rgba(0,0,0,.06), 0 2px 4px rgba(0,0,0,.04)`, and `scale(0.97)` on `:active` "never below 0.95." `jakubkrehel/better-ui` mandates image outlines as `oklch(0 0 0 / 0.1)` light / `oklch(1 0 0 / 0.1)` dark, "never a near-black like slate, zinc, or any tinted neutral." Slop skills say "add subtle shadows."

2. **Negative constraints / anti-tell bans.** The highest-signal content is what a skill *forbids*. `leonxlnx/taste-skill` §9 is the most complete catalogue: no neon/outer glows, no pure `#000000`, no 3-column equal feature cards, no "John Doe" placeholder names, no fake-perfect numbers (`99.99%`, `50%`), no section-number eyebrows (`00 / INDEX`), a total em-dash ban ("Em-dash is COMPLETELY banned… the #1 visual Tell in production tests"), and a "Jane Doe effect" ban on filler verbs ("Elevate," "Seamless," "Unleash"). This is transferable to any surface even though taste-skill itself is landing-page-only.

3. **Semantic-token binding.** Agency output survives theme/dark-mode changes because it never hardcodes colors. `interface-design`: bind to `bg-card border-border text-muted-foreground`, "not `bg-white border-gray-200 text-gray-500`." `mattbx/shadcn-skills` review flags any raw Tailwind color scale value and demands `text-muted-foreground`, `bg-card`. This is the difference between a page that dark-modes cleanly and one that silently drifts.

4. **Verification loops (the biggest non-slop lever in Claude Code).** Skills that tell the agent to render, screenshot, inspect computed styles, and iterate until pixel-correct beat skills that reason blind. `impeccable` iterates "with tools available to you (browser screenshots) until you think this meets the bar"; Chrome DevTools MCP gives Claude real Core Web Vitals, computed styles, and screenshots. This closes the loop that otherwise leaves flexbox bugs and 5000px-wide containers invisible to the model.

5. **Taste encoding + direction-forcing.** The best skills force a *committed* direction before code. `interface-design`'s bar: "If another AI, given a similar prompt, would produce substantially the same output, you have failed." `impeccable` v4 literally rolls dice to force out-of-distribution direction ("Direction by dice, not by taste… 188 reviewed worlds, dealt as challengers"). This defeats "distributive convergence" — the model reverting to the statistical center.

A corollary: **progressive disclosure quality matters for cost.** Well-built skills keep SKILL.md lean and push detail into reference files loaded on demand (`interface-design` ≈ 320 lines + `references/`; `jakubkrehel` splits typography.md/surfaces.md/animations.md; `szilu/ux-designer-skill` is 297 lines + 24 reference files ≈ 10,700 lines loaded only when relevant). Monolithic mega-skills (`ui-ux-pro-max` with 50+ styles/97 palettes, `LibreUIUX` with 67 agents) bloat context and rarely fire the right rule for a dense settings page.

---

## TIER LIST — NEW discoveries (beyond your known 15)

### S-Tier — install these for B2B SaaS

**1. Dammyjay93/interface-design** — *the top new find*
- Repo: `https://github.com/Dammyjay93/interface-design` · ~5.2k stars, ~340–352 forks, MIT · author "Dammyjay93" (also publishes at interface-design.dev). Repo was renamed from `claude-design-skill` (old URLs redirect).
- Install: `npx skills add https://github.com/Dammyjay93/interface-design --skill interface-design` (→ `~/.claude/skills/interface-design`), or `/plugin marketplace add Dammyjay93/interface-design` then `/plugin menu`.
- Covers: dashboards, admin panels, settings, data interfaces; type scale, surface elevation (dark base → +7% → +9% → +12%), borders (`rgba(255,255,255,0.06–0.12)`), 60/30/10 color, motion (<300ms, button 100–160ms, dropdowns 150–250ms), states ("States are not optional": default/hover/active/focus/disabled/loading/empty/error), a11y ("native → primitive → hand-roll" with Radix/React Aria/Ark/cmdk; 44×44px hit areas, 40 min), tabular-nums for tables. Persists a `.interface-design/system.md` memory. Ships `/interface-design:design-review` (craft/hierarchy review with approval bar) and `/interface-design:design-deslop` (surgical slop cleanup: off-grid 17px/23px → snap to grid; unmotivated asymmetric padding → symmetrical; hand-rolled → reuse primitives).
- Exceptional: it is the *only* elite skill scoped away from marketing and toward your exact surfaces, with a memory file for cross-session consistency and paired review/deslop commands.
- Weakness: overlaps motion guidance with emil-design-eng (both cite the same easing curves — they agree, so no conflict, but redundant load). Slower first pass due to mandatory domain exploration.

**2. emilkowalski/skills → emil-design-eng + apple-design + review-animations + improve-animations**
- Repo: `https://github.com/emilkowalski/skills` · ~23.1k stars, ~1.3k forks. Author **Emil Kowalski is a design engineer at Linear** and creator of **Sonner** (13M+ weekly npm downloads) and **Vaul**. You know `emilkowalski/skills` as a baseline, but the *individual* `emil-design-eng`, `apple-design`, `find-animation-opportunities`, `pick-ui-library`, and `prototype` skills may be new to you.
- Install: `npx skills add https://github.com/emilkowalski/skills --skill emil-design-eng`.
- Covers: the definitive motion/interaction craft doc. Animation decision framework (frequency table: 100+/day → never animate; keyboard actions → never), custom easing (`cubic-bezier(0.23, 1, 0.32, 1)` for enter, iOS drawer `cubic-bezier(0.32, 0.72, 0, 1)`), spring config (Apple `{duration:0.5, bounce:0.2}`), duration table, `scale(0.97)` press, origin-aware popovers, `@starting-style`, clip-path patterns, momentum dismissal (`velocity > 0.11`), performance (only animate transform/opacity; Framer `x`/`y` NOT hardware-accelerated — use `transform` string), Sonner principles. Review output is a mandatory Before/After/Why markdown table.
- Exceptional: from the author of Sonner/Vaul, working at Linear; this is the single best motion-craft artifact in the ecosystem. `apple-design` and `review-animations` are strong companions.
- Weakness: motion-only; no layout/color/table coverage.

**3. jakubkrehel/skills → better-ui / better-layout / better-typography / better-colors / better-accessibility / better-writing / better-interface**
- Repo: `https://github.com/jakubkrehel/skills` (**star count currently ambiguous** — cached listings show ~1.7–2k stars/42–54 forks; a live fetch showed a much lower count (~15), strongly suggesting a recent repo reset or rename. Verify directly before relying on the badge.) Sibling repo `make-interfaces-feel-better` = ~2.6k stars.
- Install: `npx skills add https://github.com/jakubkrehel/skills --skill better-ui` (repeat per skill).
- Covers: the most *granular* per-topic rules in the ecosystem. better-layout: "gap between groups ≥ 2× gap within a group (8px intra → 16px+ inter)"; container queries over device breakpoints; logical props (`margin-inline-start`). better-typography: measure `65ch` (560–680px), inputs 16px on mobile (`text-base sm:text-sm`) to stop iOS zoom, `font-variant-numeric: tabular-nums`, heading rule "a lower level must never render larger than a higher one." better-ui: concentric radius (outer = inner + padding), icon animation exact spring (`bounce: 0`), `scale(0.96)` press, icon stroke 1.5px beside 400 / 2px beside 600, "Never use `transition: all`."
- Exceptional: composes as a set with a `better-interface` orchestrator that routes to the others; each returns prioritized findings with HIGH/MEDIUM/LOW severity and Block/Needs-changes/Approve verdicts.
- Weakness: split across many skills (composition overhead); a11y/writing are separate installs.

**4. ibelick/ui-skills → create-design-md + improve-ui + baseline-ui + ui-skills-root**
- Repo: `https://github.com/ibelick/ui-skills` · **6.7k stars, 296 forks** (confirmed live). Author **ibelick (Julien Thibeaut**, Interface Office; also maintains ui-skills.com, a registry of ~199 design-engineering skills). This is a *directory + toolset*, and the registry itself is a discovery goldmine.
- Install: `npx skills add https://github.com/ibelick/ui-skills --skill create-design-md` etc. The agent-facing entry point is `npx ui-skills start` → `categories` → `list --category <c>` → `get <skill>`.
- Covers: `create-design-md` generates an evidence-based DESIGN.md (repo mode or URL mode via rendered browser) with a strict token schema, export targets (`css-tailwind` for v4, `json-tailwind` for v3, `dtcg` otherwise), a three-proof gate (observation + basis + consequence), and validation via `npx @google/design.md lint/export/diff`. `improve-ui` audits a surface against its own DESIGN.md/CSS/components and writes plans under `design-plans/` without touching source (inspired by shadcn's `improve`), capped at three findings each requiring Contract + Runtime + Correction proofs. `baseline-ui` is the fast deslop pass ("MUST use accessible component primitives… NEVER mix primitive systems within the same interaction surface").
- Exceptional: the DESIGN.md workflow is the missing "design-system persistence" layer that makes multi-session output consistent — arguably the highest-leverage addition for replacing a designer.
- Weakness: workflow/governance skills, not prescriptive px rules; punts a11y to sibling `fixing-accessibility`.

**5. mattbx/shadcn-skills**
- Repo: `https://github.com/mattbx/shadcn-skills` · small/new (~6 stars) but *directly stack-relevant*, MIT.
- Install: `npx skills add https://github.com/mattbx/shadcn-skills`.
- Covers: `shadcn-component-discovery` (searches shadcn + 30+ community registries before building custom — activates before "a table, form, modal, animation"; returns 2–3 registry-qualified install commands, e.g. for a data table suggests `@reui/data-grid-table` vs `@shadcn/table` + TanStack). `shadcn-component-review` enforces `data-slot` attributes, `gap-*` not `space-y-*`, semantic tokens only (flags `text-neutral-500` → `text-muted-foreground`), `cn()` + CVA variants, `min-w-0` on flex children, focus-visible. Supports theme styles Vega/Nova/Maia/Lyra/Mira.
- Exceptional: complements the *official* shadcn skill (which only searches registries already in components.json) by adding ecosystem-wide awareness and a review checklist tuned to shadcn idioms — directly fixes the "default shadcn look" tell for tables/forms.
- Weakness: low maturity/stars; a11y is checklist-level not deep.

### A-Tier — strong, situational

**6. Official shadcn skill (`shadcn-ui/shadcn`)** — ships with shadcn CLI v4; project-aware (reads components.json, runs `shadcn info --json`), enforces FieldGroup for forms, ToggleGroup for option sets, DialogTitle, semantic colors. Docs: `ui.shadcn.com/docs/skills`. Use `npx -y skills add shadcn/improve --agent claude-code` for the audit variant. Pair with the shadcn MCP.

**7. leonxlnx/taste-skill (design-taste-frontend)** — **~68k stars (live GitHub now shows "Star 68k"; SkillsLLM's tracker reports 69,485)**, MIT. The best *anti-slop* rule catalogue (§9 AI tells, total em-dash ban, three tunable dials VARIANCE/MOTION/DENSITY at baseline 8/6/4). **But explicitly out of scope for your use case**: header says "Not dashboards, not data tables, not multi-step product UI"; §13 redirects those to Fluent/Carbon/Atlassian/Polaris/TanStack/AG Grid. Value for B2B = mine its anti-tell list into your own CLAUDE.md; do not route product surfaces to it. Its §4.5 states guidance (skeleton loaders matching final layout; no generic spinners) and §4.6 form rule (label above input, error below, "no placeholder-as-label, ever") are the only directly reusable parts.

**8. Leonxlnx aesthetic sub-skills** — `minimalist-skill`, `brutalist-skill`, `soft-skill`, `redesign-skill`, `output-skill` (blocks truncated/placeholder output). `output-skill`/`full-output-enforcement` is genuinely useful to prevent half-finished components.

**9. MengTo/Skills** — Meng To (Design+Code). Large collection; for B2B the relevant ones are `design-taste-frontend`, `high-end-visual-design`, `beautiful-shadows` ("depth without looking muddy"), `pricing-page`, `container-lines`, `tailwindcss`. Mostly landing/marketing-leaning; cherry-pick.

**10. bencium marketplace** — `bencium-controlled-ux-designer` (WCAG 2.1 AA, mathematical scales, "always-ask-first," best for enterprise/regulated), `bencium-innovative-ux-designer` (bold, for campaigns), `design-audit`, `typography`. Install: `/plugin marketplace add` or `npx skills add https://github.com/bencium/bencium-claude-code-design-skill`. The *controlled* variant is the B2B-relevant one; bans Inter/Roboto/Space Grotesk/SaaS-blue `#3B82F6`/glassmorphism.

**11. rams (rams.ai) skill** — free markdown design-review skill (WCAG 2.2, 8 categories, 100+ rules on typography/spacing/a11y/AI-slop), 50k+ downloads; outputs a Critical/Serious/Moderate report with a 0–100 score (criticals cap it at 59). Also available as MCP + GitHub App for per-PR review with history. Good as a CI-style gate; the free skill is stateless.

**12. vercel-labs/agent-skills → web-design-guidelines** — ~27k stars. Fetches the live Web Interface Guidelines (from vercel-labs/web-interface-guidelines) and audits code in terse `file:line` format. The guidelines themselves are gold for forms/keyboard: "Enter submits when it's the only control," "⌘/⌃+Enter submits in textarea," "keep submit enabled until submission starts then disable + spinner + idempotency key," non-breaking spaces for glued units (`10&nbsp;MB`, `⌘&nbsp;+&nbsp;K`). Pair `next-best-practices`, `react-best-practices` from the same repo.

**13. wshobson/interaction-design + wcag-audit-patterns** — microinteractions/motion/feedback patterns and WCAG 2.2 audit with automated + manual verification. Solid a11y depth.

**14. szilu/ux-designer-skill** — 297-line SKILL.md + 24 reference files (~10,700 lines): Nielsen heuristics, Laws of UX, WCAG 2.2, forms/validation, IA, decision trees (modal vs side panel vs full page), "23 anti-patterns," key-numbers tables. Excellent progressive-disclosure design; synthesizes NN/g, Baymard, web.dev. Strong for the *reasoning* layer behind dense flows.

### B-Tier — useful niche / reference

- **raphaelsalaja/12-principles-of-animation, to-spring-or-not-to-spring, mastering-animate-presence** — motion micro-skills (AnimatePresence exit patterns, spring-vs-easing decisions).
- **iart-ai motion suite** — `60fps-animation`, `accessible-animation` (tiered reduced-motion for CSS/GSAP/Framer/Lenis), `micro-interaction`, `page-transition-animation` (View Transitions + Next App Router exits).
- **jezweb/tanstack-table** (and tanstack-skills marketplace) — TanStack Table v8 dense-grid patterns: server-side pagination/filter/sort, virtualization for 1000+ rows, guards against 12 documented footguns (infinite re-renders, React 19 Compiler incompat). Best pure *data-table implementation* skill; pair with mattbx for styling. (Note: some variants are Cloudflare Workers/D1-specific — check the SKILL.md.)
- **zeke/swiss-design, addyosmani/frontend-ui-engineering + web-quality-audit, antfu/web-design-guidelines** — reference/quality-audit skills.
- **brotzky/linear-local-first-architecture + conductor-rewrite-performance** — Linear-style instant-feeling app architecture, optimistic updates, virtualization; relevant if you want Linear's *feel*, not just look.
- **mobile-app-ui-design (ceorkm), andykaufseo/claude-design-skill** — the andykaufseo one is an earlier relative of interface-design (Precision&Density / Sophistication&Trust personalities); interface-design supersedes it.
- **0xdesign/design-lab** — interview → variants → refine workflow; good for exploration.
- **PrototyperAI/build-primitive** — build accessible primitives from scratch with ARIA/keyboard/focus/state; useful when no registry component fits.

### Adjacent artifacts worth converting into skills
- **x1xhlol/system-prompts-and-models-of-ai-tools** (~138k stars) — leaked v0/Lovable/Cursor/Same.dev/Devin system prompts. The v0 prompt encodes strong React/Tailwind/shadcn defaults; mine it for a CLAUDE.md, don't install wholesale.
- **Vercel Web Interface Guidelines** (raw at `vercel-labs/web-interface-guidelines`) — transferable rules verbatim into a skill; co-authored with Rauno Freiberg, so it overlaps your known `raunofreiberg/interfaces`.
- Company design systems for reference-mining: Linear, Stripe docs, Shopify Polaris, Atlassian, IBM Carbon, Adobe Spectrum, Base UI, Primer, Untitled UI. taste-skill itself points dense UI to Fluent/Carbon/Atlassian/Polaris.

---

## Combined master ranking (your known 15 + new finds), for B2B dense product UI

Judged on falsifiable specificity, anti-slop power, B2B-density fitness, token efficiency, composability, and maintenance.

**S (core B2B craft):**
1. **Dammyjay93/interface-design** — best density fit + memory + review/deslop commands.
2. **emilkowalski/emil-design-eng (+ apple-design)** — best motion craft, Sonner/Vaul author, Linear design engineer.
3. **pbakaus/impeccable** *(known)* — **~53.3k stars, ~3.2k forks, Apache-2.0**; per the current README "1 skill, 23 commands, live browser iteration, and 60 deterministic detector rules." Strongest *tooling* (CLI detector `npx impeccable detect`) though brand/product-lane oriented — use its `polish/audit/critique/distill/harden` commands on product surfaces.
4. **ibelick/ui-skills (create-design-md + improve-ui + baseline-ui)** — design-system persistence layer.
5. **jakubkrehel/better-*** — most granular per-topic rules.

**A (compose in):**
6. **mattbx/shadcn-skills** + **official shadcn skill** — stack-specific correctness.
7. **vercel-labs/web-design-guidelines** — forms/keyboard/audit.
8. **raunofreiberg/interfaces** *(known — Rauno Freiberg's Web Interface Guidelines)* — the canonical taste reference; overlaps heavily with the Vercel guidelines (Rauno co-authored them).
9. **emilkowalski/skills (review/improve-animations)** *(known baseline, deeper sub-skills)*.
10. **szilu/ux-designer-skill** — reasoning layer for flows.
11. **rams** — scored design-review gate.

**B (situational / your known list, landing-leaning):**
- **anthropics/frontend-design** *(known)* — excellent taste-forcing but marketing/artifact-oriented; explicitly a "studio design lead" for distinctive *visual identity*, not dense tables. Baseline, not primary for B2B.
- **leonxlnx/taste-skill, nextlevelbuilder/ui-ux-pro-max** *(known)* — landing/style-catalogue; ui-ux-pro-max bloats context. Mine taste-skill's §9 anti-tells only.
- **vercel-labs/agent-skills, elastic/agent-skills, mblode/agent-skills, kylezantos/design-motion-principles** *(known)* — keep as baselines.
- **antvis/chart-visualization-skills, caylent/tufte-data-viz, Financial-Times/chart-doctor** *(known)* — the dataviz specialists; keep for analytics/charts specifically. Add **jezweb/tanstack-table** for the table implementation gap they don't cover.
- **elmohq/elmo, skills.sh find-skills, anthropics/skills, skill-creator** *(known)* — infra/discovery.

**Redundancy/conflict callouts:**
- interface-design, emil-design-eng, jakubkrehel/better-ui, and impeccable all specify press-scale + easing. They *agree* (all say ~0.96–0.97, ease-out custom curves, <300ms) so stacking is safe, but you only need one to *lead* motion — let emil-design-eng own motion, interface-design own layout/color/density.
- taste-skill vs interface-design **conflict on scope**: never let both fire on a dashboard (taste-skill will actively fight dense layouts). Route by task.
- ui-ux-pro-max vs everything: its 50+ styles will pull toward generic style-picking; omit it from the B2B stack.
- Multiple deslop/review passes (baseline-ui, design-deslop, better-interface, rams, impeccable audit) overlap — pick ONE review pass per session to avoid churn.

---

## RECOMMENDED STACK for React/Next + Tailwind v4 + shadcn/ui + Radix + Motion

Install these ~7 skills (all to `~/.claude/skills/` unless project-scoped):

1. **Dammyjay93/interface-design** — core craft + `/design-review` + `/design-deslop`. *Leads layout, color, density, states.*
2. **emilkowalski/emil-design-eng** (+ optionally `apple-design`, `review-animations`). *Leads motion.*
3. **jakubkrehel/better-typography** + **better-layout** + **better-colors** + **better-accessibility**. *Granular per-topic enforcement + a11y.*
4. **mattbx/shadcn-skills** + **official shadcn skill**. *Component discovery + shadcn-idiom review; prevents default-shadcn tell.*
5. **ibelick/create-design-md** (+ **improve-ui**). *Generate and maintain a project DESIGN.md; audit against it.*
6. **vercel-labs/web-design-guidelines** (+ `next-best-practices`, `react-best-practices`). *Forms/keyboard/audit gate.*
7. **jezweb/tanstack-table** *(only if you build large virtualized grids)*. *Data-table implementation.*

Optional review gate: **rams** or **impeccable** commands (`/polish`, `/audit`, `/critique`, `/harden`) — pick one.

**Load order / routing (CLAUDE.md orchestration):**
```
# Design routing
- Building/editing a PRODUCT surface (dashboard, table, settings, form, modal, sidebar):
  → use interface-design as the lead. Consult DESIGN.md first.
  → motion decisions → emil-design-eng. Component choice → shadcn-skills (search before building).
  → NEVER use taste-skill / anthropic frontend-design here (landing-only).
- Building a MARKETING/landing surface: use anthropic frontend-design or taste-skill.
- Typography/spacing/color detail work → jakubkrehel/better-*.
- Before shipping: run ONE review pass (/interface-design:design-review OR rams).
- Verify visually: render in browser via Chrome DevTools MCP, screenshot, inspect
  computed styles + Core Web Vitals (INP/CLS/LCP), iterate until pixel-correct.
```
Persist a **DESIGN.md** (via create-design-md) and a **.interface-design/system.md** so tokens/decisions survive across sessions — this is the mechanism that makes output consistent enough to replace a designer.

**Recommended MCP servers:**
- **Chrome DevTools MCP** (`ChromeDevTools/chrome-devtools-mcp`) — the key non-slop lever. Per the official Claude plugin listing it "provides 29 tools spanning browser automation, performance profiling, network analysis, and debugging — giving Claude full DevTools capabilities through Puppeteer and the Chrome DevTools Protocol": real screenshots, computed styles, network, Core Web Vitals, Lighthouse, mobile emulation. Install as plugin: `claude plugin marketplace add ChromeDevTools/chrome-devtools-mcp` → `claude plugin install chrome-devtools-mcp` (point it at your real browser, not its bundled Chrome). Ships 6 companion skills (a11y audit, perf debug).
- **Playwright MCP** (`@playwright/mcp`, Microsoft) — E2E + multi-viewport screenshot verification; `microsoft/playwright-cli` skill pairs with it.
- **shadcn MCP** (`npx shadcn@latest mcp init`) — live component/block search, no hallucinated props. shadcn.io MCP (Pro, ~$19/mo) adds 6,000+ blocks.
- **Figma Dev Mode MCP / Framelink Figma MCP** — if you have Figma sources, for token/spec extraction.
- **magic MCP (21st.dev)** — component generation; pair with Playwright to verify + iterate.

---

## GAPS: what no existing skill covers well (author these yourself)

Even the best skills leave real gaps for B2B dense surfaces:

1. **Data-table *craft* (not just implementation).** jezweb/tanstack-table covers mechanics; nothing encodes the *design* of dense tables: column alignment (text left, numbers right + tabular-nums), row-height density tiers, sticky headers, zebra vs. borderless, inline row actions on hover, bulk-select affordances, sort/filter chip UI, pagination vs. infinite scroll decision, empty/loading skeleton *shaped like the table*, resizable/pinned columns.
2. **Dashboard information architecture.** No skill encodes metric-card hierarchy at scale, the "one hero metric per card" rule, sparkline vs. full-chart decision, grid density, or drill-down patterns.
3. **Permissions/roles & billing UIs.** No skill covers role-matrix tables, permission toggles, plan-comparison in-app (vs. marketing pricing), usage meters, seat management, invoice tables.
4. **Command palette + keyboard-nav system.** cmdk exists but no skill encodes a *product-wide* shortcut system, focus-management architecture, or roving tabindex patterns for dense grids.
5. **Onboarding/activation & empty-state design as a system** (first-run vs. zero-data vs. error-empty distinctions).
6. **Multi-step form / wizard UX** — taste-skill explicitly punts this; nothing fills it.
7. **Self-critique loop tuned to B2B** — a skill that screenshots each surface and scores it against a *dense-UI* rubric (not a landing rubric).

### Proposed bespoke skill outline: `b2b-saas-design-engineering`
```
SKILL.md (lean, ~300 lines, routes to references)
  frontmatter: name, description ("B2B SaaS product surfaces: tables, dashboards,
    settings, permissions, billing, forms, command palette. Dense, keyboard-first,
    token-bound. NOT landing pages."), triggers
  0. Direction gate: identify the user, the core task, the density target. Bar:
     "if another AI would produce the same output, you failed."
  1. Read DESIGN.md + .interface-design/system.md first. Bind to semantic tokens only.
  2. Route: table? dashboard? settings? form? → load matching reference.
  references/
    data-tables.md      — alignment, density tiers, sticky/pinned/resizable columns,
                          hover actions, bulk select, sort/filter chips, table-shaped
                          skeletons, tabular-nums, virtualization handoff to TanStack.
    dashboards.md       — metric-card hierarchy, one-hero-metric rule, sparkline vs
                          chart, grid density, drill-down, live-update patterns.
    settings.md         — grouped rows (space not lines), section nav, save patterns
                          (autosave vs explicit), dangerous-action confirmation.
    permissions-billing.md — role matrices, permission toggles, usage meters, seat mgmt,
                          in-app plan comparison, invoice/usage tables.
    forms.md            — label-above, error-below, no-placeholder-as-label, inline vs
                          summary validation, Enter/⌘Enter submit, idempotency, 16px
                          mobile inputs, multi-step wizard progress + resumability.
    states.md           — default/hover/active/focus/disabled/loading/empty/error for
                          EVERY surface; distinct first-run vs zero-data vs error-empty.
    keyboard.md         — product-wide shortcut map, cmdk palette, focus mgmt, roving
                          tabindex for grids, focus trap/return for modals/sheets.
    tokens-color.md     — OKLCH semantic tokens, dark-mode elevation (+7/+9/+12%),
                          60/30/10, single accent, tinted-neutral borders.
    motion.md           — <300ms, custom easing, scale(0.97) press, no scale(0),
                          only transform/opacity, reduced-motion; defer deep motion
                          to emil-design-eng.
    anti-slop.md        — the taste-skill §9 tell list adapted for product UI:
                          no default-shadcn look, no rounded-lg+border+bg-card sprawl,
                          no 16px-everything, no Inter-only, no unmotivated animation,
                          no arbitrary shadows, no emoji headers, no purple/indigo grads.
  commands/
    design-review.md    — dense-UI rubric (focal point, hierarchy, density, states,
                          keyboard, tokens, motion) with Block/Needs-changes/Approve.
    verify.md           — render via Chrome DevTools MCP, screenshot desktop+mobile,
                          inspect computed styles + INP/CLS, iterate until correct.
```
Seed `anti-slop.md` and `motion.md` from taste-skill §9 and emil-design-eng respectively; seed `tokens-color.md` from interface-design + jakubkrehel/better-colors; generate the initial `DESIGN.md` with ibelick/create-design-md pointed at your existing app.

---

## Caveats
- **Star counts and recency are volatile** and several sources conflict. Best current figures at time of research: taste-skill **~68k live** (SkillsLLM tracker 69,485; the ~46.6k figure some pages show is stale); impeccable **~53.3k, Apache-2.0**; emilkowalski/skills **~23.1k**; ibelick/ui-skills **6.7k / 296 forks (confirmed)**; interface-design **~5.2k, MIT**; vercel-labs/agent-skills **~27k**; make-interfaces-feel-better **~2.6k**; mattbx/shadcn-skills **~6**. **jakubkrehel/skills is contradictory** — cached listings show ~1.7–2k stars but a live fetch showed ~15, suggesting a recent repo reset/rename; verify directly before citing.
- **Skills execute arbitrary code** in Claude's environment — only install from trusted authors (the ones above are reputable design engineers). Audit SKILL.md before installing.
- **Some listing sites are aggregators/SEO pages** (mcpmarket, claudemarketplaces, skillsdirectory, agentskillsfinder) not primary sources; I prioritized GitHub repos and author sites. A few "dashboard-patterns"/"tanstack-table" skills surface only via aggregators and may be Cloudflare Workers/D1-specific — check the SKILL.md before adopting.
- **Anthropic's frontend-design and taste-skill are excellent but landing/artifact-oriented** — this report deliberately down-ranks them for *product* surfaces per their own stated scope.
- **"Replace a $1M/mo designer" is aspirational**: these skills raise the floor dramatically and enforce consistency, but taste/judgment on novel problems still benefits from the verification loop (screenshot + critique) and a human review gate. The DESIGN.md + memory-file persistence is what most closely approximates a designer's institutional consistency.
- I did not independently re-verify every install command against a live CLI; commands are quoted from the repos/registries and should be confirmed against current `npx skills` / plugin syntax.