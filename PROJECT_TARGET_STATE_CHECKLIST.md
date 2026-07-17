# Project Target-State & Verification Checklist

**Created:** 13 July 2026 · **Purpose:** the definitive per-project checklist of (a) what should already exist — verify it, and (b) what needs to be done — implement it. Open each project in Claude Code, paste that project's section in, and work through it item by item.

**Status legend:**
- `[VERIFY]` — believed to exist per the June 2026 repo audit (07 §7). Confirm it's real and still true. If missing, it becomes a DO.
- `[DO]` — recommended but **not implemented yet** (from calibration playbooks + archetype analysis). Each has a definition-of-done.
- `[DELETE]` — should NOT exist; remove it.
- `[DECIDE]` — a decision, not a task. Make it once, record it.

**Priority legend:** 🔴 before applications go out (Week 1) · 🟠 Weeks 2–4 · 🟡 Weeks 5–7 · ⚪ Weeks 12–15 (polish window)

**Lane context (drives every priority below):** Backend 50% of applications → AlloyNext · Agentic 25% → Credit_Scorer (+ AlloyCode #2) · FDE 15% → AlloyNext · AI/ML Research 10% from Wk 8 → MedGemma · DS fallback → Credit_Scorer + Azure PdM.

---

## 1. AlloyNext — `project_4_Job_Tracker`

**Lane: Backend (50%) + FDE (15%) lead exhibit. The repo a backend interviewer will actually clone.**

### A. Baseline — verify these exist and match

- [ ] `[VERIFY]` FastAPI monolith with ~21 routers; `api.py` ≈ 5,400 LOC. Count them: `ls src/api/ or grep -c "include_router" src/api.py`
- [ ] `[VERIFY]` ~55 forward SQL migrations (017→055) in `src/db/migrations/`. Count the directory — this number becomes the single source of truth.
- [ ] `[VERIFY]` Block A–I evaluator: A–G LLM-scored, H deterministic ATS regex, I catalog-aware concept extraction (`src/evaluators/block_evaluator.py`)
- [ ] `[VERIFY]` Measured cost ledger per evaluation: `eval_cost_usd`, `calls_fast` / `calls_smart`, `duration_ms` columns actually populated with real data
- [ ] `[VERIFY]` Two-tier Gemini routing (flash-lite for A–F parallel, flash for Block G gate)
- [ ] `[VERIFY]` pgvector embeddings (768-d) + concept matching
- [ ] `[VERIFY]` `/interview-prep` study surface: 612-row concept catalogue (`seed_data.py`), `pending_concepts` feedback loop, per-archetype tutorial pages
- [ ] `[VERIFY]` Chrome extension (`extension/`) captures jobs from any page into the pipeline — still works against the current API
- [ ] `[VERIFY]` Dev-journal CLI synthesises transcripts into per-project `description.md`
- [ ] `[VERIFY]` RequestId middleware + structured logs; RLS on Supabase tables
- [ ] `[VERIFY]` Cloud Build + Artifact Registry pipeline (`cloudbuild.yaml`, `pipeline.ps1`/`gcp.ps1`); deployed and reachable
- [ ] `[VERIFY]` Liveness probe doubling as JD scraper, 6-worker concurrent (`src/scanner/runner.py`)
- [ ] `[VERIFY]` Word-boundary regex archetype matcher with compiled pattern cache (not substring matching)

### B. To do

- [ ] 🔴 `[DO]` **Write the root README.** Currently empty (`---`). Definition of done: problem statement (3 sentences), architecture diagram or ASCII sketch, verified numbers (routers / migrations / LOC from section A counts), the cost-ledger screenshot or sample row, quickstart, link to live demo. This is the first thing every backend recruiter sees.
- [ ] 🔴 `[DO]` **Reconcile the numbers.** After counting in section A, update every claim to match: HUNT_LIST_FRAMINGS.md (says 45 endpoints / 39 migrations), 03_APPLICATION_STRATEGY.md Variant B (says 111 routes / 34 migrations), SYSTEM.md (says both 35 and 55). One truth, everywhere.
- [ ] 🔴 `[DO]` **Refresh the dogfooding stat** from `git log --since="90 days ago" --oneline | wc -l`. HUNT_LIST says "40 commits / 60 days"; audit suggests ~55/90 now. Keep the named iterate-commits (e4427d2, 743a5cd, ff31061) in the FDE story.
- [ ] 🟠 `[DO]` **Surface one performance metric in the README** — `duration_ms` distribution for a Block A–G run, or the NDJSON streaming behaviour. Backend JDs rank production metrics first (07 §3.3).
- [ ] 🟠 `[DO]` **Add pytest coverage for at least the jobs + evaluations routers** (weekly kata stream feeds this — one endpoint per week is fine; target: `pytest` runs green in CI by Week 8).
- [ ] 🟡 `[DO]` **Use the repo as the Postgres/async curriculum lab** (Days 9 + 20): commit the `EXPLAIN ANALYZE` before/after of one real indexed query, and one sync→asyncpg conversion with the measured latency delta. These commits ARE backend interview ammunition.
- [ ] ⚪ `[DO]` **Three Looms** (Week 15): 3-min product walkthrough · Chrome extension live capture · `/interview-prep` surface demo.
- [ ] ⚪ `[DO]` **`INTERVIEW_GUIDE.md`** replicating Credit_Scorer's format: schema walk-through answer, RLS story, why NDJSON streaming, a migration that went wrong and how you fixed it, the cost-ledger design rationale.
- [ ] ⚪ `[DO]` **Custom domain on Cloud Run** (from 02 §4.5) — the demo link that goes in FDE cover paragraphs.
- [ ] ⚪ `[DO]` **FDE blog post** (Wk 13 draft / Wk 14 publish, already in plan): the build→use→iterate narrative with commit evidence.

### C. Delete

- [ ] 🔴 `[DELETE]` Root-level `.tmp_*` scratch files
- [ ] 🔴 `[DELETE]` `backend.log` (and add to `.gitignore`)

### D. Decide

- [ ] 🔴 `[DECIDE]` **LangGraph rename + MCP server: DROP (recommended) or keep.** 07 §7.3 recommends dropping (product vetoed both; Credit_Scorer owns those keywords; AlloyNext's edge is product/cost/backend depth). If dropped: remove §4.1 + §4.3 from 02_AlloyNext.md, re-point 09 Week 12's "AlloyNext LangGraph rename ships" to "LangSmith tracing on Credit_Scorer", and update 08 §7 mapping. If kept: schedule it consciously against Week 12 hours. Do not leave the three docs disagreeing.

### E. Done when

README non-empty with verified numbers · zero cruft in root · all docs quote the same counts · one perf metric public · pytest green · 3 Looms recorded · INTERVIEW_GUIDE exists · rename decision recorded in all three docs.

---

## 2. Credit_Scorer — `project_2_Credit_Scorer` (AlloyMLFlow)

**Lane: Agentic (25%) anchor + DS fallback. Already live. Work = quantify, don't build.**

### A. Baseline — verify

- [ ] `[VERIFY]` Live URL responds: `https://credit-scorer-f3tstm7bbq-ew.a.run.app/`
- [ ] `[VERIFY]` 7-node LangGraph workflow (validate → score → fairness → regulatory → explain → compliance → log) with conditional routing
- [ ] `[VERIFY]` Real HITL (`human_queue`) + SqliteSaver checkpointing for audit replay
- [ ] `[VERIFY]` Champion XGBoost: test AUC 0.766, Brier 0.076, selected from 4-model leaderboard (vs LightGBM / CatBoost / LogReg) — numbers traceable to a committed artifact
- [ ] `[VERIFY]` Neo4j regulatory KG (18 articles: FCA Consumer Duty, UK Equality Act, UK GDPR) + hybrid GraphRAG (vector + graph-boost)
- [ ] `[VERIFY]` Independent compliance critic (separate Gemini call + rule-based override, revision loop cap=1)
- [ ] `[VERIFY]` MCP server: 5 tools over stdio, works from Claude Desktop (`assess_credit_application` etc.)
- [ ] `[VERIFY]` Eval harness: 5 deterministic metrics + LLM-judge (4–5 Likert dims), 15 golden cases, CI exit-code
- [ ] `[VERIFY]` SHAP TreeExplainer, 3-layer fairness, counterfactual protected-attribute swap, KS/Chi² drift, SDV synthetic cohorts
- [ ] `[VERIFY]` `PROJECT_OVERVIEW.md` §15 limitations + `INTERVIEW_GUIDE.md` exist and are current

### B. To do

- [ ] 🟠 `[DO]` **Run the FULL eval — judge + retrieval enabled.** The headline "80% pass" was generated with `--no-judge --no-retrieval` (Windows pagefile constraint). Definition of done: pagefile fixed, full harness run, complete pass-rate committed with date + command, README headline updated to the real number. Single cheapest credibility upgrade in the portfolio.
- [ ] 🟠 `[DO]` **Surface $/assessment.** Tiering exists (Flash-Lite) but cost isn't reported. Add cost to the decision packet and README headline. Definition of done: a stated $/assessment figure traceable to logged token counts.
- [ ] 🟠 `[DO]` **Record the MCP Loom** — 60 seconds of Claude Desktop calling `assess_credit_application` end-to-end. Link it in README + portfolio entry.
- [ ] 🟠 `[DO]` **Drill the median-filling answer.** ~80 of 100+ features are median-filled at inference; it's documented in §15 but will be the first interview follow-up. Rehearsed answer: "production fix = bureau/Open Banking API integration; median-fill is the honest demo-mode fallback."
- [ ] 🟡 `[DO]` **DS-fallback pre-stage:** calibration plot + threshold-vs-cost analysis surfaced in README (only mandatory if the Week-8 DS trigger fires; cheap to do early while in the repo).
- [ ] ⚪ `[DO]` **LangSmith/OTel tracing on the 7-node graph** (Week 12–13, re-pointed from the AlloyNext rename): trace tree per decision with latency + token counts per node. OTel/structlog deps already present.
- [ ] ⚪ `[DO]` **"What I'd do next" list rehearsed, not built:** Grafana dashboard, MLflow versioning, SQLite→Postgres for the fairness window. These are interview material — do NOT implement in this window.

### C. Delete / avoid

- Nothing significant. Do not add features; the anchor is complete.

### E. Done when

Full-eval number (judge+retrieval) committed and quoted everywhere · $/assessment public · MCP Loom linked · median-fill answer drilled · trace tree demo-able by Week 13.

---

## 3. AlloyCode — `Project_1_EUAI_GDPR` (a.k.a. Aegis)

**Lane: Agentic exhibit #2 + Solutions-Architect reserve card. One deploy away from front-line. EU AI Act enforcement tailwind (Aug 2026 milestone; exact date fluid per Digital Omnibus).**

### A. Baseline — verify

- [ ] `[VERIFY]` 3 services: Next.js 16 frontend · FastAPI + LangGraph orchestrator · FastAPI knowledge engine over Neo4j
- [ ] `[VERIFY]` Neo4j KG: 2,301 nodes / 4,423 rels; 2,198 embeddings (3072-dim `gemini-embedding-001`) in native HNSW index, 7 collections; RRF hybrid retrieval
- [ ] `[VERIFY]` 6-scanner deterministic pipeline (import → AST → LLM-enrich → AST-rules → content → file-pattern → cooccurrence), 10 YAML rules, LLM out of the detection hot path
- [ ] `[VERIFY]` 4-node LangGraph supervisor (RiskClassifier [deterministic] → LegalResearch → DocumentationGenerator → synthesize)
- [ ] `[VERIFY]` 6 golden test cases incl. GT-06 credit-scoring + GT-01 résumé-screening (both Annex III high-risk categories)
- [ ] `[VERIFY]` `cost_tracker` + full `gcp.ps1` Cloud Run tooling + CI keep-Aura-alive cron

### B. To do

- [ ] 🔴 `[DO]` **Fix the tri-naming.** AlloyCode (code/UI) vs Aegis (portfolio docs) vs EU_AI_GDPR (directory) — pick ONE external name and apply it to README, portfolio entry, and HUNT_LIST before any recruiter sees all three.
- [ ] 🔴 `[DO]` **Root README.** GitHub shows root README first; copy `devlog/SYSTEM.md`'s top section there. Definition of done: name, problem, the 6-scanner + 4-node architecture, golden-test table, deploy instructions.
- [ ] 🟠 `[DO]` **Deploy the live demo.** `./gcp.ps1 -Action deploy` is written but never run to a public URL. Definition of done: live URL where a scan of a demo repo shows a real finding (e.g. `face-api` import → AI Act Art 5). Fallback if blocked: 60-second Loom of a real scan.
- [ ] 🟡 `[DO]` **Quantify retrieval.** recall@k on the 6 golden queries + a citation-precision number for the legal-article mapping. Definition of done: a metrics table in the README with command + date provenance. (RAGAS harness idea from 01 §4.3 — the minimal recall@k version is enough; don't gold-plate.)
- [ ] 🟡 `[DO]` **Prepare the HITL rationale** (answer, not code): the supervisor deliberately removed human-in-the-loop because deterministic findings need no pause; "Critical findings could gate through an approval step" is the production answer. Write it into the defensibility notes.
- [ ] ⚪ `[DO]` **`INTERVIEW_GUIDE.md`** (Week 15): scanner-pipeline walkthrough, why LLM is out of the hot path, the RRF fusion decision, cost story.
- [ ] ⚪ `[DO]` **Cost ledger per scan** surfaced (01 §4.4) — `cost_tracker` exists; report a $/scan figure.

### C. Delete

- [ ] 🔴 `[DELETE]` Empty path-with-spaces artifact dirs: `srcagents`, `.githubworkflows`, `testsunit`, etc.
- [ ] 🔴 `[DELETE]` `frontend/ts_errors.txt`
- [ ] 🔴 `[DELETE]` (or clearly quarantine) `legacy_prototypes/` tree

### D. Explicitly do NOT

- ColPali/multimodal PDF extension (01 §4.2) — cut per v1.3; concepts-only now.
- Re-adding HITL as a feature — rationale answer only.

### E. Done when

One name everywhere · root README real · live URL (or Loom) · recall@k + citation-precision table committed · cruft gone · HITL answer written.

---

## 4. MedGemma — `project_5_Finetune_MeedGeema`

**Lane: AI/ML Research lead (10%, applications from Week 8). HARD DEADLINE: everything below lands by end of Week 7.**

### A. Baseline — verify

- [ ] `[VERIFY]` Adapter public on HF Hub: `sahabajalam/Med_scribe_V2` (+ local `models/doctor-scribe-lora/`)
- [ ] `[VERIFY]` Training config real: 4-bit NF4 QLoRA, r=16 / α=32, 6 target modules, ~30M trainable (0.69%), 500 steps on T4 ~10h, loss 2.00→0.02
- [ ] `[VERIFY]` Train/val/test JSONL splits over 20 specialties; `compare_models.py` + `evaluate_finetuned.py`; `comparison_results.json` exists
- [ ] `[VERIFY]` Pydantic SOAP schema; FastAPI serving with lazy model cache; Vite/TS comparison frontend with built `dist/`
- [ ] `[VERIFY]` CI, pre-commit, ruff, unit + integration tests pass

### B. To do

- [ ] 🔴 `[DO]` **Fill the HF model card — THIS WEEK, ~30 min.** The public card is the default PEFT stub ("[More Information Needed]" everywhere) — an active credibility-killer on a public page for a project pitched as a verifiable artifact. Definition of done: base model, data recipe + synthetic-data statement, hyperparameters, eval metrics with provenance, intended use, limitations — all filled on the live HF page.
- [ ] 🟡 `[DO]` **Reproducible held-out eval** (Week 6, curriculum Day 41): 30-note test set → ROUGE-L, BERTScore, format-compliance, committed as JSON with split + command + date + commit-SHA. Definition of done: a reviewer can re-run one command and get the README's numbers. Until this lands, never quote "97% cost reduction / ROUGE-L 0.76" without "held-out provenance being committed".
- [ ] 🟡 `[DO]` **Cost ledger per `/convert`** + monthly burn projection (04 §4.3). Fix the cost table while in there — it currently shows two different GPT-4 annual figures.
- [ ] 🟡 `[DO]` **Deploy the demo or Loom it.** `dist/` is built, `gcp.ps1` + nginx Dockerfile present. Definition of done: live compare-models URL, or a 60-second walkthrough recording linked in README.
- [ ] 🟡 `[DO]` **Synthetic-data limitation up front** in README + model card: "synthetic by design for a reproducible public demo; production needs de-identified corpora under DUA."
- [ ] 🟡 `[DO]` **Fix the small tells:** clone-URL mismatches (`doctors-scribe-qlora` / `medgeema-soap` / `Med_scribe_V2` — one canonical), notebook name (README says `kaggle_w_notebook.ipynb`, disk has `finetune.ipynb`).
- [ ] ⚪ `[DO]` **`INTERVIEW_GUIDE.md`** (Week 15): why QLoRA over full fine-tune, why r=16, ROUGE-L vs BERTScore trade-off, the format-compliance check design, what you'd change with real EHR data.

### C. Explicitly do NOT

- PHI-redaction round-trip eval (04 §4.5) — optional stretch only if Weeks 5–7 run ahead.
- Re-training / bigger base model — the artifact is done; the work is provenance.

### E. Done when (all by end of Week 7)

HF card filled · eval JSON with provenance committed · $/convert stated · demo live or Loomed · synthetic-data statement public · URLs/names consistent.

---

## 5. Supporting projects — light-touch only

### MIMIC GraphRAG — `project_3_Mimic_Graphrag` (FDE + Agentic support)

- [ ] `[VERIFY]` 1,500-patient PoC slice runs on free-tier Aura (the "deployable slice of a 53K-patient / 10.8M-node dissertation system" story)
- [ ] `[VERIFY]` 12 FastAPI endpoints, RRF fusion, PubMed ingestor (`pubmed_ingestor.py`) still functional
- [ ] 🟡 `[DO]` If it doesn't stand up in <1 h of fixing: record one Loom while it works and pin the story to that. Do not sink hours here.

### Azure PdM — `project_6_azure-predictive-maintenance` (DS fallback support)

- [ ] `[VERIFY]` Headline numbers traceable: F1 0.908, AUC-ROC 0.999, ECE 0.0020 on 876,100 rows; XGBoost+Platt 12× ECE win; $500/$10,000 cost-ratio threshold; `/predict/batch` 3s→25ms
- [ ] 🟡 `[DO]` (Only if DS fallback fires at Wk 8) Surface the calibration plot + cost-threshold chart in the README.

### multiagent-ml-flow (Agentic proof-point support)

- [ ] `[VERIFY]` 12-node LangGraph + SQLite checkpointer, bounded 4-iteration Gemini planner with 3 MCP tools, BigQuery `decision_audit` (partitioned/clustered), WIF CI, single Cloud Run service
- [ ] No DO items — it feeds HUNT_LIST proof points only. Keep it runnable; don't polish.

---

## 6. Cross-portfolio checklist (applies to every front-line repo)

- [ ] 🔴 One reconciliation pass: every number quoted in HUNT_LIST_FRAMINGS.md, 03 resume variants, SYSTEM.md, READMEs, and portfolio entries matches what `git`/the repo actually shows.
- [ ] 🟠 Every front-line project surfaces ≥1 quantified production metric (cost, latency, eval pass-rate) in its README headline — 07 §3.3: production metrics > model metrics > framework fluency > credentials.
- [ ] 🟠 Every front-line project has a live URL or a ≤3-min Loom. Current state: only Credit_Scorer is live.
- [ ] ⚪ Every front-line project has an `INTERVIEW_GUIDE.md` (only Credit_Scorer has one today). Week-15 batch task.
- [ ] ⚪ Week-15 README standard per 09: 3-sentence problem statement + measured metrics + arch diagram + demo link, metrics front-loaded.

## 7. Suggested Claude Code workflow per repo

1. Open the repo in Claude Code, paste that project's section from this doc.
2. Run the `[VERIFY]` items first — anything false converts to a `[DO]` at 🔴 priority (a claimed-but-missing feature is worse than a missing feature).
3. Do 🔴 items in the same session; schedule 🟠/🟡 against the plan weeks; leave ⚪ for the Week-15 polish window.
4. After each session, update the numbers in HUNT_LIST / 03 / SYSTEM.md if anything changed, and tick items here.

**Iron Rule #2 applies throughout: verify and package what exists; build only what a checklist item explicitly defines. If a task isn't on this list, it's a rabbit hole.**
