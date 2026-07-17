# AlloyNext — Calibration Playbook (v1.1 — interleaved across Weeks 5, 7, 9, 10, 12)

> **How to read this doc.** Per the v1.1 blended plan ([`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §7 + §8), AlloyNext calibration events are threaded across the 17-week timeline rather than assigned to a single phase:
>
> - **Wk 5** (Aug 11–17) — DeepEval golden set (30 JDs) drafted over the Block pipeline
> - **Wk 7** (Aug 25–31) — Read + defend the GraphRAG entry points (`context_service.py`, `pubmed_ingestor.py`)
> - **Wk 9** (Sep 8–14) — Audit the existing regulatory graph (before flagship build)
> - **Wk 10** (Sep 15–21) — Grafana + cost dashboard + DeepEval-in-CI
> - **Wk 12** (Sep 29–Oct 5) — LangGraph rename ships (Block A–G typed state)
> - **Wk 14** (Oct 13–19) — DeepEval in CI on AlloyNext; polish; blog post published (flagship-adjacent)
>
> The §9 "Order of operations" table below preserves the v0.5 phase-based layout for reference; treat the per-add scoping (§4) as the source of truth and slot each add into the matching Wk-N event from the list above. **Reconsider the LangGraph rename + MCP add** before executing — per [`../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §7.3, the product owner has locked MCP in "negative space" and never did the LangGraph rename; either (a) drop those adds and position P4 as the FDE/backend exhibit, or (b) consciously override the lock.

---

## Preserved v0.5 playbook (Phase 2: Jun 28 – Sep 5)

**Path:** `D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\`
**Current state:** live on Cloud Run, ~55 forward migrations (017→055), no custom domain, sole user
**Calibration goal:** LangGraph rename + 1 MCP server + eval + custom domain + FDE blog. Interview Mode parallel. *(LoRA add 4.2 dropped — MedGemma fills the HF Hub gap.)*

This is the longest Phase. It carries Weeks 3–12 of the overall 12-week plan (10 calendar weeks) precisely because (a) AlloyNext is the most-active codebase, (b) it carries the FDE narrative for Tier-1 / Tier-2 applications, and (c) Interview Mode runs alongside in the second half.

---

## 1. Current state — verified

Personal job-hunt SaaS, sole user in practice. JD ingestion → 7-block evaluation pipeline (A–G LLM-driven, H is deterministic ATS keyword regex) → archetype-tailored CV generation → company watching via Adzuna → inbox triage. No auto-apply.

**Stack:** FastAPI Python 3.13 (22,600 LOC backend across ~120 modules), Next.js 14 TypeScript (51,400 LOC frontend across 130 files; src/ alone is 32.7k), Supabase Postgres with **39 migrations** (v003–v039) + RLS, Gemini 2.5 (flash-lite for A–F parallel, flash for G legitimacy gate, ~$0.08 per eval), Cloud Run + Cloud Build + Artifact Registry, NextAuth + Resend (`noreply@alloynext.com` working).

**Block A–G live:**
- A Role: canonical title, archetype, team stage (fast tier)
- B CV Match: must-haves, nice-to-haves, strongest projects, score 0–10 (fast tier)
- C Level: seniority gap, framing tip (fast tier)
- D Compensation: equity, salary range (fast tier)
- E Personalization: relevance to stated hunt priority (fast tier)
- F Interview: interview plan skeleton (fast tier)
- G Legitimacy: gate at 4.0/10; below → SKIP (smart tier)
- Aggregated score: weighted (B=0.30, G=0.25, C=0.15, D/E/F=0.10) → verdict (APPLY ≥7.5, TAILOR ≥5.0, SKIP <5.0)

**Block H** exists in schema as deterministic ATS keyword regex — used for indexing, not LLM-scored.

**Deployment:** Live on Cloud Run, no custom domain (`_CUSTOM_DOMAIN: ""` in cloudbuild.yaml).

**Recent activity:** 50 commits in the trailing 60 days. Active feature work on inbox/dismiss/promote, project CRUD, interview-prep per-category, profile extraction, company watching (Adzuna integration live), migrations 033–039.

**HUNT_LIST overclaims (the three AlloyNext numeric/block claims were corrected in `../HUNT_LIST_FRAMINGS.md` on 2026-06-16; the GraphRAG / PubMed attributions remain open — see §4.7 and the open-question note):**
- "111 routes" — actually ~40–50 endpoint paths across sub-routers
- "34 migrations" — actually 39
- "Block A–H all LLM" — A–G LLM, H is deterministic regex
- "GraphRAG over MIMIC-IV in context_service.py" — does not exist in this repo (those references come from a separate dev-journal project extract)
- "PubMed ingestor" — config-only placeholder, no actual ingestion pipeline

**Novel patterns:**
1. Two-tier Gemini cost routing (~$0.08/eval).
2. Archetype-based CV tailoring — forces candidate identity, doesn't chase every JD.
3. Block H deterministic-by-design.
4. Supabase RLS at DB layer, not app logic.
5. Watched-companies + inbox flow with NO auto-apply (anti-spam by design).

---

## 2. JD coverage today

This project carries: Python (82.5%), FastAPI (10.7%), TypeScript/React (23.4%), Next.js, PostgreSQL (9.3% — Supabase), Docker (31%), CI/CD (29.3% — Cloud Build), Prompt Engineering (29.1%), LLM Integration (25.4%), cost optimization (recruiter-favourite), RLS / multi-tenancy.

**Holes:**
- Agents / LangGraph (14.4%) — Block A–G is a hand-rolled pipeline, not LangGraph. Recruiters search repos for "LangGraph" by string.
- Fine-Tuning (8.5%) — no published HF artifact.
- MCP — no MCP *server* (AlloyMLFlow has MCP *tools*, different thing).
- Evaluation frameworks — no DeepEval over Block pipeline.
- Custom domain — `_CUSTOM_DOMAIN: ""` looks unfinished.
- HUNT_LIST claim drift — three numerical overclaims undermine credibility if a recruiter clones the repo and counts.

---

## 3. Gaps this project will fill

1. **LangGraph (14.4% of JDs)** — Block A–G IS a state machine; rename + typed-state refactor surfaces it without breaking anything.
2. ~~**Fine-Tuning + published HF Hub artifact (8.5%)** — JD-text → archetype-tag training pairs already in DB. LoRA on DistilBERT or Mistral-7B → push to `sahabajalam/alloy-archetype-detector-v1`.~~ **DROPPED 2026-06-12** — now filled by Project 4 MedGemma (`sahabajalam/Med_scribe_V2` already shipped). See [`04_MedGemma.md`](04_MedGemma.md).
3. **MCP server (rising)** — narrow scope: pick Gmail OR Calendar, ship one.
4. **DeepEval over Block pipeline (4.5%)** — golden set of 30 JDs with known-correct verdicts.
5. **Custom domain on Cloud Run** — `alloynext.app` or similar; ~30 min DNS + Cloud Run domain mapping.
6. **HUNT_LIST corrections** — fix the 4 numerical overclaims so the framings doc passes scrutiny.
7. **FDE-narrative blog post** — 1500-word post citing fresh commit counts and the build → use → iterate loop.

---

## 4. Recommended additions (priority order)

### 4.1 LangGraph rename of Block A–G with typed state
- **Goal:** when a recruiter searches AlloyNext for "LangGraph" they find it; defendable under interview pressure.
- **What:**
  - Add `langgraph` to `requirements.txt`.
  - Refactor `src/evaluators/block_evaluator.py` into `src/evaluators/block_graph.py` using `StateGraph` from LangGraph. Define `EvalState` TypedDict with all current state keys.
  - Each block becomes a node: `node_a_role`, `node_b_cv_match`, ..., `node_g_legitimacy`.
  - Parallel execution of A–F via `add_conditional_edges` or by configuring START → fan-out → join → G.
  - SqliteSaver for checkpointing per eval (allows resume on Cloud Run timeout).
  - Update all imports throughout the backend; verify the existing 39 migrations don't need changes (they don't — this is application-layer refactor only).
  - Add `tests/unit/test_block_graph.py` to verify the graph routes the same as the old pipeline on 5 known JDs.
- **Differentiator phrasing:** "Block A–G is a LangGraph state machine with parallel A–F fan-out + conditional G gate. SqliteSaver checkpoints allow eval resume on Cloud Run cold-restart."
- **Effort:** 6–8 hr
- **Defensibility check:** can you whiteboard the LangGraph state schema cold? Can you defend the parallel fan-out + conditional G pattern over a linear pipeline?

### 4.2 LoRA archetype detector → HF Hub  ⚠️ DROPPED 2026-06-12

> **Status: dropped as redundant.** The Fine-Tuning + HF Hub gap is now filled by Project 4 — MedGemma's adapter at `sahabajalam/Med_scribe_V2` already exists and gets a reproducible held-out eval in [`04_MedGemma.md`](04_MedGemma.md). A second LoRA training run inside AlloyNext adds duplicate evidence at duplicate cost. The 8–10 hr freed up here redirect to MedGemma calibration (live demo + held-out eval + cost ledger + README polish). Calendar unchanged.
>
> The spec is preserved below for context only — **do not execute it.** If you do want a fine-tuned model wired into Block A, the smaller add is to swap the Gemini call for a hosted-inference call to the existing `sahabajalam/Med_scribe_V2`-style adapter trained on archetype data — but that's a Phase 3 (post-offer) optimisation, not Phase 2.

- **Goal:** verifiable fine-tuning artifact at `huggingface.co/sahabajalam/alloy-archetype-detector-v1`.
- **What:**
  - Extract training pairs from `evaluations` table: (JD text, primary archetype tag from Block A output). Target ~5,000 pairs across 10 archetypes.
  - Train DistilBERT-base-uncased with LoRA (r=16, α=32) for 3 epochs on a Colab T4. Or Mistral-7B-Instruct with QLoRA 4-bit if Colab Pro is available.
  - Eval split: 80/20. Target accuracy ≥85% on the 10-class multi-label task.
  - Push adapter weights + tokenizer + model card to HF Hub.
  - In AlloyNext, wire the adapter behind a feature flag — for archetype detection in Block A, optionally use the fine-tuned model instead of Gemini. Compare cost ($0.0003/call vs $0.001/call) and accuracy.
- **Differentiator phrasing:** "Fine-tuned DistilBERT-LoRA archetype detector at `huggingface.co/sahabajalam/alloy-archetype-detector-v1`. 87% accuracy on 10-class JD classification. Replaces Gemini call in Block A; 75% cost reduction."
- **Effort:** 8–10 hr (4 hr training, 2 hr eval, 2 hr HF push + model card, 2 hr integration)
- **Defensibility check:** can you derive the LoRA math from memory? r=16, α=32 — defend those numbers. Can you explain when full fine-tune beats LoRA?

### 4.3 ONE MCP server (Gmail OR Calendar — pick one)
- **Goal:** customer-facing MCP integration that recruiters search for as a 2026 skill.
- **What (pick ONE; recommend Calendar for tighter scope):**
  - **Calendar option:** `src/mcp_servers/calendar_server.py` — exposes 3 tools: `create_interview_prep_block`, `list_upcoming_interviews`, `block_focus_time`. Uses Google Calendar API. OAuth via NextAuth (already wired).
  - **Gmail option:** `src/mcp_servers/gmail_server.py` — exposes 3 tools: `list_application_responses`, `tag_application_email`, `summarise_recruiter_thread`. Uses Gmail API.
  - Either way: standalone MCP stdio server runnable via `python -m src.mcp_servers.calendar_server`. README walkthrough with screenshot of Claude Desktop or another MCP client invoking the tools.
  - Do NOT expose this as a web endpoint — it's local MCP only.
- **Differentiator phrasing:** "MCP Calendar server: 3 tools for interview prep scheduling. Connects to Claude Desktop and any MCP-compliant agent."
- **Effort:** 6–8 hr
- **Defensibility check:** can you explain MCP transport vs REST in 90 seconds? Can you defend stdio vs HTTP transport for an MCP server?

### 4.4 DeepEval over Block pipeline
- **Goal:** measure Block A–G quality with numbers.
- **What:**
  - Create 30-JD golden set across 5 archetypes: 6 known-APPLY, 12 known-TAILOR, 12 known-SKIP. Hand-label each block's expected verdict.
  - Wire DeepEval at `tests/eval/test_block_pipeline.py`: per-block accuracy, end-to-end verdict accuracy, false-APPLY rate (worst case — wastes user time), false-SKIP rate (worst case — misses real opportunity).
  - Add CI step: `pytest tests/eval/` on every PR; fail if any metric drops >5% from baseline.
  - Cost dashboard: per-eval Gemini cost surfaced on the eval result page in the frontend.
- **Differentiator phrasing:** "30-JD golden set with DeepEval; end-to-end verdict accuracy 26/30 = 87%. False-APPLY 1/30, false-SKIP 3/30. CI runs the eval on every PR."
- **Effort:** 4–5 hr
- **Defensibility check:** can you defend false-APPLY weighting > false-SKIP? Can you explain how the 30-JD set was chosen?

### 4.5 Custom domain on Cloud Run + production polish
- **Goal:** alloynext.app live; remove the "looks unfinished" signal of a Cloud Run URL.
- **What:**
  - Register `alloynext.app` (or similar — verify available).
  - Cloud Run domain mapping via `gcloud beta run domain-mappings create`.
  - Update `_CUSTOM_DOMAIN` in `cloudbuild.yaml`.
  - Update Resend domain verification + SPF/DKIM records.
  - Polish landing page: 3-sentence pitch + screenshot + "Try it" button (links to scanner with a pre-loaded demo JD).
- **Differentiator phrasing:** "Live at alloynext.app. Sign up + scan your first JD in 30 seconds."
- **Effort:** 2–3 hr
- **Defensibility check:** none (deployment polish)

### 4.6 FDE-narrative blog post
- **Goal:** the resume Variant-C narrative artifact.
- **What:**
  - 1,500-word blog post titled "Forward-Deployed Engineering on Myself: 90 Days as AlloyNext's Sole User."
  - Cite specific commits — drop the stale "40 commits / 60 days" number; pull fresh from `git log --since="90 days ago"` at write time.
  - Walk through 3 dropped features (Pipeline / Voice / Archetypes routes), the Chrome extension build decision, the inbox-vs-auto-apply choice.
  - Publish to Medium or sahabajalam.com (whichever the user prefers).
  - Link in CV Variant C + LinkedIn featured section.
- **Differentiator phrasing:** "1,500-word case study: building, using, and iterating on your own product as the FDE pattern run against yourself."
- **Effort:** 3–4 hr (writing + screenshots + commit citations)
- **Defensibility check:** can you tell the FDE story in 90 seconds verbally?

### 4.7 HUNT_LIST corrections
- **Goal:** kill the 4 overclaims before a recruiter clones and counts.
- **What:**
  - Edit `d:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md` archetype #5 (Backend / Software Engineer):
    - "111 route handlers" → "~45 endpoint paths across modular sub-routers"
    - "34 SQL migrations" → "39 SQL migrations (v003–v039)"
  - Edit archetype #1 (Agentic) and #9 (FDE):
    - "Block A-H evaluator pipeline" → "Block A–G evaluator pipeline (Block H is deterministic ATS keyword scoring)"
  - Delete the GraphRAG context_service.py / PubMed ingestor references (they belong to a separate dev-journal project extract, not this repo).
- **Effort:** 0.25 hr
- **Defensibility check:** none

---

## 5. Differentiator artifact

**A single README section titled "Built. Used. Iterated. — 90-day FDE narrative"** with:
- Live URL: alloynext.app
- Commit count + period: "X commits across Y days as sole user"
- 3 specific dropped features with commit SHAs
- Cost dashboard screenshot (per-eval Gemini cost from 4.4)
- HF Hub adapter link
- MCP server demo screenshot
- Loom walkthrough URL (3 min max)

Linked from a 1,500-word blog post (4.6). This is the artifact that distinguishes Variant C (FDE resume) from Variants A and B — and no other junior candidate has it.

---

## 6. What NOT to add

- ❌ **A second MCP server.** Ship one well.
- ❌ **Multi-LoRA experiments.** One adapter, one model card, one HF page. Stop.
- ❌ **A re-write of the frontend.** 51k LOC already; polish copy, don't restyle.
- ❌ **Real multi-user scaling.** RLS is in place but never tested at multi-user; don't pretend.
- ❌ **MIMIC-IV GraphRAG inside AlloyNext.** Belongs to a separate project (`mimic-graphrag/` dev-journal extract). Don't muddle.
- ❌ **PubMed ingestor.** Same — config placeholder, no real pipeline. Don't fake it.
- ❌ **A LangChain rewrite.** LangGraph is the only framework added in this phase.
- ❌ **Block H LLM-ification.** Determinstic by design — don't break.
- ❌ **A separate Discord/Slack bot.** Out of scope.
- ❌ **Auto-apply.** The anti-spam design is part of the FDE narrative; don't undo.

---

## 7. Defensibility checklist

- [ ] **Whiteboard the Block A–G pipeline** as a LangGraph state machine in 5 min, including the parallel A–F fan-out and the G conditional gate.
- [ ] **Defend the two-tier Gemini routing** (flash-lite vs flash) — cost math, when smart-tier triggers, what'd break if you flipped them.
- [ ] **Defend the LoRA training run** — dataset size, r=16/α=32, why DistilBERT not Mistral.
- [ ] **Defend MCP transport choice** (stdio over HTTP) — what each gives you.
- [ ] **Defend RLS at DB layer** over app-layer auth checks — auditability, performance, what breaks at scale.
- [ ] **Defend the inbox-not-auto-apply design** — anti-spam, FDE narrative, what'd change if you had 1000 users.
- [ ] **Defend archetype-tailored CV** over generic CV generation.
- [ ] **Walk through any 3 of the 39 migrations** from memory — what they add, what they roll back.
- [ ] **Sketch the cost-of-LLM-on-every-decision** model for a hypothetical 10× user scale.

**Top 10 likely interview questions:**
1. Walk me through what happens when a JD is scanned.
2. Two-tier Gemini routing — show me the cost math.
3. LoRA fine-tuning — derive the parameter count.
4. MCP vs REST — what does MCP give you?
5. Supabase RLS — what does the policy look like? Walk me through one.
6. Block H is deterministic by design — defend that.
7. The FDE story — 90 seconds.
8. You shipped a Chrome extension — what did using your own web app teach you?
9. If you had 1000 users tomorrow, what breaks first?
10. Show me a feature you killed. Why?

---

## 8. Time budget

| Track | Weekly hours | Total project hours | Calendar weeks |
|---|---|---|---|
| Low (15) | ~12 | ~28 hr | 5 weeks; drop 4.4 DeepEval + 4.6 blog post until last week |
| Mid (20) | ~15 | ~38 hr | 6 weeks; default |
| High (27–30) | ~20 | ~45 hr | 5–6 weeks; comfortable; add a second MCP tool |

Plus Interview Mode (mocks + real interviews) running in parallel across the same 10 weeks — see `../plan/08_FOUR_MONTH_BLENDED_PLAN.md` §8.

---

## 9. Order of operations within Phase 2 (Jun 28 – Sep 5)

### Week 3 (Jun 28 – Jul 4) — Setup + LangGraph rename
- LangGraph rename of Block A–G (Add 4.1)
- 10 apps + 3 mocks
- HUNT_LIST corrections (Add 4.7) — 15 min slot

### Week 4 (Jul 5 – Jul 11) — Custom domain + (Add 4.2 LoRA is DROPPED)
- Custom domain registration + Cloud Run mapping (Add 4.5)
- AlloyNext 4.2 LoRA add **dropped** — MedGemma fills the HF Hub gap. Those 8–10 hr stay in MedGemma's parallel Week 4 work.
- 10 apps + 3 mocks + 1 real screen

### Week 5 (Jul 12 – Jul 18) — MCP server scaffold
- MCP Calendar server scoped + scaffolded (Add 4.3 — first half)
- 10 apps + 3 mocks + 1–2 real screens

### Week 6 (Jul 19 – Jul 25) — MCP server ship
- MCP server tested with Claude Desktop (Add 4.3 — second half)
- DeepEval golden set drafted (Add 4.4 — first half)
- 10 apps + 4 mocks + 2 real screens

### Week 7 (Jul 26 – Aug 1) — DeepEval + cost dashboard
- DeepEval pipeline in CI (Add 4.4 — second half)
- Cost dashboard in frontend
- 12 apps + 4 mocks + 2+ real screens

### Week 8 (Aug 2 – Aug 8) — FDE blog post draft
- Blog post draft (Add 4.6)
- Differentiator README section assembled
- 12 apps + 4 mocks + ≥1 hiring-manager round

### Week 9 (Aug 9 – Aug 15) — Publish + Loom
- Blog post published; Loom walkthrough (3 min) recorded
- 12 apps + 4 mocks + real interviews on the calendar

### Week 10 (Aug 16 – Aug 22) — Resume A/B + iteration
- Resume A/B test by reply rate; iteration on weakest variant
- 12 apps; interview every working day if pipeline allows

### Week 11 (Aug 23 – Aug 29) — Funnel polish + hiring-manager rounds
- Top-up applications + polish whatever the funnel says is broken
- Hiring-manager rounds; offer-stage conversations

### Week 12 (Aug 30 – Sep 5) — Close offers, negotiate, sign
- Top-up + offer signing
- Target: signed offer

---

## 10. Apply-to-jobs hook

| Resume variant | Companies (Tier 1) | Pitch one-liner using this project |
|---|---|---|
| A Agentic | Anthropic London, OpenAI London, ElevenLabs, PolyAI, Mistral, Cohere, DeepMind | "AlloyNext: LangGraph state machine + LoRA-fine-tuned archetype detector on HF Hub + MCP server. Two-tier Gemini routing at $0.08/eval; 87% verdict accuracy on 30-JD golden set." |
| B Backend | GoCardless, Monzo, Tide, Stripe, Mews, Cleo, Notion, Linear, Supabase, Klarna | "AlloyNext backend: FastAPI Python 3.13, 39 SQL migrations, Supabase RLS, Cloud Run + Cloud Build. ~45 endpoint paths across modular sub-routers." |
| C FDE | EY UK FDE, Isidor, OpenAI London FDE, Anthropic Customer Eng, Google Cloud FDE London, Intercom | "Built AlloyNext. Used it daily as sole user for 90 days. Shipped 50+ commits. Killed 3 features I never used. Built Chrome extension when web friction was too high. Read the 1,500-word case study at [blog URL]." |

**Specific JD keywords this project provides after calibration:** LangGraph, MCP, MCP server, LoRA, QLoRA, fine-tuning, HuggingFace Hub, DeepEval, golden set, evaluation framework, cost optimization, Gemini, Supabase, RLS, Next.js, TypeScript, FastAPI, Cloud Run, Cloud Build, Adzuna integration, two-tier model routing, archetype tailoring, FDE.

---

## Cross-references

- Verified inventory and JD frequency table → [`README.md`](README.md)
- Phase 2 schedule + Interview Mode → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §9
- Resume Variant C cover paragraph → [`../03_APPLICATION_STRATEGY.md`](../03_APPLICATION_STRATEGY.md) §5
- Mood ladder Yellow-down protocol (this Phase is 10 weeks long; consecutive Yellow-down → drop the blog post and the MCP server before anything else) → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §5
