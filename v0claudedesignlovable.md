# Binding v0, Lovable, and Claude Design to One Design System: The Adherence Report

**Bottom line:** Your architecture instinct is mostly right, but three of the brief's "[V] verified" claims are wrong or unverifiable — most importantly, almost every specific claim about *how* Claude Design works is NOT in Anthropic's own documentation, so treat Claude Design as an exploration tool, not a production adherence path. Build your source of truth as a shadcn `registry:base` augmented with Pandya-style prose specs and a CI token-audit, feed it to v0 via Design Systems 2.0 (the one tool whose stated contract is refusal), and kill the three-generators plan (H5) — the evidence says one strong generator plus a real evaluation loop wins.

## TL;DR
- **The source of truth should be a versioned `registry:base` (shadcn) plus a `specs/` prose layer and a CI token-audit script** — the only combination that is portable across all three tools, machine-verifiable, and that addresses the one failure mode (composition intent) no token file solves. v0's Design Systems 2.0 is the strongest *native* binding because its stated contract is refusal; Lovable's real enforcement is Enterprise-only; Claude Design's enforcement mechanism is undocumented and must not be trusted for production.
- **H5 is effectively dead; H1 and H3 are supported; H2's mechanism is misattributed; H4 is unsound as a gate.** Best-of-N literature plus the near-total absence of a reliable design judge both argue for one generator + a strong eval loop over three-generators-and-pick. Machine-readable binding beats prose (H1). v0's refusal contract is real and the hardest native enforcement (H3). Pandya's 418→0 result is delivered by the *closed token set + audit script*, not by three-layer indirection (H2 misattributed).
- **Your size/radius metric (H4) is unsound as a primary gate.** No one has published computed-style *counts* as a coherence proxy; it is necessary-not-sufficient and trivially gameable, and your dense app should expect a materially higher ceiling than your six-homepage marketing sample. Keep it as a cheap CI tripwire, not a ship gate. Gate on `token-audit = 0` instead.

---

## 1 · CORRECTIONS — What in §2 is wrong, stale, or misleading (lead section)

**C-A. The single most important correction: nearly every specific claim about Claude Design's internals is NOT documented by Anthropic. Several of your [V] and [P] tags are unearned.**
- Anthropic's own Help Center ("Get started with Claude Design," dated 30 Jun 2026; "Set up your design system in Claude Design," dated 17 Jun 2026; and the Admin guide) documents import *sources* — "a GitHub repo, design files, raw uploads, or your local codebase" — but gives **no named file-format list**. The strings `tokens.json`, `preview.js`, `registry.json`, `design-system-spec.json`, and `DESIGN.md` appear **nowhere** in Anthropic documentation [DOC]. Those names come only from third-party blogs (mikekwal.com, VoltAgent's GitHub `awesome-claude-design`, aiforanything.io). Your §2 lines "[P] It reads tokens.json, a Tailwind config, or a Storybook preview.js" and the "`design-system-spec.json` manifest / `design-system.md`" recommendation are **practitioner folklore, not Anthropic docs** — retag them [INFERRED/community], not [P]-as-authoritative.
- Your line "[V] Checks its own output against the imported system and corrects BEFORE display" is verbatim-true as a *claim*: Anthropic writes "Claude builds with your real design system components, checks its own output against your design system, and makes corrections before you see them" [DOC]. But **Anthropic never says how.** There is no statement that it is a deterministic validator vs. model self-critique. Your **A-7 must be reclassified from Class A (searchable) to Class C (only testable)** — the mechanism is not public. Third-party outlets (VentureBeat) paraphrase it as "auto-corrects," which is journalistic interpretation, not documented behavior.
- The admin "lock one approved system org-wide" claim is real but narrower than implied. Anthropic's Admin guide says the "Claude Design Admin" permission (Enterprise, via custom roles) governs exactly three actions — **publish, set-as-org-default, and delete** — while "Everyone else can still create, edit, and use any published design system" [DOC]. The Get Started page's looser phrase "lock down edits" contradicts the authoritative Admin-guide permission list. Do not assume *editing* is locked.
- Launch dates check out: Claude Design launched **17 Apr 2026** (Anthropic Labs) and the design-system-import update shipped **17 Jun 2026** [DOC]. The June feature is ~7 weeks old and still labeled beta.
- **A nuance you had right:** Claude Design "shares one usage pool with chat, Cowork and Claude Code" is now explicit ("All Claude Design activity now counts toward your plan's shared limits") and is **default OFF for Enterprise** [DOC].

**C-B. Lovable: "No native file locking. Protection is verbal only" is WRONG.** Lovable's own docs describe a real, automated enforcement layer on Enterprise design systems: an **adherence scanner** that flags "Raw color literals," "One-off values that bypass the design system's tokens or scale," "Inline styles," and "Local component implementations for things that should come from the design system," and then "**automatically retries to correct them before finishing the generation**" [DOC]. It also runs a silent **setup verification** pass (billed at zero credits). This is materially stronger than "verbal only" — your §2 undersells Lovable Enterprise.

**C-C. Lovable design systems ARE versioned.** A widely-cited practitioner blog (vanbeaumond.nl) claims "No versioning (yet)." That is **stale/contradicted** by Lovable's official docs: "Every release bumps the version. Connected projects record the version they were last attached at, and an **Update available** prompt appears in the chat" [DOC]. Trust the docs.

**C-D. v0 Design Mode no longer reliably writes back to source — a fresh regression.** Your A-2 assumes Design Mode edits persist. v0's docs say edits "are committed as a new version… diffable, reviewable, and revertable" and are "Tailwind-aware" [DOC]. **But** two Vercel Community threads — "Design Mode Regression: Direct Edits No Longer Apply to Source Files?" and "How to save and persist edits in v0 design mode" — report that current Design Mode captures a **JSON diff + screenshot and sends them to the model** rather than writing classes directly, and that changes sometimes don't persist [OBSERVED, community, <3 months]. Net: Design Mode is now a *prompt-generation* surface, not a deterministic source writer. This changes A-2's answer.

**C-E. The v0 `<vercel_knowledge_base>` in the leaked prompt is NOT your Knowledge Base.** The leaked line "v0 has a `<vercel_knowledge_base>` with verified question-answer pairs that take precedence" refers to v0's **own internal domain-knowledge store about the Vercel ecosystem**, not user project context [OBSERVED, leaked prompt, 2-fly-4-ai/V0-system-prompt]. Don't conflate the two when reasoning about A-1 precedence.

**C-F. Minor confirmations:** v0's default is a Next.js + shadcn/ui + Tailwind starter that a design-system skill *replaces* via `v0.json`'s `starter` block [DOC]. Claude Code is usable from Claude Design via an MCP server (`claude mcp add --scope user --transport http claude-design https://api.anthropic.com/v1/design/mcp`) [DOC] — a more specific fact than your §2 line.

---

## 2 · HYPOTHESIS VERDICTS

**H1 — A hosted machine-readable system beats prose of equal information content. → SUPPORTED (moderate strength).**
The strongest direct evidence is v0's own architecture: Design Systems 2.0 stores a `v0.json` with `referenceWorkspace.sources` (read-only GitHub repos, max 3) and a starter, and its contract is "If a component, prop, or token cannot be verified from the sources, v0 should not use it" [DOC]. A refusal contract can only operate against a machine-checkable source; prose gives nothing to check against. Lovable independently reaches the same conclusion — it renders its `design-system.json` schema into machine-readable rules **and** keeps a hand-authored `system.md` for what the schema can't infer. The Pandya case is the cleanest quantitative point: a closed token set + audit took 418 hardcoded values to 0. Caveat: no published head-to-head isolates "same information, prose vs. manifest," so this is a synthesis, not a benchmark. **Do not drop the registry layer.**

**H2 — Three-layer token indirection structurally prevents fabrication better than a flat token set. → REFUTED as stated; the mechanism is real but misattributed.**
Read Hardik Pandya's own text ("Expose your design system to LLMs," hvpandya.com) carefully. Fabrication is prevented by two things: (1) a **closed token layer** ("The AI can't pick the wrong blue because there's only `var(--color-link)`") and (2) the **audit script**, which per Pandya "Returns exit code 1 if any errors found (CI-ready)… If the LLM writes `color: #2563EB`, the script says 'use `var(--color-link)`.' Runs in CI. Zero violations required." The three-layer indirection (upstream `--ds-*` → alias `--color-*` with fallback → components use only the alias) buys **maintainability and resilience** — "If the design system renames a token upstream, you update one alias," and the fallback "keeps the project running" if upstream is unreachable. It does **not** add fabrication resistance over a flat-but-closed token set consumed under the same audit. The audit script is the load-bearing wall; the indirection does drift/theming work. Keep the indirection for its real benefits, but don't credit it for adherence.

**H3 — v0's refusal contract enforces harder than Lovable's KB or Claude Design's import. → SUPPORTED (vs. Claude Design; QUALIFIED vs. Lovable Enterprise).**
v0's stated contract is refusal, anchored to a starter app that *replaces* the default scaffold plus up-to-three read-only reference repos it can inspect — the model is grounded in real source [DOC]. Claude Design's "checks and corrects" has **no documented mechanism**, is beta, and carries a known "import is only as good as its source" caveat [DOC]. So v0 > Claude Design on documented enforcement is well-supported. **However**, vs. **Lovable Enterprise** the gap narrows: Lovable's adherence scanner + auto-retry + zero-credit setup verification is a concrete, documented enforcement loop. Best characterization: v0 (refusal contract, verifiable source) ≈ Lovable Enterprise (scan + retry) >> Lovable non-Enterprise (prose KB only) > Claude Design (undocumented). H3 is "undertested" exactly as you suspected — settle it with C-1.

**H4 — Distinct-font-size / distinct-radius counts are a valid coherence proxy (band 11–16 sizes, 5–8 radii). → UNDETERMINED, leaning UNSOUND as a primary gate.**
No published work validates computed-style *counts* as a design-coherence metric. The closest real tool, Aalto Interface Metrics (AIM, Oulasvirta et al., UIST 2018), measures colorfulness, visual clutter, symmetry, grid quality, and color variability — not "number of distinct font sizes." UIClip (Wu, Peng, Li, Swearngin, Bigham & Nichols, UIST '24, DOI 10.1145/3654777.3676408) learns quality from "over 2.3 million UI screenshots… paired with natural language text" plus ratings from **12 human designers**, again not from style-token counts. Your metric is **necessary-not-sufficient** (a coherent system will have bounded counts, but bounded counts don't imply coherence — you can hit 12 sizes and still be ugly and mis-composed) and **trivially gameable** (snap every value to the nearest scale step and the count collapses while the design is unchanged or worse). Keep it as a cheap CI tripwire, not a ship gate. See D-4 for the dense-app ceiling.

**H5 — Three generators + selection beats one generator + strong eval loop at equal effort. → REFUTED (the confident kill you asked for).**
Two independent bodies of evidence point the same way. (1) **Best-of-N shows diminishing returns and, with a strong generator, converges at small N.** Per "Linking Process to Outcome: Conditional Reward Modeling for LLM Reasoning" (arXiv:2509.26578): "with a strong generator (Llama-3.1-8B-Instruct), all methods converge at small N and do not improve further, whereas with a weaker generator (MetaMath-Mistral-7B), all methods exhibit increasing BoN performance as N increases… The stronger LLM generator LLaMA-3.1-8B-Instruct achieves high Pass@N even for small N, leading to early convergence." KL divergence from the base policy grows like log(n)−(n−1)/n, so larger N increasingly over-optimizes toward whatever the selector rewards (reward hacking). Frontier UI generators (v0 Max, Claude, Lovable's agent) are the strong-generator regime. (2) **Selection needs a reliable judge, and for design there isn't one.** Zero-shot VLMs perform "close to chance" at picking the better of two UIs (reported for UIClip/BetterApp in PerceptUI, arXiv:2606.05697: "zero-shot LVLMs perform close to chance, while UIClip variants benefit substantially from UI-specific training data"), and per Deshpande et al., "Pairwise or Pointwise?" (arXiv:2504.14716), "pairwise preferences flip in 35% of cases when a distractor feature is introduced, compared to only 9% for absolute scores." So three-generators-and-pick spends 3× generation budget to feed a selector that is near-chance on exactly the axis you care about. **Cut to one primary generator and reinvest in a constrained eval loop** (token-audit + a11y + visual-regression give objective pass/fail).

**H6 — Splicing regions from multiple outputs destroys coherence; whole-output selection is strictly correct. → UNDETERMINED, but "strictly" is too strong.**
There is no adherence benchmark on compositing, so no hard evidence either way. Counter-evidence in principle: if all outputs are generated *against the same bound registry*, spliced regions inherit the same tokens and components, removing the usual incoherence cause (divergent fabricated values) — the Storybook-MCP "self-healing loop" and the shadcn registry model both assume component-level reuse and composition, not whole-page atomicity. The real risk in splicing is **layout/spacing seams and duplicated state logic**, not token drift. Whole-output selection is *safer by default*, but with a strongly bound system, component-level composition is legitimate and is how design systems are meant to be used. Don't hard-code "never splice."

---

## 3 · THE ARCHITECTURE DECISION

**Recommended source of truth: a shadcn `registry:base` (`extends: none`) as the machine-readable core, wrapped by a Pandya-style `specs/` prose layer and a CI token-audit script.** Runner-up: **DTCG tokens compiled by Style Dictionary v4 / Terrazzo.**

**Why registry:base wins for your case (dense product UI, three heterogeneous consumers, small team, months-long):**
- **Cross-tool portability is decisive.** A `registry:base` is the *only* format natively consumed by all three target surfaces plus your human devs: v0 ("Open in v0" and the legacy registry path both accept it; Design Systems 2.0 can point `referenceWorkspace.sources` at the repo that holds it), shadcn CLI (`npx shadcn add`), and MCP clients (Cursor/Windsurf/Claude Code via `registry:mcp`). `registry-item.json` carries `cssVars` (theme/light/dark), a `css` block for arbitrary layers/utilities, `dependencies`/`registryDependencies`, a font config, and `files` with `target` paths — enough to express your whole system; `extends:"none"` gives a fully independent base rather than inheriting shadcn defaults, which is exactly how you escape the "unmodified Tailwind defaults" trap you measured in Peec/Profound [DOC].
- **It is machine-verifiable**, satisfying H1 and letting v0's refusal contract actually bite.
- **Five architectures ranked (adherence / setup cost / maintenance / portability / four-failure-mode resistance):**
  1. **registry:base + specs + audit** — adherence: high; setup: medium (1–2 days); maintenance: low; portability: highest; resists (i) fabrication [audit], (ii) cross-session drift [specs read each session], (iii) in-session drift [closed tokens], and — via the specs layer only — (iv) composition intent.
  2. **DTCG + Style Dictionary v4 / Terrazzo** — adherence high for *tokens*; portability high (compiles to Tailwind v4 theme, CSS vars, native platforms); but it is a **token pipeline, not a component/composition contract** — nothing for failure mode (iv), and no tool treats a raw DTCG file as a "design system import." Terrazzo is the only tool supporting the full DTCG format and ships a Tailwind v4 plugin. Best if you go multi-platform.
  3. **Spec files + three-layer indirection (Pandya)** — best on failure mode (iv) and drift, but a *convention over a codebase*, not a distributable artifact the tools ingest natively; use it *alongside* the registry.
  4. **Storybook MCP** — excellent for engineer/agent consumption and a real self-healing test loop, but the Storybook team's own RFC admits early manifest generation was "not accurate… not consistent… not exhaustive," slow (26 min wall time) and costly; doesn't feed v0/Lovable/Claude Design imports natively. Add later as the MCP surface for Claude Code.
  5. **llms.txt / llms-full.txt + mcpdoc** — cheapest, but a *documentation* surface with zero enforcement; supplement only.

**Why the runner-up lost:** DTCG/Style Dictionary is a superb *token* source of truth but not a *component/composition* source of truth, and none of your three generators treats a raw DTCG file as a first-class design-system import. You'd still need a registry or specs layer on top, so it collapses into "part of the registry pipeline," not a competing whole.

**Migration cost if you chose wrong:** Low-to-moderate and mostly one-directional. A `registry:base` is generated from your components + a `tokens.css`; if you later decide DTCG is the true root, Style Dictionary/Terrazzo can *emit* the `cssVars` your registry consumes, so DTCG slots *underneath* the registry without a rewrite (~2–4 days). If you wrongly bet on Lovable Enterprise's in-app `.lovable/design-system.json` as the root, migration is worse — that schema is Lovable-proprietary and React-only, and extracting it back into a portable registry is manual (~1–2 weeks). **Never make a vendor's in-app schema your root. Keep the root in your own Git repo as a registry.**

---

## 4 · PER-TOOL PLAYBOOK

### v0 (Vercel) — ROLE: primary production generator for the dense product app.
**Setup (ordered, each with a verification step):**
1. Put your `registry:base` + components in a GitHub repo. *Verify:* `npx shadcn build` emits `/r/{name}.json`; open one and confirm `cssVars` + `extends:"none"`.
2. Create a Design Systems 2.0 skill: Design Systems page → import → add the GitHub repo **and** at least one real consumer app (docs call the consumer app "often the most valuable source"). *Verify:* review the auto-generated **starter** app (tokens, providers, fonts, global styles) before approving — a wrong starter poisons every future chat.
3. Add `NPM_TOKEN` as a Development shared env var if the package is private (needs ≥ Developer role), or attach a `.tgz`. *Verify:* the import chat installs the package without error.
4. Set the skill as **team default** (owners only) so new chats bind automatically. *Verify:* open a new chat; confirm the skill chip is attached by default.
5. For programmatic runs, use the Platform SDK with `lockAllFiles: true` on repo/zip import, or `locked: true` per file, to make tokens/config immutable context. *Verify:* attempt an API edit to a locked file; it must be refused. (SDK-only; the web UI has no equivalent.)

**Assigned role:** first-draft and iteration of dense screens (dashboards, prompt tables, model breakdowns, provenance screen). **Must NOT be used for:** deterministic source write-back via Design Mode (regressed, C-D); final accessibility sign-off; virtualized 10k-row tables, chart internals, focus-trap/roving-tabindex widgets, animation choreography — hand-code those.
**Early-warning signs binding broke:** off-token hex in generated `className`; a component v0 "invented" that isn't in your registry; the starter silently reverting to plain shadcn defaults after a skill update.
**<30-min proof test:** In a fresh chat with the skill attached, prompt "build a settings page with a danger-zone card and a data table." Grep the output for hex/rgb literals and for any `className` not resolving to your tokens; count non-system component names. Zero off-token values = binding holds.

### Lovable — ROLE: marketing site + secondary/experiment surface. Enterprise only if you commit.
**Setup (ordered):**
1. Seed `src/index.css` (HSL CSS custom properties) and `tailwind.config.ts` **first**, before any UI generation — Lovable's token discovery is mechanical and reads **only top-level styling files**; "Component-local stylesheets buried deeper in the tree are not treated as the token source." *Verify:* ask Lovable to list discovered tokens; confirm your palette appears.
2. Fill **Project Knowledge** (10,000-char limit) and **Workspace Knowledge** with composition rules and "DO NOT use direct colors" guardrails. *Verify:* run a prompt that would tempt a raw color; confirm it themes instead.
3. If Enterprise: create a **design system project** (its own project), release it (bumps version; generates `.lovable/design-system.json` + `rules/*.md` + hand-authored `system.md`), then **attach** it to the marketing project (file-copy attach into `src/design-system/<slug>/`). *Verify:* the silent setup-verification pass completes and the adherence scanner is active.
4. Use **Chat mode** for planning (no code changes) and "Diff & Select" to scope edits. *Verify:* diffs touch only intended files.

**Assigned role:** marketing pages, landing experiments, onboarding flows. **Must NOT be used for:** the dense product app's virtualized tables/charts natively; non-React design systems (React-only); as the *root* of your design system (keep the registry in Git). **Ceiling:** non-Enterprise gives prose-only guardrails (Knowledge + system prompt), which drifts; Enterprise adds real scan+retry but is React-only with a proprietary schema.
**Early-warning signs:** raw `bg-white`/`text-black` in output; a second design system silently not attaching (a project connects to **at most one**); TanStack scaffold + Tailwind v3/v4 conflict on new-from-design-system projects (a documented known limitation).
**<30-min proof test:** After seeding tokens, prompt a card + form + table; grep for `bg-white`/`text-black`/raw hex. On Enterprise, deliberately introduce a raw color via prompt and confirm the adherence scanner auto-retries to a token.

### Claude Design — ROLE: exploration and stakeholder prototyping ONLY. Never a production adherence path (until the mechanism is documented and tested).
**Setup (ordered):**
1. From Claude Code, run `/design-sync` to pull your real design system (or import the GitHub repo in a new Claude Design project). *Verify:* generated canvas uses your components by name.
2. If Enterprise, have an admin **publish** one system and **set org default** so projects inherit it (this locks publish/default/delete, not editing). *Verify:* a new project auto-inherits brand without upload.
3. For handoff, use "Handoff to Claude Code" / the design MCP server. *Verify via the C-3 diff test.*

**Assigned role:** rapid divergent exploration ("show me 3 layouts"), decks, stakeholder-facing prototypes. **Must NOT be used for:** anything you intend to ship without a Claude Code diff review; anything depending on the undocumented self-correction being reliable; token-burn-sensitive work. Per PCWorld's Ben Patterson ("I tried Claude Design for half an hour. I'm already locked out for a week"), "it took Claude Design roughly 25 minutes to complete three variations of its AI token-explainer prototype… I'd already blown through 80 percent of my weekly Claude Design allowance" — and it now draws from your **shared** chat/Code/Cowork pool.
**Early-warning signs:** handoff produces lookalike markup with fresh class names instead of your imports; inline comments silently dropped (a documented beta bug).
**<30-min proof test:** run C-3.

---

## 5 · THE EXPERIMENT PACK (Class C, ordered by information-per-hour)

**Confirmation for all C-items:** No public benchmark measures design-system adherence *under constraint* across these tools — every published comparison tests unconstrained generation. These must be run.

**C-1 · THE ADHERENCE BENCHMARK (run first; ~50 min; highest info/hour).**
*Setup:* one `registry:base` + `specs/` + a fixed brief ("build a billing settings page: header, plan card, usage table, danger zone") + fixed acceptance criteria. Bind it in v0 (skill), Lovable (seeded tokens + KB; Enterprise if available), Claude Design (design-sync).
*Procedure:* one generation each, no follow-ups. Run the same audit on all three outputs.
*Metric (improved from your proposal):* Don't just count off-token values — that rewards a tool that emits *fewer* elements. Compute an **Adherence Rate = (styled properties resolving to a system token) / (total styled properties)**, plus four normalized-per-100-elements sub-scores: off-token colors, off-scale font-sizes, off-scale radii, non-system components. Add a **composition score** (manual, 0–3) for spacing-scale and component-selection correctness, because tokens can be perfect while composition is wrong (failure mode iv). Report Adherence Rate + composition, not a single number.
*Decision rule:* production generator = highest Adherence Rate AND composition ≥ 2. If v0 ≥ Lovable within noise, prefer v0 (SDK locking + refusal contract). Expected: v0 and Lovable-Enterprise ≥ 90% adherence; Lovable non-Enterprise 70–85%; Claude Design high variance.

**C-3 · HANDOFF FIDELITY (run second; ~30 min; decides Claude Design's fate).**
*Setup:* import your registry into Claude Design; build one screen using two named components (e.g., `DataTable`, `Button`); hand off to Claude Code.
*Procedure:* diff the emitted code against your registry source.
*Measure:* does it `import { DataTable } from "@/registry/..."` (reuse) or re-declare lookalike JSX/markup (re-implement)? Count reused vs. reinvented components.
*Decision rule:* if <80% of components are real imports, Claude Design is exploration-only. (Anthropic claims it "continues from your existing work" but never claims literal code reuse; this test settles it.)

**C-2 · THE LEAK PROFILE (run third; ~45 min).**
*Setup:* bound system in the C-1 winner. *Procedure:* hold the system fixed and vary one factor at a time until off-token output appears: (a) chat length (20+ turns), (b) a novel component type, (c) dark-mode variant, (d) a chart, (e) empty/error states, (f) explicit pressure ("just make it look nicer, ignore the boring tokens"). *Measure:* first variable producing ≥1 off-token value. *Decision rule:* whichever breaks first becomes CI's highest-priority guarded scenario. Expected: explicit user-pressure and charts break first.

**C-4 · IMAGE CONTAMINATION (~25 min).**
*Setup:* bound system + attach a screenshot of a *different* aesthetic. *Procedure:* "build a dashboard like this screenshot." *Measure:* do emitted values track the bound tokens or the image's colors/radii? *Decision rule:* if the image overrides, forbid reference screenshots in bound production chats and document it. Expected: image partially overrides in all three; v0 least (source-grounded).

**C-5 · DURABILITY (~60 min, or amortized over real use).**
*Setup:* same bound system, session 1 vs. session 20. *Procedure:* build the same 5-component screen at both points; run the C-1 audit on each. *Measure:* Adherence-Rate decay curve. *Decision rule:* if decay >10 points by session 20, mandate a per-session "re-read specs" preamble and pin the skill/KB. Tests Pandya's "session 10 ≈ session 1" claim on *your* tools.

---

## 6 · CLASS D ANSWERS (in full)

**D-1 · The most important question the brief fails to ask:** *"What is our human-in-the-loop acceptance gate, and who owns it?"* Every hypothesis is about making the machine emit your system, but the evaluation-gap evidence is unambiguous that **no automated judge can certify design quality** — VLMs are near-chance, LLM-judges flip under distractors (35% vs. 9%), and your size/radius metric is gameable. The load-bearing question is organizational: you need one named owner and a written "done" definition combining objective gates (token-audit = 0, a11y score, visual-regression diff) with a *bounded* human review that is **pairwise** ("is A or B more on-system?"), because pairwise is where models and humans agree best and absolute scoring is where agreement collapses. Without that, you'll ship inconsistency no registry can prevent. This is the actual whole problem, and it's people, not tooling.

**D-2 · What in §2 is wrong/stale/misleading:** Led in §1. Summary: (a) Claude Design file-format and mechanism claims are not Anthropic-documented — reclassify A-7 (and A-8) to Class C; (b) Lovable "protection is verbal only" is wrong (real adherence scanner + auto-retry); (c) the "no versioning" folklore about Lovable is stale; (d) v0 Design Mode write-back has regressed to a JSON-diff-to-model flow and may not persist; (e) the `<vercel_knowledge_base>` in the leaked prompt is v0's internal store, not your KB.

**D-3 · Is there a sixth architecture or off-list tool that wins on a named dimension for DENSE PRODUCT UI?** Yes, one, on one dimension: **Subframe**, on **deterministic visual editing of production React with real design-system control**. A two-week hands-on comparison of eight tools (Bolt, Lovable, Polymet, Replit, v0, Onlook, Subframe, Tempo) building a checkout flow concluded Subframe "emerges as the clear winner by providing actual design control with familiar visual editing tools" — precisely v0 Design Mode's current weakness (C-D). Consider Subframe as the *design-editing* surface over your registry for dense screens. None of the others (Magic Patterns, Tempo, Polymet, Figma Make, Google Stitch, Builder.io, Anima, Locofy, Bolt, Replit, Base44) beats the registry-fed v0/Lovable stack on adherence for dense UI; they win mainly on marketing-page speed, which is not your hard problem. Also note **Open Design** (community, local-first, model-flexible, 142 design systems) as a self-hostable alternative if Claude Design lock-in becomes a concern.

**D-4 · Is the size/radius metric sound?** Covered in H4: unsound as a primary gate, fine as a tripwire. **Gaming:** snap all values to scale steps (count drops, quality unchanged); or use one font-size and fake hierarchy with weight/opacity (count looks elite, hierarchy poor). **Is the 11–16 / 5–8 band defensible from six homepages?** No — six marketing homepages is an anecdote, not a distribution, and it conflates "restraint" (a marketing-page virtue) with "coherence." **Dense-app ceiling:** a dense product app legitimately needs more scale steps than a landing page — tables, dense forms, charts, and multiple text densities push you toward roughly **16–24 distinct font sizes and 6–10 radii** before it indicates incoherence, because you have more genuine typographic roles (table cell, column header, KPI number, axis label, tooltip, badge). Basis: your own competitor data shows product-heavy systems trending higher — Peec at 21 sizes/33 radii is genuinely incoherent, but Linear at 16 sizes/14 radii is not, and radius count especially is a weak signal (elevation/pill/card/inset legitimately differ). Recommendation: gate on **token-audit = 0** (objective); treat size/radius counts as a *delta alarm* ("this PR added 4 new radii"), not an absolute threshold.

**D-5 · What bites you in three months that you can't currently see?**
1. **Vendor schema drift.** All three products ship monthly; v0's Design Mode already regressed once. Anything built against a vendor's in-app schema (Lovable `.lovable`, Claude Design's system) will silently change. *Mitigation:* root of truth stays in your Git registry.
2. **Token-billing shock.** v0 moved to token-based billing and users report a monthly sub burning in ~2 days ("Tokens charge makes v0 non-viable as a dev tool," Vercel Community); Claude Design draws from your shared pool and can eat ~80% of a weekly allowance in ~25 minutes. Three-generators-and-pick (H5) would have made this 3× worse. *Mitigation:* single generator + cached starters.
3. **The provenance screen.** Your "why visibility changed" surface is the hardest — dense, data-driven, needing custom accessible widgets (diff views, causal breakdowns) that all three tools will re-implement inconsistently. Budget it as hand-coded from day one.
4. **Registry/Tailwind version skew.** Tailwind v3↔v4 conflicts already surface in Lovable's design-system scaffolding and in shadcn `cssVars` (`tailwind.config` is deprecated in favor of `cssVars.theme` for v4). A mid-project Tailwind bump can desync your registry from all three tools at once.

---

## 7 · THE RESIDUAL — what remains genuinely unknown

**B-2 answer (the failure mode no token file solves):** Correct — tokens/manifests solve fabrication and drift (i–iii); **only written prose specs solve composition intent (iv)**. Minimum viable spec format: Pandya's 8-section per-component template (metadata; overview/when-not-to-use; anatomy; tokens-used; props; states; code example; cross-refs) **plus** a `patterns/` tier (layout rules, spacing-between-sections, component-selection logic like "modal vs. inline message"). That `patterns/` tier is the actual carrier of composition intent; everything else a manifest can encode.

**B-6 answer (the evaluation stack):** Given VLMs are near-chance, assemble an **objective floor + bounded human ceiling**:
- **Objective (CI-gating):** (1) token-audit script (exit 1 on any raw value) — the load-bearing gate; (2) design-token lint (`eslint-plugin-design-tokens` `color-no-hex`; `stylelint-plugin-mozilla` `no-base-design-tokens`; `eslint-plugin-panda` `no-hardcoded-color`; Atlassian's `eslint-plugin-design-system`); (3) accessibility scoring (axe / Storybook a11y addon); (4) visual-regression (Chromatic/Playwright snapshots) for unintended drift; (5) AIM for a coarse clutter/grid-quality signal on marketing pages.
- **Learned signal (advisory):** UIClip score as a *relative* regression check between versions, not an absolute gate.
- **Irreducibly human:** whether composition communicates the right hierarchy and "feels" on-brand — run as **pairwise**, never absolute scoring.

| Open question | Cheapest test | Est. cost/time |
|---|---|---|
| Claude Design self-correction: validator or self-critique? (A-7) | Feed a system, prompt a deliberate off-token request; observe whether it's caught deterministically every time or probabilistically | ~20 min, shared-pool |
| Is shadcn `registry.json` a valid Claude Design import, and highest-fidelity? (A-8) | Import the registry repo; check whether it reads `cssVars` or ignores them; compare vs. raw codebase import | ~30 min |
| Does hosted `registry:base` work as a v0 DS 2.0 `referenceWorkspace.source`, and is "Open in v0" == attaching a skill? (A-3) | Point a skill's source at the registry; separately "Open in v0" the same registry; diff adherence | ~40 min |
| v0 Instruction vs. skill vs. project-context precedence + char cap + API persistence (A-1) | Create a saved Instruction conflicting with the skill ("use purple"); observe which wins; test persistence into an API v2 call | ~30 min |
| Lovable KB injection cadence & survival across compaction (A-4) | Fill KB to 10k chars; run a 30-turn session; probe whether early rules hold at turn 30 | ~45 min |
| Lovable Themes panel: which layer it writes (A-5) | Change a theme; diff `index.css` vs. `tailwind.config.ts` | ~15 min |
| Lovable public-repo connect: copy vs. live reference (A-6) | Connect a public repo; change upstream; see if Lovable reflects it | ~25 min + wait |
| Composition-intent transfer: min viable spec format (B-2) | A/B the same build with vs. without `specs/patterns/*.md`; score composition | ~40 min |

**A-9 (pricing, dated ~Jun–Aug 2026):** v0 — Free ($0, ~$5 credits), Premium $20/mo, Team $30/user/mo, Business $100/user/mo, Enterprise custom; token-based usage across v0 Max/Mini/Auto. Claude — Free $0, Pro $20/mo ($17 annual), Max $100 and $200/mo, Team $25/seat (Standard, $20 annual) and $125/seat (Premium, $100 annual; includes Claude Code), Enterprise from ~$20/seat + API. Claude Design has no separate allowance — it burns the shared pool; large codebases and many iterations burn it fastest. Lovable — credit-based, unlimited workspace members on every plan; Enterprise is quote-only (a practitioner integrator, vanbeaumond.nl, quotes €3,000–€20,000+ for setup services — that is *his* fee, not Lovable's license). For a 2–5 person team, Lovable Enterprise real cost is not publicly listed and must be obtained by request.

---

## 8 · IMPLEMENTATION KIT

### Day 1 / Week 1 / Month 1
- **Day 1:** Stand up the Git repo with `registry-item.json` (`extends:"none"`), a `tokens.css` (three-layer), and the token-audit script in CI. Run Pandya's six-step bootstrap prompt in Claude Code to generate `specs/`.
- **Week 1:** Build the v0 Design Systems 2.0 skill from that repo + a real consumer app; set team default; seed Lovable `index.css` + `tailwind.config.ts` + Knowledge. Run C-1 and C-3.
- **Month 1:** Hand-code the provenance screen and the virtualized table/chart widgets; wire visual-regression + a11y gates; run C-2/C-5 to set CI's guarded scenarios; decide Claude Design's fate from C-3.

### `v0.json` (design-system skill) skeleton
```json
{
  "version": 1,
  "referenceWorkspace": {
    "sources": [
      { "id": "github-repo:acme/ds:main", "type": "github-repo",
        "repo": { "org": "acme", "name": "ds" }, "ref": "main",
        "mountPath": "/vercel/share/v0-reference-workspace-sources/acme/ds/main" }
    ]
  },
  "environment": { "providers": [ { "type": "shared-env-vars", "ids": ["<NPM_TOKEN_id>"] } ] },
  "starter": { "source": "skill-directory", "path": "assets/starter" }
}
```

### `registry-item.json` (independent base) skeleton
```json
{
  "$schema": "https://ui.shadcn.com/schema/registry-item.json",
  "name": "geo-base", "type": "registry:base", "extends": "none",
  "config": { "style": "geo", "iconLibrary": "lucide", "tailwind": { "baseColor": "neutral" } },
  "dependencies": ["tailwind-merge","clsx","tw-animate-css","lucide-react"],
  "registryDependencies": ["utils","font-inter"],
  "cssVars": {
    "theme": { "font-sans": "Inter, sans-serif", "radius": "0.5rem" },
    "light": { "background": "oklch(1 0 0)", "foreground": "oklch(0.15 0 0)",
               "primary": "oklch(0.21 0.006 285.885)", "color-link": "oklch(0.55 0.15 250)" },
    "dark":  { "background": "oklch(0.15 0 0)", "foreground": "oklch(0.98 0 0)" }
  },
  "css": { "@layer base": { "*": { "@apply border-border": {} },
           "body": { "@apply bg-background text-foreground": {} } }
}
```

### Lovable-optimized `src/index.css` (three-layer, HSL)
```css
:root {
  /* Layer 1: upstream primitives */
  --ds-blue-600: 250 60% 55%;
  /* Layer 2: semantic aliases w/ fallback */
  --color-link: var(--ds-blue-600, 250 60% 55%);
  --background: 0 0% 100%; --foreground: 0 0% 9%;
  --radius: 0.5rem;
}
.dark { --background: 0 0% 9%; --foreground: 0 0% 98%; }
```
(`tailwind.config.ts` maps `colors.link: "hsl(var(--color-link))"` etc., per Lovable's "HSL in index.css consumed via tailwind.config.ts" convention.)

### CI token-audit gate (concept)
```bash
node scripts/token-audit.js   # exit 1 if any hex/rgb/oklch-literal or raw px found
npx eslint --rule 'design-tokens/color-no-hex: error' 'src/**/*.{ts,tsx,css}'
```

### Adherence Rubric schema (for the C-1 spreadsheet)
Columns: `tool | screen | styled_props_total | props_on_token | adherence_rate | off_token_colors_/100 | off_scale_sizes_/100 | off_scale_radii_/100 | non_system_components_/100 | composition_score_0_3 | pass(bool)`. Pass = `adherence_rate ≥ 0.90 AND composition_score ≥ 2`.

### Adherence Contract (pin this one-pager)
> 1. The Git `registry:base` is the ONLY source of truth. No vendor in-app schema is authoritative.
> 2. Every color, spacing, radius, font-size in shipped code MUST resolve to a token. CI enforces `token-audit = 0`.
> 3. Composition rules live in `specs/patterns/`. Read them before building; they are re-read every AI session.
> 4. One primary generator (v0). No three-generators-and-pick.
> 5. No reference screenshots in bound production chats (image can override the system).
> 6. Claude Design is exploration-only until C-3 passes ≥80% real-import reuse.
> 7. The human gate is pairwise ("A or B more on-system?"), owned by [NAME]. Objective gates never replace it; they precede it.

---

*Every product claim is dated; Claude Design, Lovable, and v0 all ship monthly — re-verify anything here after ~1 Nov 2026. Primary sources leaned on: v0 Docs (Design Systems 2.0, Design Mode, Instructions, Lock Files); Lovable Docs (Design systems, Knowledge); Anthropic Help Center (Get started / Set up / Admin guide for Claude Design); shadcn/ui registry docs; Pandya "Expose your design system to LLMs" (hvpandya.com); UIClip (UIST '24) and PerceptUI (arXiv:2606.05697); BoN papers arXiv:2509.26578 and the KL analysis; Deshpande et al. arXiv:2504.14716; AIM (Aalto). Aggregator/listicle sources were used only for corroboration of pricing and never as the basis of a conclusion.*