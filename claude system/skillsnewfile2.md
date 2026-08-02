# The Best Claude Code Agent Skills for World-Class B2B SaaS Landing Pages (2026)

## TL;DR
- **Install a small, layered stack — not a mega-pack.** The single strongest *new* discovery for landing-page craft is **Nutlope/hallmark** (anti-AI-slop art direction with an explicit SaaS section sequence and 40 component archetypes), layered with **luukalleman/premium-design-skill** (editorial "Kinetic Luxe" components), a motion layer (**freshtechbro/claudedesignskills** for GSAP/Lenis/R3F, or **iart-ai/webgl-animation-skills** for shader heroes), a tokens layer (**ilikescience/design-tokens-skill**), a copy/CRO layer (**coreyhaines31/marketingskills**), and a screenshot self-critique QA loop (**julianoczkowski/designer-skills** `design-review` + Playwright MCP + **addyosmani/web-quality-skills**).
- **No public skill fully hits your bar alone.** Every one is a *layer*. The "handcrafted by a $10B agency" quality gap is closed by (a) your own art-direction judgment, (b) a screenshot-iterate critique loop that most skills omit, and (c) 3–5 custom SKILL.md files (specs below) encoding your brand's type scale, motion tables, and a marketing-specific anti-slop gate.
- **Verify stars before you trust hype.** Adoption is wildly uneven — Hallmark is genuinely huge (Trendshift lists ~19.5k stars, #2 on GitHub Trending on Jul 15 2026) while the `/awwwards` skill has ~1 star and ume0207's pack has 0 stars and is paywalled. Prioritize substance in the SKILL.md over marketing copy on aggregator sites.

## Key Findings
1. **Landing-page-specific skills are rarer than "frontend design" skills.** Most design skills target product UI/dashboards. The genuinely marketing-site-shaped new finds are Hallmark (SaaS page sequence + hero/CTA/footer variants), luukalleman/premium-design-skill (13 editorial LP components), ume0207's `non-ai-lp`/`frontend-landings`, and the `/awwwards` creative-direction skill.
2. **Motion and WebGL are best sourced as dedicated skills**, not from generalist design skills. freshtechbro/claudedesignskills (GSAP ScrollTrigger, Locomotive, Barba, R3F, Lottie) and iart-ai/webgl-animation-skills (GLSL fragment shaders, particle systems, leak-free GPU disposal) encode real library-specific knowledge.
3. **The highest-leverage missing piece is the visual feedback loop.** Skills that force Claude to screenshot its own output across viewports and grade it (designer-skills `design-review`, plus Playwright/Chrome DevTools MCP) matter more for reaching agency quality than any single aesthetic skill.
4. **Anti-slop enforcement is now a defined genre.** Hallmark encodes 57 "slop-test gates" and 20 themes (per its official SKILL.md); the community has converged on a shared ban-list (purple→blue gradients, Inter-by-reflex, three identical feature cards, gradient text, neon glows, `#000/#fff` pairings).
5. **Design tokens have a credible, standards-based option.** ilikescience/design-tokens-skill (DTCG format, OKLCH; author "ilikescience" is named in the DTCG contributor list of "Design Tokens Technical Reports 2025.10" and built Bitly's token system) is the most authoritative token skill.

## Details

### 1. NEW DISCOVERIES — Ranked Tier List (S / A / B)
*(All excluded from your existing 23. Adoption figures verified against GitHub/Trendshift, Aug 2026; where aggregator hype conflicts with live counts, both are shown and flagged.)*

#### S-TIER — install first

**Nutlope/hallmark** — `https://github.com/Nutlope/hallmark`
- **Install:** `npx skills add nutlope/hallmark` (auto-detects Claude Code `~/.claude/skills/hallmark/`, Cursor, Codex). MIT.
- **Adoption:** Genuinely large and fast-growing — Trendshift lists ~19.5k stars / 989 forks, "featured on GitHub Trending, first reaching #2 on Jul 15, 2026"; explainx.ai (July 2026) cited 11.1k stars / 553 forks earlier that month. Built at Together AI by Hassan El Mghari (Nutlope).
- **What it encodes:** Anti-AI-slop art direction as *enforceable gates*, not vibes. Per the official SKILL.md it "runs fifty-seven slop-test gates plus a pre-emit self-critique" and "dresses it in one of twenty themes" across 4 genres (editorial, modern-minimal, atmospheric, playful). Four verbs — default **build**, **audit** (score existing UI), **redesign** (new fingerprint, same copy/IA), **study** (extract design DNA from a URL/screenshot into a portable spec). Critically for you, it ships an **explicit SaaS page sequence** (Hero → social proof → features → testimonials → pricing → FAQ → CTA → footer, with "real prices, not 'contact sales'") and **40 component archetypes** including 9 hero, 6 feature, 4 CTA, 4 testimonial, 8 footer, and 9 nav variants, plus 21 named macrostructures. Its differentiator is *structural* variety (two briefs shouldn't share the same hero→3-features→CTA rhythm), exactly the anti-template property you want.
- **Role:** Primary art-direction + macrostructure brain — the closest public skill to a "landing-page-specific art director."
- **Flag:** A third-party mirror (xgaisystems) cites 65 gates / 22 themes; trust the official repo figure of **57 gates / 20 themes**.

**luukalleman/premium-design-skill** — `https://github.com/luukalleman/premium-design-skill`
- **Install:** `git clone https://github.com/luukalleman/premium-design-skill.git ~/.claude/skills/premium-design-skill` then symlink `skills/premium-design`. MIT. Triggers on "premium design", "editorial", "luxe", "atelier", "creative agency site".
- **What it encodes:** A cohesive "Kinetic Luxe" editorial design language with **13 genuinely original, standalone TSX components** built for high-end marketing sites: Editorial Masthead (nav), Kinetic Mask Hero (scroll-driven, no product mockup), Editorial Index (numbered feature rows), Editorial Numbers (serif counter stats), Client Ledger (typographic logo wall), Work Index gallery, Story/Manifesto, Pull Quote (testimonials), Asymmetric pricing, Remarks (FAQ), Moment CTA, Correspondence (contact), Manifesto Footer. Foundation docs specify **Fraunces (display) + Inter (body)**, a warm off-white/warm-black palette with a single terracotta accent (`#C8522C`), and a motion doc with an easing library (long `easeOutExpo` 1.2–1.8s scroll reveals, "no bouncy springs," "no `shadow-lg`" — depth via noise + radial gradients + hairline borders).
- **Role:** Best-in-slot for *editorial-luxe* B2B (fintech, design tools, premium infra). Its components double as a reference vocabulary you can name in prompts.
- **Caveat:** Single-commit repo, ~low-double-digit stars (21). Treat it as a curated component/reference library, not an actively-maintained framework.

#### A-TIER — strong, role-specific

**freshtechbro/claudedesignskills** — `https://github.com/freshtechbro/claudedesignskills`
- **Install:** `/plugin marketplace add freshtechbro/claudedesignskills` then `/plugin install gsap-scrolltrigger` (or bundle `/plugin install core-3d-animation`). MIT. ~429 stars (correcting the "~605" figure floating around).
- **What it encodes:** The most complete public **motion/scroll** library knowledge: 22 skills + 5 bundles covering GSAP ScrollTrigger (pinning, scrub, snapping, `matchMedia` with reduced-motion branches, horizontal scroll), Locomotive Scroll, Barba.js page transitions, React Three Fiber, Motion/Framer Motion, Lottie, anime.js, plus a `web3d-integration-patterns` meta-skill for orchestrating Lenis + GSAP + R3F on one RAF loop. Concrete: it bakes in `will-change`, transform/opacity-only animation, `gsap.context` cleanup, and `prefers-reduced-motion` fallbacks.
- **Role:** Motion & scroll choreography engine. Install only the 2–3 sub-plugins you need (context bloat otherwise).
- **Caveat:** Last documented update ~Nov 2025 (~8.5 months before this report) — borderline on a "6-month staleness" test; verify commits before relying on it. It's a 3D/motion stack, not a layout/type authority.

**iart-ai/webgl-animation-skills** — `https://github.com/iart-ai/webgl-animation-skills`
- **Install:** `npx skills add iart-ai/webgl-animation-skills` or `/plugin marketplace add iart-ai/webgl-animation-skills`. MIT.
- **What it encodes:** Three focused skills for **shader/canvas hero backgrounds**: `shader-glsl` (fragment shaders — gradients, noise/fbm, SDFs, domain warping, image transitions, ShaderMaterial wiring), `threejs-animation` (scenes, camera moves, GLTF, instancing, scroll-linked 3D, R3F, leak-free GPU disposal), `particle-system` (flow fields, curl noise, constellation networks, GPU `Points`). Off the generic Lottie/2D path.
- **Role:** Best-in-slot for *generative/shader hero backgrounds* and mesh/noise aesthetics. Pair with a performance budget gate.
- **Caveat:** Very low stars (part of a 14-pack funnel to iart.ai), but the SKILL.md content is legitimate and MIT.

**dgreenheck/webgpu-claude-skill** — `https://github.com/dgreenheck/webgpu-claude-skill`
- **Install:** `/skill install webgpu-threejs-tsl@dgreenheck/webgpu-claude-skill` or copy `skills/webgpu-threejs-tsl`.
- **What it encodes:** WebGPU + Three.js TSL (node materials, compute shaders, post-processing bloom/DoF/FXAA, WGSL integration, device-loss recovery), with REFERENCE.md + docs/ + working examples. Authored by Dan Greenheck (a known Three.js educator) — high credibility.
- **Role:** Forward-looking WebGPU hero/3D layer for expert users; keep a WebGL fallback for broad browser support.

**ilikescience/design-tokens-skill** — `https://github.com/ilikescience/design-tokens-skill`
- **Install:** `npx skills add https://github.com/ilikescience/design-tokens-skill --skill design-tokens`. MIT.
- **What it encodes:** DTCG-format design tokens with **OKLCH / Display P3** color guidance, references & aliasing, multi-theme resolvers (light/dark via lightness manipulation), and tooling (jq, JSONata, Terrazzo, Figma export). Ships reference/, examples/, fixtures/, and an evaluations/ test set. Author is named in the DTCG contributor list of "Design Tokens Technical Reports 2025.10" and built Bitly's token system — the most credentialed author in this set.
- **Role:** Token/theming foundation so Claude stops inventing one-off hex values.

**bencium/bencium-claude-code-design-skill** — `https://github.com/bencium/bencium-claude-code-design-skill`
- **Install:** `cp -r bencium-controlled-ux-designer ~/.claude/skills/`.
- **What it encodes:** Two modes — **Controlled** (ship-to-prod: WCAG, full responsive specs, motion constraints) and **Innovative** (explore/bold). Ships `SKILL.md` + `ACCESSIBILITY.md` (~830 lines), `RESPONSIVE-DESIGN.md` (~600 lines), `MOTION-SPEC.md`, `DESIGN-SYSTEM-TEMPLATE.md` loaded on demand.
- **Role:** Accessibility + responsive rigor layer; strong for the "make it production-safe" pass.

**coreyhaines31/marketingskills** — `https://github.com/coreyhaines31/marketingskills`
- **Install:** `npx skills add coreyhaines31/marketingskills -a claude-code` or `/plugin marketplace add coreyhaines31/marketingskills`. ~42.5k stars / 6.7k forks; hyperfx.ai's 2026 guide reports ~281.9K total installs and calls it "the OG" of the category (launched by Corey Haines in late 2025).
- **What it encodes:** Conversion craft: `cro` (page/pricing/form audits against your ICP), `copywriting`, `pricing` (value-metric tiering: Good/Better/Best, anchor pricing). Architecture keystone: every skill reads a shared `.agents/product-marketing.md` context file so positioning is defined once and reused.
- **Role:** Landing-page *copy*, CTA framing, pricing-table logic, and CRO audit — the words, not the pixels.

**julianoczkowski/designer-skills** (`design-review`) — `/plugin marketplace add julianoczkowski/designer-skills`
- **What it encodes:** A structured post-build critique that is **mandatory-screenshot** (Playwright MCP → captures mobile/tablet/desktop), audits visual hierarchy, token usage, and aesthetic fidelity vs. the brief, and outputs a prioritized `DESIGN_REVIEW.md`. The closest public thing to an agency art-director review pass.
- **Role:** The self-critique QA loop. Highest leverage for closing the "looks AI-made" gap.

**addyosmani/web-quality-skills** — `https://github.com/addyosmani/web-quality-skills`
- **Install:** `npx add-skill addyosmani/web-quality-skills`.
- **What it encodes:** Core Web Vitals (LCP/INP/CLS), accessibility (WCAG 2.1), SEO, best-practices, with an orchestrator that runs a full-site audit; framework-aware (Next.js, Nuxt, Svelte, plain HTML). By Addy Osmani — per addyosmani.com he "led Chrome's Developer Experience, working on DevTools, Lighthouse, and Core Web Vitals" for 14+ years (now a Director at Google Cloud AI) and authored O'Reilly's "Web Performance Engineering in the Age of AI."
- **Role:** Objective quality gates (perf/a11y/SEO) — the numbers behind "agency-caliber."

**lackeyjb/playwright-skill** — `https://github.com/lackeyjb/playwright-skill`
- **What it encodes:** Model-invoked Playwright automation — Claude writes/executes custom browser scripts and returns screenshots + console output, auto-activating when it needs to *see* the page.
- **Role:** The "eyes" that make the critique loop autonomous (alternative/complement to Playwright MCP).

#### B-TIER — situational / convertible / lower-substance

- **ume0207/claude-code-skills** (`non-ai-lp`, `frontend-landings`, `lenis-smooth-scroll`, `jp-store-lp`, `ui-ux-pro-max`, `react-three-fiber`, `motion-primitives`) — a 21-skill personal pack. The `lenis-smooth-scroll` SKILL.md is genuinely good (CDN/React/Next/GSAP-ticker sync patterns, options table, troubleshooting matrix). **Caveat:** 0 stars, single commit, paywalled (note.com bonus), and there is **no `premium-lp-react` skill** despite external references — the LP skills are `non-ai-lp` and `frontend-landings`. Cherry-pick `lenis-smooth-scroll` as a reference; don't treat the pack as authoritative.
- **tponscr-debug/claude-skill-awwwards** (`/awwwards`) — 7 reference files (typography, color-systems w/ OKLCH, layouts-ux w/ bento & hero patterns, motion-design w/ GSAP+Lenis, css-techniques w/ scroll-driven + `:has()` + View Transitions, webgl-3d, studios-philosophy w/ Awwwards judging criteria). **Caveat: ~1 star, 2 commits, SSH-only clone** — unproven adoption. Good *content structure* to mine or convert; low trust as a maintained dependency.
- **jiji262/claude-design-skill** — a portable adaptation of Claude.ai's internal Design system prompt; useful "direction advisor" mode (proposes 3 differentiated directions when the brief is vague) and output-format playbooks.
- **rampstackco/claude-skills** (`landing-page-copy`) — tight conversion-copy skill (hero, value prop, objection handling, "edit for friction").
- **phrazzld design-tokens** — single-`--brand-hue` OKLCH system; whole palette derived from one number (elegant but opinionated).
- **alexejluft/brudi** (`orchestrating-gsap-lenis`) — narrowly solves GSAP ScrollTrigger + Lenis RAF sync / cleanup (the exact jank source in scroll sites).
- **CloudAI-X/threejs-skills** — audited-against-r160 Three.js reference set (fundamentals, lighting, loaders, shaders).
- **Google Labs Stitch design skills** (`design-md`, `stitch-loop`, `react-components`, `shadcn-ui`) — iterative design→code loop and DESIGN.md management.
- **borghei/Claude-Skills** (`landing-page-generator`) — has runnable scripts (`page_speed_estimator.py`, `conversion_checklist.py`) and explicit conversion gates (LCP<2.5s, CLS<0.1, CTA above fold at 1440/375). More marketing-ops than craft.
- **tommyjepsen/awesome-ux-skills** — includes a screenshot→shadcn-tokens extractor (palette with OKLCH + area shares) and a 12-rule visual-craft linter (no gradients, no glow, no `transition: all`).
- **Owl-Listener/designer-skills** (Marie Claire Dean, 63 skills) — process/strategy heavy (research, systems, handoff, QA). Pair with a taste layer; not a taste layer itself.

### 2. STRESS TEST — New Discoveries vs. Your Existing 23 (by functional slot)

| Slot | Winner | Runner-up | Verdict on your existing skills |
|---|---|---|---|
| **Art direction / anti-slop** | **Nutlope/hallmark** (SaaS sequence + macrostructure variety) | anthropics/frontend-design | frontend-design still **best-in-slot as the base "aesthetic floor"**; Hallmark *adds* landing-page macrostructure it lacks. pbakaus/impeccable and leonxlnx/taste-skill remain strong taste layers. nextlevelbuilder/ui-ux-pro-max is broad but **product-UI-biased** → mildly redundant for LP-only, and context-heavy. |
| **Typography** | luukalleman (Fraunces/Inter + clamp scale) | `/awwwards` typography.md | emilkowalski/emil-design-eng encodes type rules (65ch, tabular-nums) — **still best-in-slot for micro-typography**; Hallmark handles pairing/anti-Inter. |
| **Color / tokens** | **ilikescience/design-tokens-skill** (DTCG+OKLCH) | phrazzld single-hue | ibelick/ui-skills baseline-ui overlaps; keep one token skill only. |
| **Layout / composition** | Hallmark (bento/broken grid + section rhythm) | luukalleman (asymmetric editorial) | raunofreiberg/interfaces and Dammyjay93/interface-design remain great **consistency** layers; keep interface-design for its persistent `system.md`. |
| **Motion & scroll** | **freshtechbro/claudedesignskills** (breadth) | emilkowalski/emil-design-eng (taste) | kylezantos/design-motion-principles is an **audit** tool (keep for review); Emil = best *judgment*; freshtechbro = best *library coverage*. Don't run all three at once. |
| **WebGL / 3D hero** | **iart-ai/webgl-animation-skills** | dgreenheck/webgpu-claude-skill | none of your 23 cover this well → **genuine gap filled**. |
| **Copywriting / CRO** | **coreyhaines31/marketingskills** | rampstackco landing-page-copy | none of your 23 target marketing copy → **gap filled**. |
| **Performance** | **addyosmani/web-quality-skills** | Chrome DevTools MCP | vercel-labs/web-design-guidelines still **best-in-slot for correctness/interface rules**; keep it. |
| **Accessibility** | bencium (ACCESSIBILITY.md 830 lines) | ibelick fixing-accessibility | keep ibelick's a11y pass; bencium is deeper. |
| **QA / visual regression** | **julianoczkowski `design-review`** (mandatory screenshots) | lackeyjb/playwright-skill | none of your 23 close the screenshot-critique loop → **highest-value gap filled**. |

**Redundant for LP-only work (deprioritize/disable):** antvis/chart-visualization-skills, caylent/tufte-data-viz, Financial-Times/chart-doctor, jezweb/tanstack-table — these are **data-viz/table** skills; actively context-bloating and off-scope for marketing sites. mattbx/shadcn-skills + official shadcn tend to pull output toward **generic shadcn defaults** — the exact "AI slop" you're avoiding; keep them *disabled by default* for hero/marketing sections and enable only for utilitarian footer forms/pricing tables.

**Still best-in-slot among your 23:** anthropics/frontend-design (aesthetic floor), vercel-labs/web-design-guidelines (correctness), emilkowalski/emil-design-eng (motion taste + micro-type), Dammyjay93/interface-design (cross-session consistency), raunofreiberg/interfaces (craft checklist), leonxlnx/taste-skill (tunable variance).

### 3. THE RECOMMENDED STACK (minimal, non-overlapping)

**Load order / orchestration (skills auto-load on trigger; keep the active set lean):**
1. **Foundation (always on):** anthropics/frontend-design (aesthetic floor) + ilikescience/design-tokens-skill (tokens) + your custom `brand-artdirection` skill (spec below).
2. **Macrostructure + anti-slop:** Nutlope/hallmark (run in `study` mode on 2–3 reference sites first, then `build`).
3. **Editorial component vocabulary (optional, if editorial-luxe):** luukalleman/premium-design-skill.
4. **Motion:** freshtechbro `gsap-scrolltrigger` + `locomotive-scroll`/Lenis + emilkowalski/emil-design-eng (taste gate). Add iart-ai `shader-glsl` only if the hero needs a generative background.
5. **Copy/CRO:** coreyhaines31/marketingskills (`copywriting`, `cro`, `pricing`) reading a shared `.agents/product-marketing.md`.
6. **QA loop (always end here):** julianoczkowski `design-review` + addyosmani/web-quality-skills + Playwright MCP.

**Context discipline:** MCP servers cost ~2–6k tokens each at session start; keep 3–5 active max and disable idle ones. Prefer skills (load ~100 tokens until triggered) over MCP where possible.

**MCP servers that matter (beyond the ones you know):**
- **Evilander/claude-design-mcp** — turns Claude's visual-design ability into a *persistent design studio*: versioning, parallel variant generation, screenshot rendering, and design-system extraction (auto-render after create/iterate). The most interesting newer design-specific MCP for iterate-and-compare workflows.
- **Storybook MCP (Chromatic)** — component-library awareness + visual regression via Chromatic screenshot diffs on every PR.
- **Lastest.cloud visual-regression MCP** — self-hosted screenshot diffing (~20 tools) with axe-core WCAG 2.2 AA scoring per screenshot; good for CSS-only regression + contrast gating without sending screenshots off-network.
- **Context7** — live version-specific docs (Tailwind v4 vs v3, React 19, Next.js App Router) so Claude doesn't code against stale APIs.
- **Firecrawl MCP** — scrape design-inspiration/competitor sites to feed Hallmark's `study` mode.
- You already know Chrome DevTools MCP (perf/CWV), Playwright MCP (eyes), shadcn MCP, Figma Dev Mode / Framelink MCP, magic MCP — keep those.

### 4. GAPS + CUSTOM SKILL SPECS

**What no public skill covers well for elite B2B SaaS landing pages:** (a) *your* brand's exact type scale/spacing/easing as enforceable numbers; (b) a **marketing-specific** anti-slop gate (public gates are product-UI-flavored); (c) above-the-fold *composition* rules tuned for B2B conversion (not just "hero variants"); (d) a deterministic **screenshot-grade-iterate** loop wired to your quality thresholds; (e) social-proof/logo-wall/testimonial *craft* (optical alignment, grayscale logo treatment, quote typography) as a first-class concern.

Author these as `~/.claude/skills/<name>/SKILL.md` (YAML frontmatter: `name`, `description` with trigger phrases; body ≤ ~500 lines; heavy detail in `references/*.md` loaded on demand; scripts in `scripts/`).

1. **`brand-artdirection`** — *Frontmatter triggers:* "brand", "art direction", "landing page for us". *Encode:* numeric type scale (e.g., fluid `clamp()` ramp with exact min/max px + vw), spacing grid (4px/8px), OKLCH palette with ONE accent hue, elevation/shadow recipes (or explicit "no shadow-lg; depth via hairline + noise + radial"), motion timing table (enter 200–300ms ease-out, scroll reveals 1.2–1.8s easeOutExpo), font pairing (banned: Inter-by-reflex). *Bundled:* `tokens.css` (@theme block), `reference/type-scale.md`, `reference/motion-table.md`. *Self-critique:* end with a checklist Claude must answer before emitting.
2. **`lp-antislop-gate`** — *Encode* a marketing-specific ban-list (purple→blue gradients, three identical feature cards, gradient text on headers, neon glow on dark, `#000/#fff` pairings, emoji bullets, symmetric 3-col grids, `01/02/03` when not sequential, "Acme/John Doe" placeholders) + REQUIRED positives (asymmetric hero, one accent, optical spacing, real copy). *Self-critique loop:* score the page 0–10 per dimension and **halt on any FAIL**, asking before continuing (strict production mode).
3. **`lp-composition-b2b`** — *Encode* above-the-fold rules for B2B SaaS: single conversion goal, headline = outcome not description ("Get X without Y"), primary CTA visible at 1440 and 375, social proof within first viewport, F/Z reading patterns, section rhythm (never hero→3-features→CTA→footer default). *Reference:* teardowns of Linear/Stripe/Vercel-class heroes (describe, don't copy).
4. **`social-proof-craft`** — *Encode* logo-wall optical sizing/grayscale normalization, testimonial quote typography (specific outcome numbers > "Great product!"), star/rating restraint, case-study card anatomy. Fills a slot no public skill treats as first-class.
5. **`screenshot-critique-loop`** — *Encode* a deterministic loop: build → Playwright screenshot at 1920/1024/390 → grade against `brand-artdirection` + `lp-antislop-gate` → fix top 3 issues → repeat until pass. *Scripts:* `scripts/shoot.js` (Playwright multi-viewport + full-page capture), `scripts/vitals.js` (LCP/CLS/INP via Chrome DevTools). *Gate:* only exits when the thresholds below are green.
6. **`motion-choreography-lp`** (optional) — *Encode* page-load choreography (stagger sequence, hero reveal timing), sticky-nav shrink behavior, cursor/hover micro-interactions, `prefers-reduced-motion` fallbacks as non-negotiable, and Lenis+GSAP ticker-sync boilerplate (borrow ume0207's pattern).

### 5. PIPELINE — Blank Repo → Shipped Agency-Caliber B2B SaaS Landing Page

1. **Scaffold:** Next.js App Router (or Astro for content-heavy) + Tailwind v4 (`@theme`) + Motion + Lenis. Add Context7 MCP so Claude codes against current APIs.
2. **Positioning first:** Fill `.agents/product-marketing.md` (ICP, positioning, one conversion goal). Run coreyhaines31 `copywriting` for hero/value-prop/CTA copy — *copy before pixels*.
3. **Direction:** Run Hallmark in **`study`** mode on 2–3 reference sites (via Firecrawl MCP) to extract design DNA; commit your `brand-artdirection` tokens. Take one deliberate aesthetic risk.
4. **Tokens:** Generate the OKLCH `@theme` with ilikescience/design-tokens-skill; lock "never hardcode hex."
5. **Build macrostructure:** Hallmark **build** with a non-default section sequence; drop in luukalleman components where editorial-luxe fits.
6. **Motion pass:** freshtechbro `gsap-scrolltrigger` + Lenis (ticker-synced) for scroll reveals/pinning; iart-ai `shader-glsl` only if a generative hero is warranted; gate every animation through emilkowalski (≤300ms UI, custom easing, reduced-motion).
7. **Critique loop (the differentiator):** Run `screenshot-critique-loop` + designer-skills `design-review` → Claude screenshots at 1920/1024/390, grades hierarchy/tokens/anti-slop, writes `DESIGN_REVIEW.md`, fixes top issues, repeats 2–4×.
8. **Objective quality gates (must pass before ship):**
   - **Lighthouse ≥ 95** performance/best-practices/SEO.
   - **LCP < 2.5s**, **CLS < 0.1**, **INP < 200ms** (Chrome DevTools MCP / web-quality-skills).
   - **Contrast ≥ 4.5:1** body / 3:1 large text (axe-core via Lastest or web-quality-skills).
   - **`prefers-reduced-motion`** path verified (all scroll/parallax/3D degrade gracefully).
   - **CTA above fold** at 1440 and 375; single conversion goal; no competing nav.
   - **Anti-slop gate = PASS** (no banned patterns; passes your `lp-antislop-gate`).
9. **Ship:** Deploy preview (Vercel MCP), run addyosmani orchestrator full-site audit, then promote.

## Recommendations
- **Stage 1 (this week):** Install the foundation + Hallmark + designer-skills `design-review` + Playwright MCP + addyosmani/web-quality-skills. Author `brand-artdirection` and `lp-antislop-gate` first — they compound with everything else.
- **Stage 2:** Add the motion layer (freshtechbro sub-plugins you need + emilkowalski) and coreyhaines31/marketingskills. Add iart-ai/webgl-animation-skills only if your brand calls for generative heroes.
- **Stage 3:** Add luukalleman (if editorial-luxe) and Evilander/claude-design-mcp for variant exploration. Author `social-proof-craft` and `screenshot-critique-loop`.
- **Disable for LP work:** chart/table/data-viz skills (antvis, tufte, chart-doctor, tanstack-table) and default shadcn skills for hero/marketing sections.
- **Thresholds that change the plan:** If Lighthouse < 90 or CLS > 0.1 after the motion pass, cut WebGL/parallax before anything else. If the `study`-mode output looks confusable with a generic template at thumbnail scale, the anti-slop gate is failing — tighten `lp-antislop-gate` and take a bigger art-direction risk.

## Caveats
- **Star counts vary wildly and aggregators disagree.** Hallmark is genuinely large (~19.5k stars per Trendshift) and coreyhaines31/marketingskills too (~42.5k), but several "elite"-sounding repos have near-zero adoption (the `/awwwards` skill ~1 star, ume0207 0 stars/paywalled, luukalleman single-commit/21 stars). I've flagged live-vs-hyped conflicts. Judge by SKILL.md substance, not directory marketing.
- **Freshness risk:** freshtechbro's last documented update was ~Nov 2025; verify commits before relying on it. Single-commit repos (luukalleman, ume0207, `/awwwards`) may not track library changes.
- **Security:** SKILL.md files can run scripts. Review any skill with a `scripts/` folder before enabling, especially lesser-known repos.
- **No skill reaches your bar alone.** Public skills set a "senior-looking" floor; the agency-caliber jump comes from your art-direction judgment, the screenshot-critique loop, and the custom skills above. Treat this as an assembled pipeline, not a single install.
- **Scope discipline:** Many "landing page" skills in registries are conversion-copy or single-HTML generators, not craft/art-direction. I prioritized craft-and-motion skills matching your LANDING-PAGE-ONLY, expert-level constraint and excluded product-UI/dashboard/full-stack skills.