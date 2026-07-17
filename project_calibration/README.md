# Project Calibration — Index

Calibrating four existing portfolio projects against the June 2026 UK AI engineering job market. Each project gets one file in this directory describing what to add, in what order, with what time budget. **The playbooks are the reference; the timeline is [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §7 (curriculum→project mapping).**

> **Updated 2026-07-13 (plan v1.2 date reset).** 17-week window shifted to Tue Jul 14 – Mon Nov 9. Substance from the Jun 13 reconciliation holds: Credit_Scorer is the anchor (wears the "AlloyMLFlow" label), AlloyNext + MedGemma are Month 2–3 calibration targets, AlloyCode is deferred to post-Nov 9. MIMIC GraphRAG parked.

**Read this README first.** Then read the playbooks in this order: [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) + [`03a_AlloyMLFlow_whiteboard.md`](03a_AlloyMLFlow_whiteboard.md) (Credit_Scorer — anchor project, Wk 1 defensibility + Wk 8–13 flagship extension) → [`04_MedGemma.md`](04_MedGemma.md) (Wk 6–7 calibration) → [`02_AlloyNext.md`](02_AlloyNext.md) (Wk 5, 7, 9, 10, 12 interleaved) → [`01_AlloyCode.md`](01_AlloyCode.md) (deferred, revive post-Nov 9).

---

## The four projects (v1.1 mapping)

| File | Project | Path | Calibration weeks | Status |
|---|---|---|---|---|
| [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) + [`03a_AlloyMLFlow_whiteboard.md`](03a_AlloyMLFlow_whiteboard.md) | **Credit_Scorer** (wearing the "AlloyMLFlow" calibration-doc label) — 7-node LangGraph + XGBoost + SHAP + Neo4j regulatory graph + FastAPI + Next.js + MCP + Cloud Run. **Live at `credit-scorer-f3tstm7bbq-ew.a.run.app`.** | `D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer\` | **Wk 1** defensibility pass + **Wk 8–13** GraphRAG flagship extension | anchor |
| [`02_AlloyNext.md`](02_AlloyNext.md) | AlloyNext / Job_Tracker — personal job-hunt SaaS; doubles as the daily study surface via `/interview-prep` | `D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\` | **Wk 5** DeepEval golden set · **Wk 7** GraphRAG entry-point audit · **Wk 9** regulatory-graph audit · **Wk 10** Grafana+cost+CI · **Wk 12** LangGraph rename | interleaved |
| [`04_MedGemma.md`](04_MedGemma.md) | MedGemma — QLoRA fine-tune for clinical SOAP notes; adapter shipped at `sahabajalam/Med_scribe_V2` | `D:\60 Days\Projects\Portfolio_Series\project_5_Finetune_MeedGeema\` | **Wk 6** held-out eval · **Wk 7** cost ledger + HF card refresh → DONE | interleaved |
| [`01_AlloyCode.md`](01_AlloyCode.md) | AlloyCode — static EU AI Act + GDPR compliance scanner | `D:\60 Days\Projects\Portfolio_Series\Project_1_EUAI_GDPR\Project_1_EUAI_GDPR\` | post-Nov 9 | **deferred** — revive-or-substitute after first offer |

Also parked: **MIMIC GraphRAG** at `D:\60 Days\Projects\Portfolio_Series\project_3_Mimic_Graphrag\` — re-evaluate after one full calibration cycle. SentinelScore from the v0.1 3-project brainstorm is dropped.

**Why Credit_Scorer is the anchor:** most mature codebase and covers **both** referral tracks (senior AI/ML *via* LangGraph + XGBoost + SHAP; senior backend/full-stack *via* FastAPI + Next.js + Cloud Run). Also the only currently-live deploy. Wk 1 defensibility pass sets up the Wk 8–13 flagship extension into a GraphRAG case study.

**Why MedGemma is Month 2:** the adapter is already shipped to HF Hub. Wk 6–7 calibration is polish + reproducible eval + cost ledger + HF model card refresh, ~16 hr total. Unlocks the AI/ML Research lane (pharma sponsors: GSK, AstraZeneca, Isomorphic Labs, RELX).

**Why AlloyCode is deferred:** *not* on sparseness grounds (that was the earlier rationale — corrected 2026-06-16 per [`../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §5). AlloyCode is mature (2,301-node Neo4j KG, 6-scanner pipeline, 4-agent LangGraph). The deferral is on **focus** grounds — three active calibration projects at once dilutes all of them. Revive-or-substitute after first offer, or as a fallback if the flagship stalls.

**Daily study surface:** Job_Tracker's `/interview-prep` route (~750 LOC, JD-linked concepts, gap-topic agent) is the unified daily surface; calibration plans feed proof points into it via `covered_by_projects[]`. 7-day field test logged at [`../_jt_usage_log.md`](../_jt_usage_log.md).

---

## Cross-project JD coverage matrix (May 2026)

Frequencies from the user's pasted 889-JD analysis (Built In dataset, Jan 2026).

> **Provisional after Jun 13 reconciliation.** The "AlloyMLFlow" column below was written for `project_multiagent-ml-flow`; it now applies to Credit_Scorer (substitution per `../plan/08_FOUR_MONTH_BLENDED_PLAN.md` §6). Some cells will shift: Credit_Scorer adds Neo4j (Vector DBs ✓), Next.js (TypeScript ✓), and likely drops A/B testing / Vertex AI / fairness. Verify cell-by-cell as the Phase 3 audit in [`03a_AlloyMLFlow_whiteboard.md`](03a_AlloyMLFlow_whiteboard.md) reveals the actual surface. "AlloyCode" column reflects the now-deferred Phase 5 target.

| JD Skill | Frequency | AlloyCode (deferred) | AlloyNext | AlloyMLFlow → Credit_Scorer | MedGemma | Coverage |
|---|---:|:-:|:-:|:-:|:-:|---|
| Python | 82.5% | ✓ | ✓ | ✓ | ✓ | ⭐⭐⭐ |
| AWS | 40.1% | ✗ | ✗ | ✗ | ✗ | ❌ gap — all GCP, defended verbally |
| RAG | 35.9% | ✓ | ✗ | ✗ | ✗ | ⭐ |
| Docker | 31% | ✓ | ✓ | ✓ | ✗ → ✓ after 4.1 | ⭐⭐⭐ |
| CI/CD | 29.3% | △ | ✓ | ✓ | △ | ⭐⭐ |
| Kubernetes | 29.1% | ✗ | ✗ | ✗ | ✗ | ❌ Cloud Run is OK proxy |
| Prompt Eng | 29.1% | ✓ | ✓ | ✓ | ⭐ instruction-tuning | ⭐⭐⭐ |
| LLM Integration | 25.4% | ✓ | ✓ | ✓ | ✓ self-hosted | ⭐⭐⭐ |
| TypeScript | 23.4% | ✓ | ✓ | △ | ✗ (Vite scaffold) | ⭐⭐⭐ |
| PyTorch | 22% | ✗ | ✗ | △ → ✓ after calibration | ✓ via HF/PEFT/bnb | ⭐⭐ filled by two |
| Agents (LangGraph) | 14.4% | ✓ | ✗ → ✓ after rename | ⭐ | ✗ | ⭐⭐⭐ after calibration |
| TensorFlow | 12.9% | ✗ | ✗ | ✗ | ✗ | skip — PyTorch wins 2026 |
| Vector DBs | 10.8% | ✓ Neo4j HNSW | △ Supabase | ✗ | ✗ | ⭐⭐ |
| FastAPI | 10.7% | ✓ | ✓ | ✓ | ✓ | ⭐⭐⭐ |
| PostgreSQL | 9.3% | ✓ | ✓ Supabase | △ | ✗ | ⭐⭐ |
| Fine-Tuning | 8.5% | ✗ | ~~✗ → ✓ via LoRA~~ dropped | ✗ | ⭐ shipped HF adapter | **filled by MedGemma** |
| Eval frameworks (RAGAS/DeepEval) | 4.5% | ✗ → ✓ via RAGAS | ✗ → ✓ via DeepEval | △ → ✓ | ✓ ROUGE-L / BERTScore / format compliance | filled by all four |
| MCP | rising | ✗ | ✗ → ✓ Gmail/Calendar server | ✓ planner tools | ✗ | filled across two |
| Classical ML / XGBoost | — | ✗ | ✗ | ⭐ | ✗ | ⭐ |
| Explainability (SHAP) | — | ✗ | ✗ | ⭐ | ✗ | ⭐ |
| Multimodal | rising | ✗ → ✓ via ColPali | ✗ | ✗ | ✗ | filled by AlloyCode |
| A/B testing | DS-side | ✗ | ✗ | ✗ → ✓ | ✗ | filled by AlloyMLFlow |
| Cost optimization | recruiter-favourite | ✗ → ✓ via cost ledger | ⭐ two-tier | ⭐ 3-layer | ⭐ self-host vs GPT-4 | ⭐⭐⭐ after calibration |
| Domain LLM / clinical NLP | rising in pharma | ✗ | ✗ | ✗ | ⭐ SOAP across 20 specialties | filled by MedGemma |
| **Live public demo URL** | — | ✗ → ✓ | △ no domain → ✓ custom | ✗ → ✓ | ✗ → ✓ | filled by all four |

After calibration the only true gaps are AWS, Kubernetes, TensorFlow — all three are intentionally not filled. See "Gaps deliberately not filled" below.

---

## The 7 gaps that matter, mapped to projects

| Gap | Project owner | Why this project |
|---|---|---|
| Live public demo URLs (×4) | All four | <10s recruiter attention on resumes; 80% more engagement on portfolios with runnable demos. Highest ROI per hour spent. |
| Multimodal | AlloyCode | Regulatory PDFs have charts + tables. ColPali fits the existing Neo4j knowledge engine cleanly. |
| Fine-Tuning + HF Hub artifact | **MedGemma** (moved from AlloyNext) | Adapter `sahabajalam/Med_scribe_V2` already shipped on QLoRA over MedGemma 1.5 4B-IT. Reproducible eval + cost ledger close the calibration gap. AlloyNext's previously-planned second LoRA is dropped as redundant. |
| MCP server (Gmail / Calendar) | AlloyNext | AlloyMLFlow already has 3 MCP planner *tools* but no MCP *server*. AlloyNext is the customer-facing place for it. |
| Evaluation framework | All four (lead in AlloyCode) | RAGAS over knowledge engine; DeepEval over Block pipeline; voting-agreement metrics on AlloyMLFlow; ROUGE-L + BERTScore + format-compliance on MedGemma. |
| PyTorch (DL on at least one project) | AlloyMLFlow + MedGemma | MedGemma already uses PyTorch via HF Transformers / PEFT / bitsandbytes — sole evidence at minimum. AlloyMLFlow TabNet add becomes a nice-to-have rather than the only signal. |
| Grafana + A/B testing | AlloyMLFlow | Already has OpenTelemetry + Prometheus + BigQuery views. Grafana wiring is 2–3 hr. Shadow/canary deploy node already exists; A/B stat tests are 1–2 hr add. |
| AI/ML Research lane (NEW) | MedGemma | The only project that supports HUNT_LIST archetype #2 (AI/ML Research). Unlocks pharma + research-adjacent sponsors: GSK, AstraZeneca, Isomorphic Labs, RELX. |

---

## Gaps deliberately not filled

- **AWS overlay** — mapping every GCP service to AWS in code is 1–2 weeks for diminishing returns. Defend cloud fluency verbally instead. Cloud Run + Cloud Build prove portability.
- **Kubernetes** — Cloud Run is acceptable to ~90% of UK hiring managers in 2026. Skip.
- **TensorFlow** — PyTorch wins the 2026 market; TF coverage is shrinking. Skip.
- **More YAML scanner rules in AlloyCode** — 10 rules is enough to demo. 30 rules is one week of legal research with marginal signal.
- **Block H LLM-ification in AlloyNext** — Block H is deterministic by design (ATS keyword regex). Don't break it.
- **More datasets in AlloyMLFlow** — 6 across 4 domains is plenty. Polish the 4 existing dataset cards first.

---

## Sequencing (v1.2 — interleaved with curriculum)

| Week | Dates | Calibration event | Doc that drives it |
|---|---|---|---|
| **Wk 1** | Jul 14–20 | Credit_Scorer XGBoost/SHAP defensibility pass (whiteboard, closed laptop) | [`03a_AlloyMLFlow_whiteboard.md`](03a_AlloyMLFlow_whiteboard.md) |
| Wk 2 | Jul 21–27 | 1 mock: "walk me through your credit-scoring model" | — |
| **Wk 5** | Aug 11–17 | DeepEval golden set (30 JDs) drafted over AlloyNext Blocks | [`02_AlloyNext.md`](02_AlloyNext.md) |
| **Wk 6** | Aug 18–24 | MedGemma held-out 30-note eval (ROUGE-L + BERTScore + format compliance) | [`04_MedGemma.md`](04_MedGemma.md) |
| **Wk 7** | Aug 25–31 | MedGemma cost ledger + HF model card refresh — **calibration DONE** · AlloyNext GraphRAG entry-point read | [`04_MedGemma.md`](04_MedGemma.md) + [`02_AlloyNext.md`](02_AlloyNext.md) |
| **Wk 8** | Sep 1–7 | Read + defend AlloyNext GraphRAG entry points; extend Credit_Scorer's regulatory graph → **flagship kickoff** | [`02_AlloyNext.md`](02_AlloyNext.md) + [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) |
| **Wk 9** | Sep 8–14 | Audit Credit_Scorer's regulatory graph; defend it first | [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) |
| **Wk 10** | Sep 15–21 | Flagship build sprint 1: entity/relation extraction, graph population · AlloyNext Grafana + cost dashboard + DeepEval-in-CI | [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) + [`02_AlloyNext.md`](02_AlloyNext.md) |
| **Wk 11** | Sep 22–28 | Flagship sprint 2: multi-hop traversal + RAGAS vs vector-only baseline | [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) |
| **Wk 12** | Sep 29–Oct 5 | AlloyNext **LangGraph rename ships** (Block A–G typed state) | [`02_AlloyNext.md`](02_AlloyNext.md) |
| **Wk 13** | Oct 6–12 | Flagship: LangSmith traces + subgraph visualisation · **technical blog post drafted** | [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) |
| Wk 14 | Oct 13–19 | DeepEval in CI on AlloyNext · Grafana/cost dashboard on flagship · blog **published** | [`02_AlloyNext.md`](02_AlloyNext.md) + [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) |
| Wk 15–17 | Oct 20–Nov 9 | Portfolio polish + interview sprint — READMEs, Looms, whiteboard drills; **no new calibration** | — |
| post-Nov 9 | TBD | AlloyCode revive-or-substitute decision | [`01_AlloyCode.md`](01_AlloyCode.md) |

**Rhythm.** Credit_Scorer is the anchor (Wk 1 defensibility pass + Wk 8–13 flagship extension). MedGemma finishes fast (Wk 6–7). AlloyNext is threaded through the whole timeline (Wk 5, 7, 9, 10, 12, 14). This mirrors the curriculum→project mapping in [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §7.

---

## Apply-to-jobs hook (per [`../03_APPLICATION_STRATEGY.md`](../03_APPLICATION_STRATEGY.md))

Each project unlocks specific company tiers and resume variants:

| Project | Best for | Resume variant | Tier-1 examples |
|---|---|---|---|
| AlloyMLFlow | LLMOps / Inference Platform / Data Scientist | A Agentic OR B Backend | Datadog, Sentry, GoCardless DS, GSK ML, AstraZeneca |
| AlloyCode | AI Solutions Architect / AI Transformation / FDE | C FDE OR A Agentic | EY UK, Accenture AI practice, Palantir, OpenAI FDE |
| AlloyNext | Agentic Systems Engineer / FDE | A Agentic OR C FDE | Anthropic London, OpenAI London, ElevenLabs, PolyAI, Mistral, Isidor |
| MedGemma | AI/ML Research / Applied AI (pharma-leaning) | A Agentic OR a new "Research" framing | GSK, AstraZeneca, Isomorphic Labs, RELX, Cohere health team |

Applications go out **from Week 1**, against the calibration sequence — not after. See [`../03_APPLICATION_STRATEGY.md §4`](../03_APPLICATION_STRATEGY.md) for the weekly cadence (3 Tier-1 + 8 Tier-2 in Week 1).

---

## Cross-references

- Single goal + Iron Rules + phase schedule → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md)
- Visa filter and salary floor → [`../05_VISA_AND_SPONSORSHIP.md`](../05_VISA_AND_SPONSORSHIP.md)
- Companies, salaries, JD frequencies (source data) → [`../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md)
- Tier 1/2/3 + resume variants + weekly cadence → [`../03_APPLICATION_STRATEGY.md`](../03_APPLICATION_STRATEGY.md)
- Archetype proof points (CV evidence) → [`../HUNT_LIST_FRAMINGS.md`](../HUNT_LIST_FRAMINGS.md) — the three AlloyNext overclaims were corrected 2026-06-16.
