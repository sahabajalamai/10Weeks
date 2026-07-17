# Hunt-list framings — 10 archetypes

Field-by-field values to paste into `/profile` → Hunt-list framings. Each
archetype has three fields: **Positioning** (1–3 sentences), **Proof points**
(title + evidence), **Linked stories** (story titles to tick).

Pitched at intern / early-career level (matches existing "As An intern" on
Agentic). All proof points are grounded in `project_docs/` — no invented
metrics. Where a number isn't extractable I keep the bullet evidence-only.

Story-title shortcuts used below (tick the ones with matching titles in the
Linked stories picker):

- DEV-JOURNAL = "Built a meta-tool to mine my own dev history for interview stories"
- REVERSE-CLI = "Reverse-engineered an open-source CLI agent into a production web platform"
- LLM-GUARDRAIL = "Added a deterministic guardrail to catch LLM hallucinations in job evaluations"
- META-STORIES = "Built a meta-tool to extract interview stories from my own build history"
- MED-LLM = "Fine-Tuned Medical LLM for Clinical Documentation" / "Fine-tuning a medical LLM for cost-effective clinical documentation"
- ALLOYCODE = "Auditing AI-generated code for security and quality"
- ALLOYNEXT = "Developing an AI-powered job application automation system"
- EUAI = "Automating EU AI Act compliance with a multi-agent system"

---

## 1. Agentic Systems Engineer  (PRIMARY)

### Positioning

Early-career engineer who builds LLM agent loops end-to-end: LangGraph state machines, tool-using planners, and the evaluation harnesses that keep them honest. Currently looking for an intern / junior role where I can ship agent features against real workloads, not toy demos.

### Proof points

| Title | Evidence |
|---|---|
| 12-node LangGraph orchestrator with replay | `src/graph/builder.py` in project_multiagent-ml-flow — SQLite checkpointer, conditional voting/LLM branches |
| Bounded Gemini function-calling planner | `src/graph/nodes/planner.py` — 4-iteration loop with 3 MCP tools (BigQuery audit, dataset profile, model registry); heuristic fallback when no API key |
| 3-layer decision engine (policy → vote → LLM) | Layer 1 deterministic rules, Layer 2 confidence-weighted vote, Layer 3 Gemini only on split votes — `docs/LEARNINGS.md` §2 |
| Multi-agent credit risk with compliance critic | Credit Scorer: independent Gemini critic dissents from explainer's narrative; SqliteSaver checkpoints every state transition |
| Block A–G evaluator pipeline | AlloyNext: 7 LLM-scored blocks (A–G); fast-tier A–F in parallel + smart-tier G legitimacy gate (`src/evaluators/block_evaluator.py`). Block H is deterministic ATS keyword regex, not LLM-scored. |

### Linked stories

- ALLOYNEXT
- EUAI
- LLM-GUARDRAIL
- REVERSE-CLI

---

## 2. AI / ML Research

### Positioning

Applied-research mindset focused on calibration, fine-tuning, and evaluation rather than novel architectures. Interested in roles where the work is "make a known technique actually behave on a hard distribution," not "publish a new model."

### Proof points

| Title | Evidence |
|---|---|
| QLoRA fine-tune of MedGemma-1.5-4B-IT | NF4 4-bit + double quant, LoRA r=16/α=32 over 6 target modules, ~0.69% trainable params — `src/training/config.py` |
| Held-out clinical SOAP metrics | ROUGE-L 0.76, BERTScore F1 0.87, four-section format compliance 95% (MedGemma `README.md:24-29`) |
| Calibration over accuracy | XGBoost + Platt beats Random Forest 12× on ECE (0.0020 vs 0.025) — Azure predictive maintenance, `LEARNINGS.md` §4 |
| Format-compliance as a hard eval signal | Added explicit four-section presence check alongside ROUGE-L / BERTScore — `src/evaluation/evaluate.py:167-171` |
| Adapter published on HuggingFace | `sahabajalam/Med_scribe_V2` — open artefact, reproducible |

### Linked stories

- MED-LLM
- LLM-GUARDRAIL

---

## 3. AI Solutions Architect

### Positioning

I sketch end-to-end AI systems and then build the slice that proves the architecture works — the orchestrator, the eval harness, the cost model. Looking for an intern role that pairs me with a customer-facing senior who owns the relationship while I own the build.

### Proof points

| Title | Evidence |
|---|---|
| GraphRAG over MIMIC-IV + live PubMed | Neo4j graph traversal + native vector index fused via Reciprocal Rank Fusion; 12 FastAPI endpoints — `src/api/context_service.py` |
| Multi-agent compliance pattern | Credit Scorer: deterministic SHAP first, LLM narrative second, independent critic third — separates facts from synthesis |
| LangGraph + Vertex AI + BigQuery audit | project_multiagent-ml-flow: 12-node graph + Vertex Model Registry + partitioned BigQuery `decision_audit` table |
| Static EU AI Act / GDPR scanner | AlloyCode: maps AI codebases to specific regulatory articles; pivoted from free-text RAG to deterministic scan |
| Per-query cost model with baseline comparison | Hybrid cost ($0.08) vs manual review vs GPT-4 long-context — `src/metrics/financial_tracker.py` (MIMIC) |

### Linked stories

- EUAI
- ALLOYCODE
- ALLOYNEXT

---

## 4. AI Transformation / Enablement

### Positioning

I treat "adopting AI" as a tooling problem: deterministic guardrails, audit trails, and cost ceilings beat enthusiasm. The compliance scanner and audit-table patterns I've built are the kind of plumbing a transformation team needs before it can scale internal AI use.

### Proof points

| Title | Evidence |
|---|---|
| EU AI Act + GDPR static scanner | AlloyCode: maps AI codebase patterns to concrete regulatory clauses — turns compliance into a CI check |
| Decision-audit table for every model run | BigQuery `alloy_mlflow.decision_audit`, partitioned by date, clustered by dataset + action — `src/graph/run.py:92` |
| Compliance critic that can dissent | Credit Scorer: independent Gemini call with no SHAP context audits its own explainer's narrative pre-decision |
| Dev-journal CLI for build-history capture | AlloyNext: synthesises Claude Code transcripts into per-project `description.md` so AI-assisted work stays traceable |
| Cost ceilings via tier routing | AlloyNext Block A–G: smart tier only when fast tier yields low confidence — pattern reusable for org-wide LLM rollout |

### Linked stories

- EUAI
- ALLOYCODE
- DEV-JOURNAL
- META-STORIES

---

## 5. Backend / Software Engineer

### Positioning

Backend-leaning generalist comfortable across Python / FastAPI / Postgres and a TypeScript / Next.js frontend when I have to. Strongest when the work is service design, data-layer correctness, and keeping a multi-surface system coherent.

### Proof points

| Title | Evidence |
|---|---|
| FastAPI backend, ~45 endpoint paths | AlloyNext `src/api.py` modular sub-routers — jobs, evaluations, resumes, outreach, interviews, offers, auth |
| 39 SQL migrations (v003–v039) across feature surfaces | AlloyNext `src/db/migrations/` — soft-delete, archetype tags, concept inventory, feedback loop, RLS |
| Vectorised inference endpoint | `POST /predict/batch` cut fleet inference ~3s → ~25ms vs 100 per-machine calls — `src/serving/api.py:533` (Azure) |
| Next.js 16 + React 19 frontend | AlloyNext: ~28,800 LOC across 121 TS/TSX files; profile, scanner, jobs pipeline, resume builder, interview prep |
| Word-boundary regex archetype matcher | Replaced substring containment that matched "ai" inside "said" — shared compiled pattern cache (`src/scanner/runner.py`) |
| Liveness probe doubles as JD scraper | 6-worker concurrent probe in `src/scanner/runner.py:26` — one HTTP call serves both checks |

### Linked stories

- ALLOYNEXT
- REVERSE-CLI
- DEV-JOURNAL

---

## 6. Data Engineer

### Positioning

I lean toward the data-platform side when a project crosses a certain size: BigQuery audit tables, Neo4j ingestion, partitioning + clustering choices, and keeping the warehouse honest. Comfortable with the difference between "it loaded" and "it loaded the right thing."

### Proof points

| Title | Evidence |
|---|---|
| Partitioned + clustered BigQuery audit table | `alloy_mlflow.decision_audit`, partitioned by `DATE(decided_at)`, clustered by dataset + action — `sql/decision_audit.sql` |
| MIMIC-IV → Neo4j ingestion at scale | Architecture validated at 53K patients / 10.8M nodes / 13.3M relationships on Neo4j Aura (MSc dissertation) |
| Vector-store consolidation | ChromaDB → Weaviate → Neo4j native vector index: collapsed two drivers into one (768-dim Gemini embeddings) |
| PubMed real-time sync ingestor | `src/ingestion/pubmed_ingestor.py` — Biopython E-utilities, incremental sync into the graph |
| 42-feature relational pipeline | 5 Azure tables → 3h/12h/24h rolling stats + days-since-maintenance per component + 24h error counts |
| Config-driven dataset onboarding | 6 dataset YAMLs across 4 domains; adding a new one is a YAML drop, zero code changes (`configs/datasets/`) |

### Linked stories

- ALLOYNEXT
- EUAI

---

## 7. Data Scientist

### Positioning

I treat calibration and threshold choice as first-class. Comfortable running model-vs-model leaderboards on identical chronological splits, picking the right calibration method, and tuning thresholds against cost ratios rather than the default 0.5.

### Proof points

| Title | Evidence |
|---|---|
| Calibrated XGBoost for failure prediction | F1 0.908, AUC-ROC 0.999, ECE 0.0020 on 876,100 hourly rows (Azure, MLflow run v1) |
| Champion-vs-challenger leaderboard | Logistic regression / Random Forest / XGBoost on identical chronological splits; chose XGBoost + Platt for 12× lower ECE |
| Cost-aware threshold | Tuned against $500 planned vs $10,000 unplanned cost ratio (Azure dashboard `cost-impact` panel) |
| Counterfactual fairness check | Credit Scorer: protected-attribute swap test runs alongside SHAP before the explainer is allowed to draft |
| Champion model on UK credit data | Credit Scorer: XGBoost test AUC 0.766, Brier 0.076 — selected from leaderboard against LightGBM, CatBoost, logistic regression |
| Killed `Math.random()` demo theatre | Replaced browser-side noise inputs with deterministic real-history snapshot picker so calibration claims stay defensible |

### Linked stories

- LLM-GUARDRAIL
- MED-LLM

---

## 8. DevOps / SRE

### Positioning

Comfortable on the GCP side: Cloud Run, Cloud Build, Workload Identity Federation, Artifact Registry, and the messy substitution / Secret Manager edge cases that swallow a day if you don't recognise them. Not a senior SRE — an early-career engineer who has shipped enough containers to know what breaks.

### Proof points

| Title | Evidence |
|---|---|
| Single Cloud Run service for Next + FastAPI | Collapsed 3 services → 1 by mounting Next's static export under FastAPI `StaticFiles` (`Dockerfile.cloudrun`, multiagent-ml-flow) |
| Cloud Build + Artifact Registry pipeline | `cloudbuild.yaml` + `Dockerfile.backend`; PowerShell orchestrator in `pipeline.ps1` / `gcp.ps1` (AlloyNext) |
| Substitution / Secret Manager debugging | Documented `$COMMIT_SHA`-empty-on-manual-submit and `availableSecrets` permission cases in `DEVLOG.md` §2 + §4 |
| Workload Identity Federation for CI | GitHub Actions deploys to Vertex / Cloud Run without long-lived service-account keys (multiagent-ml-flow) |
| Pinned MLflow model version | Switched from `latest` to pinned `MODEL_VERSION` env var after a broken v2 caused serving load failures (`src/serving/api.py:58`) |
| Multi-stage uv-based Docker image | `Dockerfile.cloudrun` — uv install + slim runtime, keeps cold start manageable |

### Linked stories

- ALLOYNEXT
- REVERSE-CLI

---

## 9. Forward Deployed Engineer

### Positioning

The FDE pattern — ship the integration, write the internal tool, watch a real user fail with it, iterate — is how I prefer to work. Honest scope: I haven't done this with a paying customer; the same loop ran against me as the sole user of AlloyNext for ~40 commits over 60 days.

### Proof points

| Title | Evidence |
|---|---|
| Dogfooding-driven nav refactor | Dropped Pipeline / Voice / Archetypes routes after using the app daily; reordered by usage frequency (commits e4427d2, 743a5cd, ff31061) |
| Dev-journal CLI for transcript capture | Synthesises Claude Code session transcripts into a per-project `description.md` and imports into the resume builder (commit 0508d7a) |
| Chrome extension companion | Browser extension captures jobs from any page into the same pipeline as the scanner (`extension/` directory) |
| PoC slice of a research codebase | MIMIC: shipped a 1,500-patient PoC of a 53K-patient dissertation system so it runs on free-tier Aura, redeployable cheaply |
| Job-application loop, 40 commits in 60 days | 40 of 49 repo commits in the trailing 60 days (`git log --since="60 days ago"`) — sustained feature delivery against own use |

### Linked stories

- ALLOYNEXT
- DEV-JOURNAL
- META-STORIES

---

## 10. LLMOps / Inference Platform

### Positioning

I think about LLM systems as cost surfaces first, capability surfaces second: which call goes to which tier, when does grounded search actually pay for itself, what's the hard cap if something loops. Early-career — I've made these decisions on my own projects, not at production scale.

### Proof points

| Title | Evidence |
|---|---|
| Two-tier Gemini routing | Fast tier `gemini-2.5-flash-lite` for Blocks A-F in parallel + smart tier `gemini-2.5-flash` only for Block G legitimacy gate (`src/evaluators/block_evaluator.py`) |
| Conditional smart-tier spend | Verdict only unlocks after legitimacy clears, so smart-tier evaluator cost is gated, not unconditional |
| Bounded planner with hard iteration cap | Gemini function-calling loop capped at 4 iterations + 3 MCP tools — `src/graph/nodes/planner.py` |
| Heuristic fallback on missing API key | Planner falls back to deterministic strategy when `GOOGLE_API_KEY` absent, so demos and tests never hard-fail |
| Cost ledger per evaluation | Per-eval cost footnote rendered on each Block A–G result (commit d32d427); cost-of-LLM-on-every-decision tracked in `docs/LEARNINGS.md` §2 |
| Embedding consolidation | Dropped ~1GB SentenceTransformer fallback in MIMIC; Gemini-only embedder, system fails closed on missing key |

### Linked stories

- ALLOYNEXT
- LLM-GUARDRAIL
- EUAI

---

## Notes for paste-in

- For the **Positioning** field, paste the prose under each archetype's heading. The textarea accepts 1–3 sentences; everything above is sized for that.
- For **Proof points**, the form takes one row at a time (Title + Evidence). Use the **Title** column as the row's title field and the **Evidence** column as the row's evidence/project/metric field.
- For **Linked stories**, tick the checkboxes matching the SHORT NAMES I used above. If a story title in your account doesn't exactly match, the closest title wins — don't invent matches.
- The Agentic archetype already has "As An intern" in the Positioning field. Replace it with the one above (or keep that opening line if you prefer — the framings I drafted assume intern-level positioning throughout).
