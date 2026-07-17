# CLAUDE.md — AlloyNext

> Context file injected from `D:\60 Days\10Weeks\project_calibration\_context_to_inject\AlloyNext_CLAUDE.md`. Source of truth for any future updates lives in the parent calibration doc at `D:\60 Days\10Weeks\project_calibration\02_AlloyNext.md`.
>
> ⚠️ **v1.1 override.** Body below was authored during the v0.5 12-week plan (May 19 – Aug 11). The active plan is now v1.1 (17-week, Jul 5 – Oct 31 2026) per `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md`. AlloyNext calibration events are now threaded across Wk 5, 7, 9, 10, 12 rather than "Phase 2." Calibration scope, gap analysis, and defensibility checklist remain valid; ignore phase-number claims in §3 and cross-reference the v1.1 week-map in `D:\60 Days\10Weeks\project_calibration\README.md` §Sequencing.

---

## 1. The job-hunt context this project sits inside

Sahabaj Alam is on a 17-week sprint (**2026-07-05 → 2026-10-31**) for a signed **UK Skilled-Worker-sponsored offer** in any AI or data role. *(Body below preserved from the pre-reset 12-week framing; the goal is unchanged.)*

- **Salary floor:** £33,400 base (new-entrant rate); target ≥£40,000.
- **Visa clock:** Graduate Route (PSW) expires ~Nov 2027; Skilled Worker required.
- **Capacity:** ~27–30 hr/week High track. Part-time job + cooking + depression load constrain this further on bad days.
- **Constraint:** mental health is the schedule, not an exception. Mood ladder protocol (§9 below) wins over any milestone.

Three portfolio projects are being **calibrated** — not rewritten — for the May 2026 UK AI engineering JD market. AlloyNext is the **Phase 4 focus** (Weeks 6–12: Jun 23 – Aug 11) — **the longest Phase**, because (a) AlloyNext is the most active codebase, (b) carries the FDE-narrative for Tier-1/Tier-2 applications, (c) Interview Mode runs in parallel across the second half. The other two projects:

- **AlloyMLFlow** (Phase 2, May 26 – Jun 8) at `D:\60 Days\Projects\Portfolio_Series\project_multiagent-ml-flow\`
- **AlloyCode** (Phase 3, Jun 9 – Jun 22) at `D:\60 Days\Projects\Portfolio_Series\Project_1_EUAI_GDPR\Project_1_EUAI_GDPR\`

Full plan, gap matrix, and sequencing rationale at `D:\60 Days\10Weeks\project_calibration\`.

---

## 2. What this project is

**AlloyNext** — personal job-hunt SaaS. Multi-user framework, **sole user in practice**. JD ingestion → **7-block evaluation pipeline (A–G LLM-driven, H is deterministic ATS keyword regex)** → archetype-tailored CV generation → company watching via Adzuna → inbox triage. **No auto-apply** by design.

**Stack (verified):** FastAPI Python 3.13 (22.6k LOC backend across ~120 modules); Next.js 14 TypeScript (51.4k LOC frontend across 130 files, 32.7k in `src/`); Supabase Postgres with **39 migrations** (v003–v039) + RLS; Gemini 2.5 (flash-lite for A–F parallel, flash for G legitimacy gate, ~$0.08/eval); Cloud Run + Cloud Build + Artifact Registry; NextAuth + Resend (`noreply@alloynext.com` working).

**Block A–G live (each scored 0–10):**
- **A Role:** canonical title, archetype, team stage (fast tier)
- **B CV Match:** must-haves, nice-to-haves, strongest projects, score (fast tier)
- **C Level:** seniority gap, framing tip (fast tier)
- **D Compensation:** equity, salary range (fast tier)
- **E Personalization:** relevance to stated hunt priority (fast tier)
- **F Interview:** interview plan skeleton (fast tier)
- **G Legitimacy:** gate at 4.0/10; below → SKIP (smart tier)
- **Aggregated score:** weighted (B=0.30, G=0.25, C=0.15, D/E/F=0.10) → verdict (APPLY ≥7.5, TAILOR ≥5.0, SKIP <5.0)

**Block H** exists in schema as deterministic ATS keyword regex — used for indexing, not LLM-scored.

**Current deployment state:** **Live on Cloud Run**, no custom domain yet (`_CUSTOM_DOMAIN: ""` in `cloudbuild.yaml`).

**Recent activity:** **50 commits in trailing 60 days** — actively developed. Active work on inbox/dismiss/promote endpoints, project CRUD, interview-prep per-category, profile extraction, company watching (Adzuna live), migrations 033–039.

**Novel patterns:**
- Two-tier Gemini cost routing (~$0.08/eval).
- Archetype-based CV tailoring — forces candidate identity, doesn't chase every JD.
- Block H deterministic-by-design.
- Supabase RLS at DB layer, not app logic.
- Watched-companies + inbox flow with **no auto-apply** (anti-spam by design).

---

## 3. Calibration goal

Calibrate over **7 weeks** (Phase 4): LangGraph rename + LoRA on HF Hub + 1 MCP server + DeepEval + custom domain + FDE blog post. Interview Mode in parallel — mocks and real interviews ramp from Week 6 through Week 12.

JD-frequency gaps this project will fill:
1. **LangGraph (14.4% of JDs)** — Block A–G IS a state machine; rename + typed-state refactor surfaces it.
2. **Fine-Tuning + published HF Hub artifact (8.5%)** — JD-text → archetype-tag training pairs already in DB. LoRA on DistilBERT or Mistral-7B → `sahabajalam/alloy-archetype-detector-v1`.
3. **MCP server (rising)** — narrow: pick Gmail OR Calendar, ship one.
4. **DeepEval over Block pipeline (4.5%)** — golden set of 30 JDs with known verdicts.
5. **Custom domain** — `alloynext.app` or similar. ~30 min DNS + Cloud Run mapping.
6. **HUNT_LIST corrections** — fix 4 numerical overclaims in `D:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md`.
7. **FDE-narrative blog post** — 1,500 words citing fresh commit counts.

### HUNT_LIST overclaims to correct (Phase 4 Week 6 housekeeping)

These are in `D:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md` and need correction once Phase 4 starts:
- "111 routes" → actually ~40–50 endpoint paths across modular sub-routers
- "34 migrations" → actually **39** (v003–v039)
- "Block A–H all LLM-driven" → A–G LLM, **H is deterministic ATS keyword regex**
- "GraphRAG context_service.py" + "PubMed ingestor" → **do not exist in this repo**; those references come from a separate dev-journal project extract

---

## 4. Recommended additions (priority order)

### 4.1 LangGraph rename of Block A–G with typed state
- Add `langgraph` to `requirements.txt`.
- Refactor `src/evaluators/block_evaluator.py` → `src/evaluators/block_graph.py` using `StateGraph`. Define `EvalState` TypedDict.
- Each block becomes a node (`node_a_role`, ..., `node_g_legitimacy`).
- Parallel A–F via `add_conditional_edges` or START → fan-out → join → G.
- SqliteSaver for checkpointing per eval (Cloud Run cold-restart resume).
- `tests/unit/test_block_graph.py` verifies routing matches old pipeline on 5 known JDs.
- **Effort:** 6–8 hr.

### 4.2 LoRA archetype detector → HF Hub
- Extract training pairs from `evaluations` table: (JD text, archetype from Block A). ~5,000 pairs across 10 archetypes.
- Train DistilBERT-base-uncased + LoRA (r=16, α=32) for 3 epochs on Colab T4. OR Mistral-7B-Instruct + QLoRA 4-bit if Colab Pro.
- Eval 80/20 split. Target ≥85% accuracy on 10-class multi-label.
- Push adapter + tokenizer + model card to `huggingface.co/sahabajalam/alloy-archetype-detector-v1`.
- Wire behind feature flag — replace Gemini call in Block A for archetype detection. Compare cost ($0.0003 vs $0.001/call) and accuracy.
- **Effort:** 8–10 hr (4 hr training, 2 hr eval, 2 hr HF push + model card, 2 hr integration).

### 4.3 ONE MCP server (pick Calendar — narrower scope)
- `src/mcp_servers/calendar_server.py` — 3 tools: `create_interview_prep_block`, `list_upcoming_interviews`, `block_focus_time`.
- Uses Google Calendar API. OAuth via NextAuth (already wired).
- Runnable via `python -m src.mcp_servers.calendar_server`. README walkthrough with Claude Desktop screenshot.
- **Do NOT expose as a web endpoint** — local MCP only.
- **Effort:** 6–8 hr.

### 4.4 DeepEval over Block pipeline
- 30-JD golden set across 5 archetypes: 6 known-APPLY, 12 known-TAILOR, 12 known-SKIP. Hand-label each block's expected verdict.
- `tests/eval/test_block_pipeline.py`: per-block accuracy, end-to-end verdict accuracy, false-APPLY rate, false-SKIP rate.
- CI: `pytest tests/eval/` on every PR; fail if any metric drops >5% from baseline.
- Cost dashboard: per-eval Gemini cost surfaced on the eval result page in the frontend.
- **Effort:** 4–5 hr.

### 4.5 Custom domain on Cloud Run + production polish
- Register `alloynext.app` (or similar — verify available).
- Cloud Run domain mapping via `gcloud beta run domain-mappings create`.
- Update `_CUSTOM_DOMAIN` in `cloudbuild.yaml`.
- Resend domain verification + SPF/DKIM.
- Polish landing page: 3-sentence pitch + screenshot + "Try it" button with a pre-loaded demo JD.
- **Effort:** 2–3 hr.

### 4.6 FDE-narrative blog post
- 1,500-word post: "Forward-Deployed Engineering on Myself: 90 Days as AlloyNext's Sole User."
- Cite specific commits — drop the stale "40 commits / 60 days"; pull fresh from `git log --since="90 days ago"` at write time.
- Walk through 3 dropped features (Pipeline / Voice / Archetypes routes), the Chrome extension build decision, the inbox-vs-auto-apply choice.
- Publish to Medium or sahabajalam.com.
- Link in CV Variant C + LinkedIn featured section.
- **Effort:** 3–4 hr.

### 4.7 HUNT_LIST corrections
- Edit `D:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md` — see §3 "HUNT_LIST overclaims" above for the 4 corrections.
- **Effort:** 0.25 hr.

---

## 5. Differentiator artifact (what recruiters will remember)

**README section: "Built. Used. Iterated. — 90-day FDE narrative"** with:
- Live URL: `alloynext.app`
- Commit count + period: "X commits across Y days as sole user"
- 3 specific dropped features with commit SHAs
- Cost dashboard screenshot (per-eval Gemini cost from §4.4)
- HF Hub adapter link
- MCP server demo screenshot
- Loom walkthrough URL (3 min max)

Linked from a 1,500-word blog post (§4.6). This is **the artifact** that distinguishes Variant C (FDE resume) from Variants A and B — and no other junior candidate has it.

---

## 6. What NOT to add

- ❌ A second MCP server. Ship one well.
- ❌ Multi-LoRA experiments. One adapter, one model card, one HF page. Stop.
- ❌ A re-write of the frontend. 51k LOC already; polish copy, don't restyle.
- ❌ Real multi-user scaling. RLS is in place but never tested at multi-user; don't pretend.
- ❌ MIMIC-IV GraphRAG inside AlloyNext — belongs to a separate project. Don't muddle.
- ❌ PubMed ingestor — config placeholder, no real pipeline. Don't fake it.
- ❌ A LangChain rewrite. LangGraph is the only framework added in this phase.
- ❌ Block H LLM-ification. Determinstic by design — don't break.
- ❌ A separate Discord/Slack bot.
- ❌ Auto-apply. The anti-spam design is part of the FDE narrative; don't undo.

---

## 7. Defensibility checklist (Iron Rule #1)

Every line of code on the CV must pass the **90-min whiteboard-from-memory test cold**. For this project:

- [ ] Whiteboard the Block A–G pipeline as a LangGraph state machine in 5 min — parallel A–F fan-out + conditional G gate.
- [ ] Defend the two-tier Gemini routing (flash-lite vs flash) — cost math, when smart-tier triggers.
- [ ] Defend the LoRA training run — dataset size, r=16/α=32, why DistilBERT not Mistral.
- [ ] Defend MCP transport choice (stdio over HTTP).
- [ ] Defend RLS at DB layer over app-layer auth checks.
- [ ] Defend the inbox-not-auto-apply design — anti-spam, FDE narrative.
- [ ] Defend archetype-tailored CV over generic CV generation.
- [ ] Walk through any 3 of the 39 migrations from memory.
- [ ] Sketch the cost-of-LLM-on-every-decision model for a hypothetical 10× user scale.

**Top 10 likely interview questions:** see `D:\60 Days\10Weeks\project_calibration\02_AlloyNext.md` §7.

---

## 8. How Claude should help

**Default behaviour:**
- Read existing code freely to ground recommendations.
- Explain concepts, sketch architectures, review what Sahabaj wrote.
- Anchor every recommendation to §4 (priority order) above.
- Push back on anything in §6 (NOT-list).

**What Claude CAN do here:**
- Read any file in this project
- Run `grep` to verify claims before suggesting changes
- Walk through the Block A–G pipeline on demand
- Explain LoRA / QLoRA / MCP transports conceptually
- Review zod schemas, RLS policies, migration patterns
- Help debug — but Sahabaj writes the fix
- Cross-reference back to the 10Weeks plan via absolute path (`D:\60 Days\10Weeks\...`)
- Edit `D:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md` for the §4.7 corrections (the workspace copy, NOT this project's canonical copy if one exists)

**What Claude must NOT do:**
- Write production code — Iron Rule #1: every line on the CV must defend cold. AI-written code passes builds and fails interviews.
- Suggest AWS / Kubernetes / TensorFlow migrations — explicit no per §6.
- Add a second MCP server, second LoRA, or any feature on the §6 NOT-list.
- Auto-apply or remove the inbox triage gate — anti-spam is a design choice.
- Add features in `D:\60 Days\10Weeks\` — that's a separate workspace.
- Modify `D:\60 Days\10Weeks\_log.md` or `D:\60 Days\10Weeks\_applications.md` — Sahabaj writes those by hand.
- Auto-promote calibration work to "shipped" status — `git push` is Sahabaj's call.

---

## 9. Mental-health protocol (load-bearing)

Sahabaj is dealing with depression and job-search anxiety. The mood ladder is the schedule:

| Status | Mood (avg 7-day) | Daily target | Action |
|---|---|---|---|
| 🟢 Green | 7–10 | Track default | Push hard; add stretch goals |
| 🟡 Yellow-up | 5–6 | 80% target | Stick to easy parts; small wins |
| 🟡 Yellow-down | 3–4 | 50% target + 1 rest day | Drop §4.6 FDE blog post then §4.3 MCP server before any of §4.1, §4.2, §4.5 |
| 🔴 Red | 1–2 | 0 — plan PAUSED | NHS 111 / Samaritans 116 123 / SHOUT 85258 |

**Crisis contacts:**
- NHS 111 (option 2 mental health)
- Samaritans 116 123 (free, 24/7)
- SHOUT — text 85258

**Important for this project specifically:** Phase 4 is 7 weeks — the longest. Interview Mode runs in parallel from Week 6 onward, which adds context-switching cost. **Two consecutive Yellow-down weeks → drop §4.6 (FDE blog post) and §4.3 (MCP server) before any of §4.1, §4.2, §4.4, §4.5.** Mocks and real interviews are non-negotiable once they're scheduled.

---

## 10. Cross-references (absolute paths — work from anywhere)

- **Full calibration plan with time budget + week-by-week schedule** → `D:\60 Days\10Weeks\project_calibration\02_AlloyNext.md`
- **12-week plan + Iron Rules + sequencing** → `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md`
- **JD frequency data (889 JDs)** → `D:\60 Days\10Weeks\plan\07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`
- **Application strategy + Tier 1/2/3 companies + resume variants A/B/C** → `D:\60 Days\10Weeks\03_APPLICATION_STRATEGY.md` (this project is the variant-A and variant-C carrier)
- **Visa filter + salary floor + sponsor verification** → `D:\60 Days\10Weeks\05_VISA_AND_SPONSORSHIP.md`
- **HUNT_LIST archetype framings (with 4 overclaims to correct in §4.7)** → `D:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md`
- **Where Sahabaj logs his work** → `D:\60 Days\10Weeks\_log.md` (read-only from this project)
- **Where applications get logged** → `D:\60 Days\10Weeks\_applications.md` (read-only from this project)
- **Apply-to-jobs hook for this project** → `D:\60 Days\10Weeks\project_calibration\02_AlloyNext.md` §10
