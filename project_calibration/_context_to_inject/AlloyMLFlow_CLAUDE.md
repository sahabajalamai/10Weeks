# CLAUDE.md — AlloyMLFlow (now applied to Credit_Scorer)

> ⚠️ **Brand-label migrated 2026-06-13; v1.1 mapping 2026-07-04.** This file was originally written for `project_multiagent-ml-flow`. The **"AlloyMLFlow" calibration-doc label now applies to Credit_Scorer** at `D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer\`, which is the **portfolio anchor** in v1.1.
>
> **v1.1 mapping** (per `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md` §7 + §8):
> - **Wk 1** (Jul 5–11) — Credit_Scorer XGBoost/SHAP defensibility pass (closed-laptop whiteboard)
> - **Wk 8–13** — Extend the Neo4j regulatory graph into the **GraphRAG flagship** + technical blog post
>
> If you are inside the original `project_multiagent-ml-flow` directory, this context is calendar-past; not actively load-bearing. If you are inside `project_2_Credit_Scorer`, copy this file into that project's `CLAUDE.md` and treat the body as a *template* — the high-level shape (defensibility audit → Cloud Run demo polish → 1–2 differentiators) still applies, but the architecture specifics (12-node graph, MCP planner tools, BigQuery audit table) are NOT Credit_Scorer's. Credit_Scorer is a **7-node LangGraph + XGBoost + SHAP + Neo4j + Next.js + MCP + Cloud Run** system. **Live at `credit-scorer-f3tstm7bbq-ew.a.run.app`.**
>
> **Working docs for the active audit:**
> - `D:\60 Days\10Weeks\project_calibration\03a_AlloyMLFlow_whiteboard.md` — defensibility paragraphs (one per Credit_Scorer module)
> - `D:\60 Days\10Weeks\project_calibration\03_AlloyMLFlow.md` — the calibration playbook
> - `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md` §7 curriculum→project mapping + §8 17-week timeline
>
> Original Phase 2 context preserved below.

> Context file injected from `D:\60 Days\10Weeks\project_calibration\_context_to_inject\AlloyMLFlow_CLAUDE.md`. Source of truth for any future updates lives in the parent calibration doc at `D:\60 Days\10Weeks\project_calibration\03_AlloyMLFlow.md`.

---

## 1. The job-hunt context this project sits inside

Sahabaj Alam is on a 12-week sprint (**2026-05-19 → 2026-08-11**) for a signed **UK Skilled-Worker-sponsored offer** in any AI or data role.

- **Salary floor:** £33,400 base (new-entrant rate); target ≥£40,000.
- **Visa clock:** Graduate Route (PSW) expires ~Nov 2027; Skilled Worker required.
- **Capacity:** ~27–30 hr/week High track. Part-time job + cooking + depression load constrain this further on bad days.
- **Constraint:** mental health is the schedule, not an exception. Mood ladder protocol (§6 below) wins over any milestone.

Three portfolio projects are being **calibrated** — not rewritten — for the May 2026 UK AI engineering JD market. AlloyMLFlow is the **Phase 2 focus** (Weeks 2–3: May 26 – Jun 8). The other two projects:

- **AlloyCode** (Phase 3, Jun 9–22) at `D:\60 Days\Projects\Portfolio_Series\Project_1_EUAI_GDPR\Project_1_EUAI_GDPR\`
- **AlloyNext** (Phase 4, Jun 23–Aug 11) at `D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\`

Full plan, gap matrix, and sequencing rationale at `D:\60 Days\10Weeks\project_calibration\`.

---

## 2. What this project is

**AlloyMLFlow** — intelligent ML orchestrator for tabular ML. A 12-node LangGraph runs the full lifecycle (data → cleaning → features → training → eval → policy → voting → llm_reasoning → human_review → deployment → monitoring) with a **3-layer decision engine**:
- Layer 1: deterministic rules
- Layer 2: confidence-weighted agent voting
- Layer 3: Gemini fallback on split votes (with graceful no-op if API key missing)

**Stack (verified):** LangGraph 0.2.60 + SqliteSaver; scikit-learn 1.4 + XGBoost + LightGBM + CatBoost + Optuna + SHAP + Fairlearn; Gemini 2.0 Flash via 3 MCP planner tools (BigQuery audit, dataset profile, model registry); Vertex AI Model Registry; partitioned + clustered BigQuery `decision_audit` table; OpenTelemetry + structlog + Prometheus; FastAPI serving; Next.js 14 frontend; uv-based multi-stage Docker. **6 dataset YAMLs across 4 domains** (telco, finance, healthcare, HR).

**The 12 nodes:** `planner → data → cleaning → features → training → evaluation → policy → voting → llm_reasoning → human_review → deployment → monitoring`.

**Tests:** unit (test_evaluation_agent, test_health_checker, test_model_registry, test_policy_engine, test_trainer) + integration (test_rollback_flow). Coverage enabled.

**Novel patterns:**
- Layer 3 **graceful fallback** — if Gemini fails, Layer 2 result is preserved verbatim (bullet-proof for portfolio demo).
- Claimed cost ~$3/mo vs ~$150/mo pure-LLM.
- 3 BigQuery views (`v_decisions_daily`, `v_layer_trigger_rate`, `v_fairness_by_dataset`) ready for Looker.

**Current deployment state:** local-runnable (`uv run python -m src.graph.run --dataset <id>`), Cloud Run-ready, **NO public demo URL yet**.

---

## 3. Calibration goal

Ship a polished public demo + close the PyTorch / A/B framework / Grafana / evaluation-framework gaps in **2 weeks (Phase 2)**.

JD-frequency gaps this project will fill (per the 2026-05-18 889-JD analysis):
1. **PyTorch (22% of JDs)** — one DL tabular model alongside the sklearn family.
2. **Live public demo URL** — currently local-only.
3. **A/B testing framework** — shadow/canary nodes already exist; missing statistical comparison.
4. **Grafana dashboard** — OTel + Prometheus + BigQuery views are wired; Grafana is the visible artifact missing.
5. **Eval framework over Layer 2 voting agreement** — measure how often Layer 3 LLM overrides voting consensus and whether it's right.

---

## 4. Recommended additions (priority order)

### 4.1 Deploy to public Cloud Run URL with a clean demo path
- Deploy via existing `deploy_cloudrun.sh` to `europe-west2`.
- Add "Run a demo dataset" button on the Next.js frontend → `POST /run?dataset=diabetes_prediction&mode=demo` with SSE streaming.
- README front-loads the demo URL + 30 s Loom + comparison table.
- **Effort:** 4–6 hr.

### 4.2 Add one PyTorch tabular model
- Pick `diabetes_prediction` (small, healthcare, deep-learning-defensible).
- `src/models/torch_tabnet.py` — TabNet or simple 3-layer MLP with embeddings for categorical features.
- Register in `src/training/trainer.py` — planner selects it when dataset config lists `pytorch_tabnet`.
- Leaderboard: PyTorch vs XGBoost vs LightGBM by AUC + calibration (Brier) + fairness gap.
- **Effort:** 6–8 hr.

### 4.3 Wire Grafana on top of existing OTel + Prometheus + BigQuery
- Grafana Cloud free tier OR self-host via docker-compose.
- 4-panel dashboard: p50/p99 latency per node, Layer 3 trigger rate, fairness violations per dataset, cost per run.
- Export to `dashboards/grafana_alloy_ml_flow.json` in repo.
- Screenshot live → embed in README.
- **Effort:** 2–3 hr.

### 4.4 A/B testing framework on top of existing shadow/canary
- `src/serving/ab_compare.py` — chi-square on alert rates + Mann-Whitney U on score distributions + practical-significance threshold.
- Wire as post-deployment step in `monitoring` node when registry shows two active versions.
- Document statistical choice (chi-square for binary, Mann-Whitney for ordinal, why not t-test).
- **Effort:** 2–3 hr.

### 4.5 Eval framework over Layer 2 voting agreement
- 30-decision golden set: manually-labelled "correct deployment decision" outcomes across 6 datasets.
- Run orchestrator + record (Layer 2 vote, Layer 3 override?, final decision, ground truth).
- Metrics: Layer 2 agreement rate, Layer 3 override accuracy, end-to-end decision accuracy, cost per correct decision.
- Add to CI: `pytest tests/eval/test_golden_decisions.py` runs on every PR; fail if accuracy drops >10% from baseline.
- **Effort:** 4–6 hr.

---

## 5. Differentiator artifact (what recruiters will remember)

**README section: "Cost vs Capability"** — three rows of real numbers (cost per decision · accuracy on golden set · latency p99) comparing AlloyMLFlow's 3-layer routing against (a) pure-Gemini baseline, (b) pure-sklearn-no-LLM baseline. Backed by actual log runs, not claims.

Plus a **Grafana screenshot** of Layer 3 trigger rate over a week of demo traffic.

This single artifact answers two interview questions simultaneously: *"How would you optimise LLM costs?"* and *"How do you know your orchestration is right?"*

---

## 6. What NOT to add

- ❌ More datasets — 6 across 4 domains is enough.
- ❌ AWS overlay — defended verbally; Cloud Run is the cloud signal.
- ❌ Real Kubernetes — Cloud Run suffices; Helm adds nothing for a single-service demo.
- ❌ TensorFlow path — PyTorch covers DL; TF is dropping in JD frequency.
- ❌ Real-time inference under heavy load — this is a *batch orchestrator*, not real-time serving. Don't blur the story.
- ❌ A second LangGraph subgraph — keep the 12-node graph as the one architectural story.
- ❌ Multi-model fine-tuning — that's AlloyNext's lane.
- ❌ Web UI redesign — polish copy + demo button; don't restyle.

---

## 7. Defensibility checklist (Iron Rule #1)

Every line of code on the CV must pass the **90-min whiteboard-from-memory test cold**. For this project:

- [ ] Whiteboard the 12-node graph from memory in 5 min, naming each node's I/O state keys and conditional routing.
- [ ] Defend the 3-layer architecture against the obvious alternative (pure-LLM-with-tool-calls). Cost + reliability + auditability angles.
- [ ] Explain Layer 3 graceful fallback in 90 seconds.
- [ ] Defend MCP tools over direct function calls.
- [ ] Defend BigQuery partition + cluster choices.
- [ ] Defend the dataset YAML pattern (config-as-data) — what breaks when domain shifts.
- [ ] Defend chi-square vs Mann-Whitney for A/B testing.

**Top 10 likely interview questions:** see `D:\60 Days\10Weeks\project_calibration\03_AlloyMLFlow.md` §7.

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
- Suggest refactors, with rationale, that Sahabaj writes himself
- Walk through the LangGraph state machine on demand
- Help debug — but Sahabaj writes the fix
- Cross-reference back to the 10Weeks plan via absolute path (`D:\60 Days\10Weeks\...`)

**What Claude must NOT do:**
- Write production code — Iron Rule #1: every line on the CV must defend cold. AI-written code passes builds and fails interviews.
- Suggest AWS / Kubernetes / TensorFlow migrations — explicit no per §6.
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
| 🟡 Yellow-down | 3–4 | 50% target + 1 rest day | Drop the §4.5 eval and §4.4 A/B before §4.1–§4.3 |
| 🔴 Red | 1–2 | 0 — plan PAUSED | NHS 111 / Samaritans 116 123 / SHOUT 85258 |

**Crisis contacts:**
- NHS 111 (option 2 mental health)
- Samaritans 116 123 (free, 24/7)
- SHOUT — text 85258

**Two consecutive Yellow-down weeks → drop §4.4 + §4.5** (lowest priority additions). Don't push through.

---

## 10. Cross-references (absolute paths — work from anywhere)

- **Full calibration plan with time budget + week-by-week schedule** → `D:\60 Days\10Weeks\project_calibration\03_AlloyMLFlow.md`
- **12-week plan + Iron Rules + sequencing** → `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md`
- **JD frequency data (889 JDs)** → `D:\60 Days\10Weeks\plan\07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`
- **Application strategy + Tier 1/2/3 companies** → `D:\60 Days\10Weeks\03_APPLICATION_STRATEGY.md`
- **Visa filter + salary floor + sponsor verification** → `D:\60 Days\10Weeks\05_VISA_AND_SPONSORSHIP.md`
- **Where Sahabaj logs his work** → `D:\60 Days\10Weeks\_log.md` (read-only from this project)
- **Where applications get logged** → `D:\60 Days\10Weeks\_applications.md` (read-only from this project)
- **Apply-to-jobs hook for this project** → `D:\60 Days\10Weeks\project_calibration\03_AlloyMLFlow.md` §10
