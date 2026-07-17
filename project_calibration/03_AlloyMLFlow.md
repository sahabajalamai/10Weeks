# AlloyMLFlow — Calibration Plan

> ⚠️ **Brand-label migration (2026-06-13).** Per the reconciliation at the top of `../plan/08_FOUR_MONTH_BLENDED_PLAN.md`, the **"AlloyMLFlow" calibration-doc label now applies to Credit_Scorer**, not to the original `project_multiagent-ml-flow` target. Active Phase is **3** (Jun 9 – Jun 22), not 2.
>
> - **Active working doc** for the Phase 3 audit: [`03a_AlloyMLFlow_whiteboard.md`](03a_AlloyMLFlow_whiteboard.md).
> - **Active project path:** `D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer\`.
> - **How to use this doc going forward:** read once end-to-end as the *kind* of calibration playbook to follow (defensibility audit → Cloud Run demo polish → 1–2 differentiators picked from the "what to add" list below). Do **not** treat the §1 verified-current-state or §4 priority-order as a per-line checklist — they were written for the original 12-node `project_multiagent-ml-flow` and Credit_Scorer is a 7-node + Neo4j + Next.js + MCP architecture. Treat the deltas as audit findings, not as gaps.
> - The original `project_multiagent-ml-flow` Phase 2 calendar window (May 26 – Jun 8) is past; that project is no longer the active target.

---

## Original Phase 2 plan (preserved for reference)

**Path:** `D:\60 Days\Projects\Portfolio_Series\project_multiagent-ml-flow\`
**Current state:** local-runnable, Cloud Run-ready, ~complete architecture, no public demo
**Calibration goal:** ship a polished public demo + fill the PyTorch / A/B / Grafana gaps in 2 weeks

---

## 1. Current state — verified

Intelligent ML orchestrator for tabular ML. A 12-node LangGraph runs the full lifecycle (data → cleaning → features → training → eval → policy → voting → llm_reasoning → human_review → deployment → monitoring) with a 3-layer decision engine: deterministic rules (Layer 1), confidence-weighted agent voting (Layer 2), Gemini fallback on split votes (Layer 3, with graceful no-op if API key missing).

**Stack:** LangGraph 0.2.60 + SqliteSaver; scikit-learn 1.4 + XGBoost + LightGBM + CatBoost + Optuna + SHAP + Fairlearn; Gemini 2.0 Flash via 3 MCP planner tools (BigQuery audit, dataset profile, model registry); Vertex AI Model Registry; partitioned + clustered BigQuery `decision_audit` table (partition: `DATE(decided_at)`, cluster: dataset_id + action); OpenTelemetry + structlog + Prometheus; FastAPI serving; Next.js 14 frontend; uv-based multi-stage Docker; 6 dataset YAMLs across 4 domains (telco, finance, healthcare, HR).

**The 12 nodes:** planner → data → cleaning → features → training → evaluation → policy → voting → llm_reasoning → human_review → deployment → monitoring. State schema `PipelineState` is a TypedDict with run_id, dataset_cfg, strategy, planner_trace, *_path artifacts, eval_metrics, policy_result, votes, llm_reasoning, decision, deploy_result, monitor_result, errors (annotated list).

**Tests:** unit (test_evaluation_agent, test_health_checker, test_model_registry, test_policy_engine, test_trainer) + integration (test_rollback_flow) + base (test_base_agent, test_structured_logging, test_tracing). Coverage enabled.

**Novel:** Layer 3 fallback preserves Layer 2 result verbatim if Gemini fails — bullet-proof for demo. Claimed cost ~$3/mo vs ~$150/mo pure-LLM (ARCHITECTURE.md). 3 BigQuery views (`v_decisions_daily`, `v_layer_trigger_rate`, `v_fairness_by_dataset`) ready for Looker dashboards.

---

## 2. JD coverage today

This project carries: Python (82.5%), LangGraph/Agents (14.4%), classical ML (XGBoost/LightGBM/CatBoost), MCP (rising), FastAPI (10.7%), Docker (31%), CI/CD (29.3%), explainability (SHAP), fairness (Fairlearn), GCP cloud, OpenTelemetry observability. Major holes: no public demo URL, no PyTorch (22% of JDs), no Grafana dashboard wired (data exists), no A/B testing framework on top of existing shadow/canary, evaluation is unit-tests not RAGAS-style golden-set-against-orchestration-decisions.

---

## 3. Gaps this project will fill

1. **PyTorch (22% of JDs)** — one DL model alongside the sklearn family. Doesn't have to win on accuracy; has to exist on the leaderboard.
2. **Live public demo URL** — currently local-only despite Cloud Run readiness.
3. **A/B testing framework** — shadow/canary nodes already exist in `deployment_node`; missing the statistical comparison (chi-square + Mann-Whitney) on outcomes.
4. **Grafana dashboard** — OTel + Prometheus + BigQuery views are wired; Grafana is the visible artifact missing.
5. **Evaluation framework over Layer 2 voting agreement** — measure: how often does Layer 3 LLM override the voting consensus? When it does, is the LLM right? Closes the 4.5% "evaluation frameworks" JD gap with something domain-specific.

---

## 4. Recommended additions (priority order)

### 4.1 Deploy to public Cloud Run URL with a clean demo path
- **Goal:** one URL a recruiter can open in 5 seconds and see a working ML orchestration run.
- **What:**
  - `gcloud run deploy alloy-ml-flow --image=... --region=europe-west2 --allow-unauthenticated` (or via existing `deploy_cloudrun.sh`)
  - Add a "Run a demo dataset" button on the Next.js frontend that triggers `POST /run?dataset=diabetes_prediction&mode=demo`
  - Demo mode: pre-load a small split, run the graph synchronously with timeouts, stream node-by-node progress via SSE
  - README front-loads the demo URL + 30-second Loom + comparison table
- **Differentiator phrasing (README line):** "Live demo runs the 12-node pipeline on a healthcare dataset in <60 s end-to-end. Decision audit visible in `/audit`. Cost per run: ~$0.003."
- **Effort:** 4–6 hr (mostly Cloud Build config + frontend button + README)
- **Defensibility check:** can you whiteboard the 12-node graph from memory in 5 min? Can you explain Layer 3 graceful fallback in 90 seconds?

### 4.2 Add one PyTorch tabular model alongside sklearn family
- **Goal:** close the 22% PyTorch JD gap with a real artifact, not a claim.
- **What:**
  - Pick **diabetes_prediction** (small, healthcare, deep-learning-defensible).
  - Add `src/models/torch_tabnet.py` implementing TabNet or a simple 3-layer MLP with embeddings for categorical features.
  - Register the new model in `src/training/trainer.py` so it's selected by the planner when the dataset config lists `pytorch_tabnet` as a candidate.
  - Run leaderboard: PyTorch model vs XGBoost vs LightGBM. Pick winner by AUC, calibration (Brier), AND fairness gap (demographic parity).
  - One paragraph in the README explaining when PyTorch wins on tabular (rarely vs XGBoost) and why we still include it (skills signal + deep-learning ready).
- **Differentiator phrasing:** "Leaderboard across 4 models per dataset; PyTorch TabNet ranks 3rd on diabetes_prediction (AUC 0.847 vs XGBoost 0.871) but provides the embeddings layer when categorical cardinality > 100."
- **Effort:** 6–8 hr (TabNet implementation + training integration + leaderboard run)
- **Defensibility check:** can you explain why XGBoost typically beats DL on tabular? Can you sketch TabNet's attention-based feature selection on a whiteboard?

### 4.3 Wire Grafana on top of existing OTel + Prometheus + BigQuery
- **Goal:** make the existing observability visible in a screenshot.
- **What:**
  - Spin up Grafana Cloud free tier (or self-host via docker-compose) and point it at the Prometheus endpoint exposed by FastAPI.
  - Build 4-panel dashboard: (a) p50/p99 latency per node, (b) Layer 3 trigger rate over time, (c) fairness violations per dataset (from BigQuery view), (d) cost per run rolling 7-day.
  - Export dashboard JSON to `dashboards/grafana_alloy_ml_flow.json` in the repo.
  - Screenshot the dashboard live → embed in README.
- **Differentiator phrasing:** "Live Grafana dashboard tracks Layer 3 trigger rate (5% baseline); when it spikes >10%, drift detection should be re-run. Wired via OpenTelemetry → Prometheus → Grafana Cloud."
- **Effort:** 2–3 hr
- **Defensibility check:** can you defend why p99 latency matters more than p50 in ML orchestration? Can you explain what "Layer 3 trigger rate spike" indicates?

### 4.4 A/B testing framework on top of existing shadow/canary
- **Goal:** add the statistical comparison that makes shadow/canary defensible to a Data Scientist interviewer.
- **What:**
  - `src/serving/ab_compare.py`: function takes two model versions + a test traffic slice → returns chi-square on alert rates + Mann-Whitney U on score distributions + practical-significance threshold.
  - Wire as a post-deployment step in the `monitoring` node when the registry shows two active versions.
  - Document the statistical choice: chi-square for binary outcomes, Mann-Whitney for ordinal/continuous, why not t-test (non-normal score distribution).
- **Differentiator phrasing:** "Shadow deployments score against the live model on identical traffic; chi-square (p<0.05) + Mann-Whitney trigger automatic rollback within 24 h if the new model is worse."
- **Effort:** 2–3 hr
- **Defensibility check:** can you derive when chi-square fails (cells <5)? Can you whiteboard the difference between A/B and multi-armed bandits?

### 4.5 Eval framework over Layer 2 voting agreement
- **Goal:** measure orchestration quality with a number, not assertion.
- **What:**
  - Define a 30-decision golden set: 30 manually-labelled "correct deployment decision" outcomes across the 6 datasets.
  - For each, run the orchestrator and record (Layer 2 vote, Layer 3 override?, final decision, ground truth).
  - Metrics: Layer 2 agreement rate, Layer 3 override accuracy, end-to-end decision accuracy, cost per correct decision.
  - Add to CI: `pytest tests/eval/test_golden_decisions.py` runs the 30-decision suite on every PR, fails if accuracy drops >10% from baseline.
- **Differentiator phrasing:** "30-decision golden set evaluates the orchestrator end-to-end. Current accuracy: 27/30 = 90%. Layer 3 LLM corrects Layer 2 voting in 4/30 cases; correct in 3 of those 4."
- **Effort:** 4–6 hr
- **Defensibility check:** can you defend the choice of 30 as enough? Can you explain how the golden set was labelled and what bias it carries?

---

## 5. Differentiator artifact

**A single README section titled "Cost vs Capability" with three rows of real numbers** (cost per decision · accuracy on golden set · latency p99), comparing AlloyMLFlow's 3-layer routing against (a) pure-Gemini-baseline, (b) pure-sklearn-no-LLM baseline. Each row backed by an actual log run, not a claim.

Plus a Grafana screenshot of Layer 3 trigger rate over a week of demo traffic.

This single artifact answers two interview questions simultaneously: "How would you optimise LLM costs?" and "How do you know your orchestration is right?"

---

## 6. What NOT to add

- ❌ More datasets — 6 across 4 domains is enough.
- ❌ AWS overlay.
- ❌ Real Kubernetes (Cloud Run suffices; Helm chart adds nothing for a single-service demo).
- ❌ TensorFlow path — PyTorch covers DL; TF is dropping in JD frequency.
- ❌ Real-time inference under heavy load — this is a *batch orchestrator*, not a real-time serving system. Don't blur the story.
- ❌ A second LangGraph subgraph — keep the 12-node graph as the one architectural story.
- ❌ Multi-model fine-tuning — that's AlloyNext's lane (LoRA). Don't duplicate.
- ❌ Web UI redesign — the existing Next.js frontend is enough; polish copy + the demo button, don't restyle.

---

## 7. Defensibility checklist

- [ ] **Whiteboard the 12-node graph** from memory in under 5 min. Name each node, its input/output state keys, and which nodes are conditional.
- [ ] **Defend the 3-layer architecture** against the obvious alternative (pure-LLM-with-tool-calls). Cost + reliability + auditability angles.
- [ ] **Explain Layer 3 graceful fallback** in 90 seconds — what happens when Gemini API call fails, why we preserve Layer 2 verbatim, and what we'd do if Layer 2 also failed (escalate to human_review).
- [ ] **Defend MCP tools over direct function calls.** What does MCP give you that a regular function-calling planner doesn't? (Answer: tool-discovery via protocol, transport-agnostic, capability negotiation.)
- [ ] **Defend BigQuery partition + cluster choices** — why partition by date, why cluster by dataset_id + action, what queries does this optimise for?
- [ ] **Defend the dataset YAML pattern** — why config-as-data, what breaks when domain shifts (e.g. new fairness criterion).
- [ ] **Defend chi-square vs Mann-Whitney** for A/B testing — when each fails, when to use bootstrap.

**Top 10 likely interview questions:**
1. Walk me through the 12-node graph end-to-end.
2. Layer 3 cost claim — show me the math.
3. What if Layer 2 voting agrees 100% always? How do you know it's not just rubber-stamping?
4. SHAP vs LIME vs PDP — when does each fail?
5. Why XGBoost over LightGBM? Why both in the leaderboard?
6. How do you detect concept drift without labels?
7. Walk me through the BigQuery audit schema design.
8. The planner has 3 MCP tools — what if a 4th tool is needed at runtime? How does MCP help?
9. Demographic parity vs equalised odds — when does each lie?
10. How would you scale this from 6 datasets to 60? What breaks first?

---

## 8. Time budget

| Track | Weekly hours | Total project hours | Calendar weeks |
|---|---|---|---|
| Low (15) | ~12 | ~18 hr | 2 weeks tight (drop A/B + eval) |
| Mid (20) | ~15 | ~25 hr | 2 weeks (default) |
| High (27–30) | ~20 | ~30 hr | 2 weeks comfortable; add a second PyTorch model |

---

## 9. Order of operations within Phase 2 (May 26 – Jun 8)

### Week 2 (May 26 – Jun 1)
| Day | Block A (project) | Block B (apply) |
|---|---|---|
| Mon May 26 | Re-read `src/graph/builder.py` + `src/graph/run.py` end-to-end | 4 Backend roles + 4 T2 |
| Tue May 27 | Whiteboard 12-node graph cold (defensibility test #1) | 4 apps |
| Wed May 28 | Add Cloud Run deploy + demo button (Add 4.1) | 4 apps |
| Thu May 29 | Public demo URL live; README front-load + Loom 30 s | 4 apps |
| Fri May 30 | Wire Grafana (Add 4.3) + dashboard JSON committed | 4 apps + 1 mock |
| Sat May 31 | Buffer / Sunday review prep | rest |
| Sun Jun 1 | Sunday review in `_log.md` | rest |

### Week 3 (Jun 2 – Jun 8)
| Day | Block A (project) | Block B (apply) |
|---|---|---|
| Mon Jun 2 | PyTorch TabNet skeleton (Add 4.2) | 4 apps |
| Tue Jun 3 | TabNet training run; integrate to leaderboard | 4 apps |
| Wed Jun 4 | A/B framework chi-square + Mann-Whitney (Add 4.4) | 4 apps |
| Thu Jun 5 | 30-decision golden set labelled + eval script (Add 4.5) | 4 apps + 1 mock |
| Fri Jun 6 | Blog post: "Cost vs Capability — 3-Layer ML Orchestration" | 4 apps |
| Sat Jun 7 | Buffer + polish README + screenshots | rest |
| Sun Jun 8 | Phase 2 retro + start Phase 3 prep | rest |

---

## 10. Apply-to-jobs hook

| Resume variant | Companies (Tier 1) | Pitch one-liner using this project |
|---|---|---|
| A Agentic | Anthropic, OpenAI, ElevenLabs, PolyAI, Mistral, Cohere, DeepMind, Stability | "Shipped a 12-node LangGraph ML orchestrator with 3-layer decision routing; Layer 3 trigger rate 5% drove cost from $150/mo to $3/mo on real workloads." |
| B Backend | Datadog, Sentry, GoCardless DS, GitLab AI team | "Production batch orchestrator: FastAPI + LangGraph + BigQuery audit table (partitioned + clustered) + OpenTelemetry traces + Grafana dashboard." |
| LLMOps (adjacent) | Workday-listed enterprises (GSK, AstraZeneca, RELX) | "Cost-optimised LLM routing on top of XGBoost; deterministic rules first, agent voting second, Gemini fallback only on split votes (5% of decisions)." |

**Specific JD keywords this project provides:** LangGraph, MCP, cost optimization, BigQuery, Vertex AI, SHAP, Fairlearn, drift detection, A/B testing, golden-set evaluation, PyTorch, TabNet, observability, Grafana, OpenTelemetry, decision audit, partitioned tables.

---

## Cross-references

- Verified inventory and JD frequency table → [`README.md`](README.md)
- Phase 2 schedule and weekly milestones → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §8
- Application cadence and Tier-1/2/3 companies → [`../03_APPLICATION_STRATEGY.md`](../03_APPLICATION_STRATEGY.md) §4
- Mood ladder if Week 2 or 3 trends yellow-down → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §5
