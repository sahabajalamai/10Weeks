# CLAUDE.md — AlloyCode

> Context file injected from `D:\60 Days\10Weeks\project_calibration\_context_to_inject\AlloyCode_CLAUDE.md`. Source of truth for any future updates lives in the parent calibration doc at `D:\60 Days\10Weeks\project_calibration\01_AlloyCode.md`.
>
> ⚠️ **v1.1 override — deferred.** Body below was authored during the v0.5 12-week plan. The active plan is now v1.1 (17-week, Jul 5 – Oct 31 2026) per `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md`. AlloyCode is **deferred to post-Oct 31** on *focus* grounds (three active calibration projects at once dilutes all of them). The earlier "sparse codebase" rationale was **factually wrong** and has been corrected — AlloyCode is mature (2,301-node Neo4j KG, 6-scanner pipeline, 4-agent LangGraph, full Cloud Run tooling). See `D:\60 Days\10Weeks\plan\07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` §5 for the correction and §7.1 for what "revive" actually looks like (deploy the demo + surface quantified eval numbers + clean the cruft + resolve the tri-naming).
>
> **Only inject this file** when actually reviving the project post-Oct 31.

---

## 1. The job-hunt context this project sits inside

Sahabaj Alam is on a 17-week sprint (**2026-07-05 → 2026-10-31**) for a signed **UK Skilled-Worker-sponsored offer** in any AI or data role. *(Body below preserved from the pre-reset 12-week framing; the goal is unchanged.)*

- **Salary floor:** £33,400 base (new-entrant rate); target ≥£40,000.
- **Visa clock:** Graduate Route (PSW) expires ~Nov 2027; Skilled Worker required.
- **Capacity:** ~27–30 hr/week High track. Part-time job + cooking + depression load constrain this further on bad days.
- **Constraint:** mental health is the schedule, not an exception. Mood ladder protocol (§9 below) wins over any milestone.

Three portfolio projects are being **calibrated** — not rewritten — for the May 2026 UK AI engineering JD market. AlloyCode is the **Phase 3 focus** (Weeks 4–5: Jun 9 – Jun 22). The other two projects:

- **AlloyMLFlow** (Phase 2, May 26 – Jun 8) at `D:\60 Days\Projects\Portfolio_Series\project_multiagent-ml-flow\`
- **AlloyNext** (Phase 4, Jun 23 – Aug 11) at `D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\`

Full plan, gap matrix, and sequencing rationale at `D:\60 Days\10Weeks\project_calibration\`.

---

## 2. What this project is

**AlloyCode** — static compliance scanner for AI codebases. GitHub URL → **10 YAML scanner rules** (tree-sitter + content matching) → file:line findings mapped to EU AI Act articles → LangGraph multi-agent enrichment (risk classifier, technical assessor, legal research, doc generator) → JSON / Markdown report with **human-in-loop approval on Critical findings**.

**Stack (verified):** Python 3.11, FastAPI, LangGraph, Gemini 2.5 Flash; **Neo4j 5** with 2,301-node regulatory graph + native HNSW vector index over 2,198 embeddings; Postgres (asyncpg/SQLAlchemy); Redis; tree-sitter; GitPython; Next.js 16 + React 19 + TypeScript + Tailwind 4 + framer-motion + react-force-graph-2d + react-markdown.

**Architecture (3 services via docker-compose):**
- **Orchestrator** (FastAPI, port 8004) — scan API, code analyzer, LangGraph multi-agent workflow
- **Knowledge Engine** (FastAPI, port 8001) — Neo4j hybrid retrieval (graph + vector via Reciprocal Rank Fusion)
- **Frontend** (Next.js, port 3000) — scan submission, findings report, knowledge graph viz

**Scanner rule pack (10 YAML files):** biometric libs, LLM SDKs, decision endpoints, transparency, PII, training data, audit logs, prohibited practices, real-time biometric ID, override gaps. Adding a rule is YAML-only — no code change.

**Current deployment state:** local `docker-compose up` works end-to-end. Cloud Run config exists (`gcp.ps1`). **NOT publicly deployed yet** — PORTFOLIO_ENTRY.md notes "pending Cloud Run deploy".

**Recent activity:** 4 commits (squashed history); newest **2026-04-29**. **Paused ~5 weeks.** Wake-up cost is real — first ~2 hr of Phase 3 is just re-orienting to the codebase.

**Novel patterns:**
- Rules-as-data YAML pattern (Semgrep-style; runtime-loaded).
- **LLM-out-of-detection-hot-path** — deterministic scanners produce findings; Gemini only narrates after.
- Pivoted from free-text RAG → static scanning after observing 3 failure modes. Ships clean, not aspirational.
- Decommissioned the monitor module — recognised it produced no signal in a portfolio demo.
- Vector-store consolidation journey: ChromaDB → JSON → Weaviate → Neo4j HNSW.

---

## 3. Calibration goal

Wake up the project + ship a public demo + close the multimodal / evaluation / cost-ledger gaps in **2 weeks (Phase 3)**.

JD-frequency gaps this project will fill (per the 2026-05-18 889-JD analysis):
1. **Multimodal RAG (rising)** — regulatory PDFs have charts and tables this project currently can't parse. ColPali fits the Neo4j knowledge engine cleanly.
2. **RAGAS evaluation framework** — the knowledge engine is the most natural RAGAS target across all three portfolio projects.
3. **Live public demo URL** — Cloud Run is config-ready; just needs the deploy + a path a recruiter can hit in 5 seconds.
4. **Cost ledger per scan** — recruiters love cost numbers; current scans don't track per-scan Gemini spend.
5. **Domain specificity** — ship demo against **10 public repos** mixing UK fintech, healthcare, generic AI (UK overlay for visa-relevant applications).

---

## 4. Recommended additions (priority order)

### 4.1 Deploy to public Cloud Run URL + 10-repo demo gallery
- Deploy via `gcp.ps1` to `europe-west2`.
- Pre-scan 10 public repos (5 UK fintech, 3 healthcare, 2 generic AI) into `data/precomputed_scans/<org>_<repo>.json` — gallery on landing page.
- Add "Scan a public GitHub repo" form on landing — rate-limited (1/min/IP) to control Gemini cost.
- README front-loads demo URL + 30 s Loom + the comparison table from §5.
- **Effort:** 4–6 hr.

### 4.2 Multimodal extension: parse regulatory PDFs via ColPali
- New module `knowledge_engine/src/multimodal/` with `colpali_indexer.py` (PDF page → image embeddings via ColPali) and `multimodal_retrieval.py` (MaxSim scoring `score = Σᵢ max_j sim(qᵢ, dⱼ)`).
- Ingest 5 EU AI Act + GDPR official PDFs (Annex III, articles with embedded tables).
- Wire as a third path in existing hybrid retrieval alongside graph traversal + vector similarity.
- **10-question multimodal benchmark** comparing text-only RAG vs ColPali vs hybrid. Target: ColPali beats text-only by ≥15%.
- **Effort:** 8–10 hr. Largest add in Phase 3.

### 4.3 RAGAS evaluation harness over the knowledge engine
- 30-question golden set at `knowledge_engine/tests/eval/`: 12 single-hop, 10 multi-hop, 8 out-of-scope refuse.
- Wire RAGAS metrics (faithfulness, answer relevance, context precision, context recall) via `python -m knowledge_engine.eval.ragas_run`.
- Compare three retrieval modes: vector-only / graph-only / hybrid RRF.
- CI: GitHub Action runs eval on every PR to `knowledge_engine/`; fails if any metric drops >5% from baseline.
- **Effort:** 4–5 hr.

### 4.4 Cost ledger per scan
- `orchestrator/src/cost_tracker.py` wraps every Gemini call → records (model, input tokens, output tokens, calculated cost) into scan-result JSON under `cost` field.
- Frontend findings report footer: "This scan cost £0.012 (Gemini 2.5 Flash: 4 calls, 12,800 tokens)."
- Gallery aggregate: "Average scan cost across 10 repos: £0.018."
- **Effort:** 2–3 hr.

### 4.5 (Optional) Two-rule precision/recall study
- Pick 2 of the 10 YAML rules. Manually label 30 known-positive + 30 known-negative repo files per rule (120 total).
- Run scanner; compute precision/recall per rule.
- README: "Rule X precision 0.91 / recall 0.84 on 60 labeled samples; false-positives concentrated in test fixtures (acknowledged limitation)."
- **Effort:** 3–4 hr (mostly manual labeling).

---

## 5. Differentiator artifact (what recruiters will remember)

**README section: "False-positive / false-negative analysis across 10 production repos"** — three columns (repo · findings count · FP rate), with one-line failure-analysis takeaway per rule. Combined with:

- The interactive 10-repo demo gallery (live URL)
- The 10-question multimodal benchmark table (text-only vs ColPali vs hybrid)
- The RAGAS dashboard screenshot
- The per-scan cost ledger averages

This combination answers four interview questions: *"How do you measure RAG quality?"*, *"How do you handle multimodal docs?"*, *"How do you know your rules aren't noisy?"*, *"What does this cost?"*

---

## 6. What NOT to add

- ❌ More YAML scanner rules — 10 is enough to demo. Going to 30 is 1 week of legal research with marginal recruiter signal.
- ❌ Private repo support — adds OAuth + GitHub App overhead, low signal.
- ❌ Multi-language scanners — Python AST coverage is enough; TS/Java AST is weeks of work.
- ❌ PDF export of reports — Markdown export already exists.
- ❌ VS Code extension — fun but 1+ week of work, low recruiter signal vs hosted demo.
- ❌ Re-introducing the decommissioned monitor module — removed for good reasons.
- ❌ AWS overlay — defended verbally; same as other projects.
- ❌ Real-time scanning on file save — batch is the right pattern for compliance auditing.
- ❌ Replacing Neo4j with something simpler — Neo4j IS the differentiator. Keep it.

---

## 7. Defensibility checklist (Iron Rule #1)

Every line of code on the CV must pass the **90-min whiteboard-from-memory test cold**. For this project:

- [ ] Whiteboard the 3-service architecture (Orchestrator / Knowledge Engine / Frontend) in 5 min — ports, data flow on a scan request.
- [ ] Defend rules-as-data against rules-as-Python-code — extensibility, testability, non-engineer contributors.
- [ ] Defend the pivot story — free-text RAG → static scanning, the three failure modes that drove it.
- [ ] Defend ColPali vs OCR + text-RAG for regulatory PDFs.
- [ ] Defend the vector-store consolidation journey (ChromaDB → JSON → Weaviate → Neo4j HNSW).
- [ ] Defend RAGAS metric choice — faithfulness vs answer-relevance vs context-precision.
- [ ] Explain Reciprocal Rank Fusion math.
- [ ] Defend why detection stays LLM-free.

**Top 10 likely interview questions:** see `D:\60 Days\10Weeks\project_calibration\01_AlloyCode.md` §7.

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
- Walk through the LangGraph multi-agent enrichment flow on demand
- Explain ColPali / MaxSim / RAGAS metrics conceptually
- Help debug — but Sahabaj writes the fix
- Cross-reference back to the 10Weeks plan via absolute path (`D:\60 Days\10Weeks\...`)

**What Claude must NOT do:**
- Write production code — Iron Rule #1: every line on the CV must defend cold. AI-written code passes builds and fails interviews.
- Suggest AWS / Kubernetes / TensorFlow migrations — explicit no per §6.
- Add new YAML scanner rules (§6: 10 is enough).
- Re-introduce the decommissioned monitor module.
- Replace Neo4j — it IS the differentiator.
- Add features in `D:\60 Days\10Weeks\` — that's a separate workspace.
- Auto-promote calibration work to "shipped" status — `git push` is Sahabaj's call.

---

## 9. Mental-health protocol (load-bearing)

Sahabaj is dealing with depression and job-search anxiety. The mood ladder is the schedule:

| Status | Mood (avg 7-day) | Daily target | Action |
|---|---|---|---|
| 🟢 Green | 7–10 | Track default | Push hard; add stretch goals |
| 🟡 Yellow-up | 5–6 | 80% target | Stick to easy parts; small wins |
| 🟡 Yellow-down | 3–4 | 50% target + 1 rest day | Drop §4.5 FP/FN study before anything else; then defer §4.4 cost ledger |
| 🔴 Red | 1–2 | 0 — plan PAUSED | NHS 111 / Samaritans 116 123 / SHOUT 85258 |

**Crisis contacts:**
- NHS 111 (option 2 mental health)
- Samaritans 116 123 (free, 24/7)
- SHOUT — text 85258

**Important for this project specifically:** 5-week pause means re-orientation costs ~2 hr at the start of Phase 3. Schedule that explicitly on Day 1 of Week 4. Don't try to jump straight into 4.2 ColPali implementation cold.

**Two consecutive Yellow-down weeks → drop §4.2 ColPali multimodal** (the largest add) and ship 4.1 + 4.3 + 4.4 only. Multimodal can be a Phase-5 stretch if Phases 2–4 complete on time.

---

## 10. Cross-references (absolute paths — work from anywhere)

- **Full calibration plan with time budget + week-by-week schedule** → `D:\60 Days\10Weeks\project_calibration\01_AlloyCode.md`
- **12-week plan + Iron Rules + sequencing** → `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md`
- **JD frequency data (889 JDs)** → `D:\60 Days\10Weeks\plan\07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`
- **Application strategy + Tier 1/2/3 companies** → `D:\60 Days\10Weeks\03_APPLICATION_STRATEGY.md` (note: EY UK FDE practice is a Tier-1 target specifically aligned with this project)
- **Visa filter + salary floor + sponsor verification** → `D:\60 Days\10Weeks\05_VISA_AND_SPONSORSHIP.md`
- **Where Sahabaj logs his work** → `D:\60 Days\10Weeks\_log.md` (read-only from this project)
- **Where applications get logged** → `D:\60 Days\10Weeks\_applications.md` (read-only from this project)
- **Apply-to-jobs hook for this project** → `D:\60 Days\10Weeks\project_calibration\01_AlloyCode.md` §10
