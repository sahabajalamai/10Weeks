# 08 — The Four-Month Blended Plan (v1.3)

**Window:** Tue 2026-07-14 → Mon 2026-11-09 (17 weeks exactly)
**Goal:** signed UK Skilled-Worker-sponsored offer for **any AI or data role** by **2026-11-09**, or by the end of the first interview cycle that starts before that date. "Job-ready" is when the portfolio peaks — full AI/ML curriculum internalised, AWS SAA passed, GraphRAG flagship shipped with a public case study, portfolio defensible on a whiteboard, and an active interview pipeline. Applications run **from Week 1**.
**Version note:** v1.3 (2026-07-13) — backend-interview coverage patch per the curriculum coverage audit: coding-drills stream defined (DSA + SQL + backend katas, from Week 1), four day-swaps in [`09_CURRICULUM.md`](09_CURRICULUM.md) (Day 9 Postgres depth, Day 20 async correctness, Day 39 backend system design, Day 62 debug drill), exit gates extended, Week-16 drills alternate ML ↔ backend sets, mock-format rule added. Builds on v1.2 (same-day date reset: window Jul 14–Nov 9, weeks **Tuesday → Monday**, Day 1 = Tue Jul 14). Historical anchors preserved in `history/`.

---

## 1. The single goal

> A signed UK **Skilled-Worker-sponsored** offer letter for **any AI or data role**, by **2026-11-09**, or by the end of the first interview cycle that starts before that date.

Not "be ready to apply." Not "feel confident." Offer letter signed, **base salary ≥£33,400 (new-entrant threshold), target ≥£40,000**, employer must hold a Skilled Worker sponsor licence. Anything else is process metrics.

**Why "any AI or data role" (confirmed 2026-05-19, unchanged since):** Sahabaj's priority is income; visa runway is ~1.5 years (PSW expires ~Nov 2027). The longer-term career arc (specialisation, FDE vs Agentic, people management track) is **explicitly deferred until after first employment.** This plan optimises for first-offer speed within visa constraints — not for the ideal role.

See [`05_VISA_AND_SPONSORSHIP.md`](05_VISA_AND_SPONSORSHIP.md) for the sponsorship filter and salary thresholds.

---

## 2. Iron Rules (v2, load-bearing — these outrank any schedule)

### Rule #1: Defensibility before novelty
Every line of code you put on a CV must pass the **90-minute defensibility test**:
- Open the file in an editor with no AI assistant connected.
- Read the function. Close the file.
- On paper or whiteboard, write the function from memory (or a working equivalent) in under 90 minutes.
- Explain the design choice out loud: *"I picked X over Y because Z."*

If you cannot do this for a project, that project does not go on the CV until you can.

### Rule #2: Build on what exists; rebuild only when forced
Every curriculum project week is replaced by **calibration of an existing project** wherever one exists (see §7). Default action: rigor pass on existing code. Only build new where there's a genuine gap.

### Rule #3: Apply weekly, every week, from Week 1
Applications happen in parallel with study, not after. The Backend safety-net resume goes out from day 1. The cost of one extra rejection email is zero; the cost of waiting six weeks to apply is six weeks of unemployment.

### Rule #4: Mental health is the schedule, not an exception to the schedule
If the schedule conflicts with the Mood Ladder in §3, the Mood Ladder wins. Always. No mood-related exception is a failure; missing a deadline because you ignored your mood is.

### Rule #5: Document every day, even if the document is one line
The [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md) log gets one entry every day you are awake, even if the entry is *"Mood 3. Slept. No coding today."* The log is how the plan calibrates itself.

**Claude's role throughout (derives from Rule #1):** explain concepts, generate tutorials, review code Sahabaj wrote, act as mock interviewer. **Not** write portfolio-project code.

---

## 3. Mood ladder + crisis contacts

| Status | Mood (avg 7-day) | Daily target | Action |
|---|---|---|---|
| 🟢 **Green** | 7–10 | Track default (§4) | Push hard; add stretch goals |
| 🟡 **Yellow-up** | 5–6 | 80% of track default | Structured small wins; stick to easy parts of the plan |
| 🟡 **Yellow-down** | 3–4 | 50% of track default + 1 full rest day | Drop applications for 1 week if needed; mental health > schedule |
| 🔴 **Red** | 1–2 | 0 — plan PAUSED | NHS 111 / Samaritans 116 123 / GP / friend; do not code |

**If two consecutive weeks are 🟡 Yellow-down or 🔴 Red:** cut scope (drop optional curriculum material — see §11 slip policy) rather than push through. Surviving 17 weeks at 60% scope beats burning out at week 9.

**Crisis (suicidal thoughts):** stop immediately. Call **NHS 111** (option 2 for mental health) or **Samaritans on 116 123** (free, 24/7). Text **SHOUT to 85258**. The plan can wait. You cannot.

---

## 4. Hour calibration ladder + capacity math

**Confirmed 2026-05-19: High track.** Part-time work 4 days/week × 3 hr + 3 free days × 5–6 productive hr = **27–30 hr/week**. Validated in the pre-reset weeks; if a Sunday review shows a week fell below 22 hr, drop to Mid for the next week rather than pretending.

| Track | Real hours/week | Daily avg | Scope |
|---|---|---|---|
| **Low** | ≤ 15 | 2–2.5 hr × 6 days | Drop MedGemma parallel + AlloyNext FDE blog; apply more |
| **Mid** | 15–22 | 3–3.5 hr × 6 days | Full plan minus stretch items (ColPali polish, vLLM hands-on) |
| **High (confirmed)** | **27–30** | **3 hr work-days, 5–6 hr free-days** | Full plan as written below |

**Critical:** "real hours" means focused hours building or studying — not seat-time. Be honest in [`_log.md`](../_log.md).

### 17-week budget (High track)

Confirmed capacity 27–30 hr/wk → **~460–510 hrs total** over 17 weeks.

| Stream | Hrs/week | 17-week total |
|---|---|---|
| Core AI/ML curriculum (tutorials + hand-derivation + code) | 12 | ~200 |
| Cloud (SAA study + hands-on deployment of curriculum projects) | 6 | ~100 |
| Interview prep (mocks, screens, system design, whiteboard defense) | 5 | ~85 |
| Coding drills (2h DSA + 1h SQL + 1h backend kata — see 09 §Drills track) | 4 | ~70 |
| **Total** | **27** | **~455** |

**Coding-drills stream definition (v1.3):** 2 hr/wk DSA (arrays, hashing, two pointers, sliding window, stacks, binary search, BFS/DFS, heaps — junior screens rarely exceed this; NeetCode 150 easy/medium), 1 hr/wk SQL (joins → aggregations → window functions; LeetCode SQL50 / StrataScratch), 1 hr/wk backend kata (async patterns, pytest, small AlloyNext refactors). This stream is what passes the HackerRank/Codility screens that gate most Tier-1/2 backend targets — NumPy from-scratch ML work lives in the ai_ml stream, not here. Full ladder + exit bars in [`09_CURRICULUM.md`](09_CURRICULUM.md) §Drills track.

**What this budget forces us to cut**: greenfield curriculum projects that duplicate existing portfolio work — see §7 mapping. This is how a 285–340 hr curriculum fits in ~270 hrs of ai_ml + coding time.

**Deferred out of this window:** CKA (needs 60% hands-on lab time we don't have; K8s is not required for target roles), DOP-C02 (2027, after employment), MLA-C01 (optional, 2027). **SAA-C03 is the only certification in these four months.**

---

## 5. Weekly operating rhythm

- **4 work days:** 3 hrs each → 1 curriculum tutorial block (2 hr) + cloud or drill (1 hr)
- **3 free days:** 6–7 hrs each → deep work: hand-derivation days, project sprints, SAA labs, mocks
- **Sunday (30 min):** weekly review per [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md)
- **Logging:** every session into `_sessions.md` (`ai_ml` = curriculum, `cloud` = SAA + deployments, `interview_prep` = mocks/screens, `coding` = from-scratch drills); daily line in `_log.md`; every application in `_applications.md`

### Sunday cadence (15 min, weekly review)

Every Sunday evening, fill the Weekly Review block in [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md):
- Sum hours actually worked (target 27; floor 22)
- Average mood across the week
- Count of applications sent vs target
- Count of mock interviews completed
- Defensibility-check pass count
- One thing to change next week
- Mental-health status check 🟢🟡🔴

If two consecutive weeks land under 22 hrs OR under Yellow-up: **cut scope** (§11) — never cut applications or sleep.

---

## 6. How the three tracks blend (Cloud × AI/ML × GraphRAG)

The three tracks are not parallel silos. They are **layers of one system**, and every month each layer feeds the others:

```
┌─────────────────────────────────────────────────┐
│  GraphRAG SPECIALISATION (the differentiator)   │  ← Weeks 9–13
│  Neo4j · knowledge graphs · hybrid retrieval    │
├─────────────────────────────────────────────────┤
│  AI/ML CORE (the substance)                     │  ← Weeks 1–13
│  GD → backprop → transformers → LoRA → RAG      │
├─────────────────────────────────────────────────┤
│  CLOUD (the substrate)                          │  ← Weeks 1–8 (SAA) + always
│  IAM · VPC · EC2/S3 · deployment · cost · IaC   │
└─────────────────────────────────────────────────┘
```

**Cloud → AI/ML:** every curriculum project that says "deploy to Render/Railway" deploys to **AWS free tier instead** (EC2 or ECS + S3 + IAM roles + VPC security groups). Those deployments *are* the SAA hands-on labs — one hour counts twice. Domain 4 (cost optimisation) is studied against the real cost ledgers already planned for MedGemma and AlloyNext.

**AI/ML → GraphRAG:** the curriculum's embedding, retrieval, and evaluation weeks (5, 7) are the direct prerequisites for the GraphRAG flagship. RAGAS/DeepEval learned in Week 5 becomes the evaluation harness for the flagship in Weeks 9–13 — evaluation-first, per the curriculum's own philosophy.

**GraphRAG → Cloud:** the flagship runs Neo4j + a FastAPI retrieval layer on cloud infrastructure with monitoring and a measured cost ledger. The final artifact proves all three layers at once: *"GraphRAG system, RAGAS-evaluated, cloud-deployed, cost-optimised, monitored."* That single sentence is the interview headline.

**Platform note:** existing projects (Credit_Scorer, AlloyNext, MedGemma) **stay on GCP Cloud Run — do not migrate.** SAA hands-on happens in a separate AWS free-tier account with new, small labs. In interviews this becomes a strength: "production on GCP, certified on AWS, the architecture concepts transfer."

---

## 7. Curriculum project → existing project mapping

Per Iron Rule #2 (build on what exists), curriculum greenfield projects are replaced by calibration of what's already built. Defensibility is the point.

| Curriculum project | Replaced by | Why |
|---|---|---|
| Wk 1: Fraud Detection (XGBoost) | **Credit_Scorer** ML core defensibility (XGBoost + SHAP already there) | Same algorithms; defending real code beats building toy code |
| Wk 2: Deployed Churn Prediction | Small churn API **on AWS** (kept — it's the SAA lab: EC2/ECS + IAM + VPC) | Deliberately greenfield-small; it's a cert lab, not a portfolio piece |
| Wk 3: CIFAR-10 CNN | Kept (lightweight) — no existing DL-vision project | From-scratch value; scope-capped at 80% accuracy, no ResNet rabbit holes |
| Wk 4: Mini-GPT | Kept — the transformer-from-scratch is non-negotiable whiteboard material | Core interview differentiator |
| Wk 5: BERT classifier + eval frameworks | **DeepEval over AlloyNext Block pipeline** (already a planned calibration item) | Eval-first learning applied to real production code |
| Wk 6: Fine-tune open-source LLM | **MedGemma calibration** — held-out 30-note eval, cost ledger, HF model card | The fine-tune already shipped (`sahabajalam/Med_scribe_V2`); now make it defensible |
| Wk 7: Production RAG | Calibrate GraphRAG entry points in **AlloyNext** (`context_service.py`, `pubmed_ingestor.py`) | Read + defend before extending |
| Wk 8: GraphRAG flagship | **Extend Credit_Scorer's Neo4j regulatory graph** into the flagship + technical blog post | Real domain (regulatory), real graph, real story |
| Wk 9: AI Research Agent | **AlloyNext LangGraph rename** (Block A–G typed state) + LangSmith tracing | Already planned; now it doubles as the agents module |
| Wk 10: MLOps capstone | Grafana + cost dashboard + DeepEval-in-CI on **AlloyNext/flagship** | Already in [`../project_calibration/`](../project_calibration/) playbooks |

---

## 8. The concrete 17-week timeline

### MONTH 1 — ML Foundations + AWS Core Four (Jul 14 – Aug 10)

| Week | Dates | AI/ML (curriculum) | Cloud (SAA) | Projects/Interview | Apps |
|---|---|---|---|---|---|
| 1 | Jul 14–20 | Days 1–7: linear/logistic regression, trees, **Gradient Descent deep dive** (hand-derive, 10 iterations on paper), XGBoost, metrics | AWS account, IAM users/roles/policies, first EC2 + S3 by hand | Credit_Scorer XGBoost/SHAP defensibility pass (whiteboard, closed laptop) | 5 |
| 2 | Jul 21–27 | Days 8–14: features + preprocessing (merged), **Postgres depth (Day 9)**, clustering/PCA, MLflow, FastAPI | Build a VPC by hand; deploy churn API to EC2 behind a security group | 1 mock: "walk me through your credit-scoring model" | 5 |
| 3 | Jul 28–Aug 3 | Days 15–21: NN foundations, **Backprop Mastery** (full hand-derived backward pass + gradient checking), PyTorch | SAA Domain 1 (security, 30%): KMS, SGs vs NACLs, Secrets Manager | Async-correctness + load-test day (Day 20; CIFAR-10 moves to Wk 7) | 5 |
| 4 | Aug 4–10 | Days 22–28: attention, multi-head, **Transformer from scratch**, tokenization, Mini-GPT | SAA Domain 2 (resilient, 26%): Multi-AZ, ELB, Auto Scaling, SQS/SNS | Mini-GPT generates text; whiteboard the attention formula cold; whiteboard Credit_Scorer LangGraph/MCP flow once | 5 |

**Month-1 exit gate:** can derive GD + backprop by hand; transformer from scratch runs; churn API live on AWS; ≥20 applications out; 2 easy + 1 medium DSA problems cold; B-tree indexing + transaction isolation whiteboarded; Credit_Scorer LangGraph/MCP flow whiteboarded once.

### MONTH 2 — LLM Engineering + SAA Exam (Aug 11 – Sep 7)

| Week | Dates | AI/ML | Cloud (SAA) | Projects/Interview | Apps |
|---|---|---|---|---|---|
| 5 | Aug 11–17 | Days 29–35: BERT, fine-tuning, generation strategies, DSPy, function calling, **eval frameworks (RAGAS/DeepEval)** | SAA Domain 3 (performance, 24%): EBS/EFS/S3 perf, ElastiCache, CloudFront | DeepEval golden set (30 JDs) drafted over AlloyNext Blocks | 5 |
| 6 | Aug 18–24 | Days 36–42: PEFT, **LoRA/QLoRA deep dive**, **backend system design (Day 39)**, DPO (+RLHF concepts) | SAA Domain 4 (cost, 20%) — study against MedGemma's real cost ledger | **MedGemma calibration:** held-out 30-note eval (ROUGE-L, BERTScore, format compliance) | 5 |
| 7 | Aug 25–31 | Days 43–45: RAG fundamentals, chunking (+ColPali concepts), CIFAR-10 mini-project (moved from Wk 3) | Practice exam 1 + 2; weak-area review | MedGemma cost ledger + HF model card refresh — **calibration DONE** | 5 |
| 8 | Sep 1–7 | Days 46–48: production RAG patterns; read + defend AlloyNext GraphRAG entry points | **SAA EXAM** (book only at 80%+ on two consecutive practice runs; slip to Wk 9 if not) | 1 mock system design: "design a RAG system for 1M users" | 5 |

**Month-2 exit gate:** SAA passed (or booked ≤1 week out); MedGemma fully defensible with measured numbers; RAGAS metrics explainable cold; ≥40 cumulative applications; one backend system-design rehearsal done (rate limiter or job scheduler); SQL window functions cold.

### MONTH 3 — GraphRAG Flagship + Agents (Sep 8 – Oct 12)

| Week | Dates | AI/ML | Projects | Interview | Apps |
|---|---|---|---|---|---|
| 9 | Sep 8–14 | Days 49–50: Neo4j property graphs, Cypher, KG-from-text pipelines | Audit Credit_Scorer's existing regulatory graph — defend it first | 2 mocks | 8 |
| 10 | Sep 15–21 | Days 51–52: GraphRAG methodology (local/global communities), LlamaIndex + Neo4j | Flagship build sprint 1: entity/relation extraction, graph population | 2 mocks | 8 |
| 11 | Sep 22–28 | Day 53–55 material | Flagship build sprint 2: multi-hop traversal retrieval, **RAGAS comparison vs vector-only baseline** | 2 mocks | 8 |
| 12 | Sep 29–Oct 5 | Days 56–57: ReAct, LangGraph nodes/edges/state, human-in-the-loop | AlloyNext **LangGraph rename ships** (Block A–G typed state) | 1 real screen target | 8 |
| 13 | Oct 6–12 | Days 58–60.5: agent patterns, **LangSmith tracing + observability** | Flagship: LangSmith traces + subgraph visualisation; **technical blog post drafted** | 2 mocks + screens | 8 |

**Month-3 exit gate:** flagship GraphRAG live with measured eval numbers (graph vs vector, faithfulness, latency); blog post drafted; ≥80 cumulative applications; real screens happening.

**Mock-format rule (Months 3–4, v1.3):** each month, repurpose one mock to FDE format (ambiguous problem scoping + explain a technical limitation to a non-technical stakeholder) and one to the pair-programming-with-AI format from [`07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §3.4 — the interviewer scores how you prompt, iterate, and discard. Solo defensibility is trained daily; these two formats are otherwise never rehearsed.

### MONTH 4 — Production Polish + Interview Sprint (Oct 13 – Nov 9)

| Week | Dates | Focus | Deliverables | Apps |
|---|---|---|---|---|
| 14 | Oct 13–19 | Days 61–63.5: Docker multi-stage + CI/CD (+vLLM concepts), **live code-review/debug drill (Day 62)**, monitoring, prompt-injection defense + PII redaction | DeepEval in CI on AlloyNext; Grafana/cost dashboard on flagship; blog post **published** | 10 |
| 15 | Oct 20–26 | Portfolio polish week | Killer READMEs ×3, Loom walkthroughs ×3 (Credit_Scorer, MedGemma, flagship), metrics front-loaded (RAGAS scores, latency, cost savings) | 10 |
| 16 | Oct 27–Nov 2 | Interview sprint 1 | Daily whiteboard drills alternating ML set (GD, backprop, attention, GraphRAG) ↔ backend set (rate limiter, Postgres indexing, async pitfalls, live debugging); resume A/B analysis by reply rate; LinkedIn posts of flagship + blog | 12 |
| 17 | Nov 3–9 | Interview sprint 2 + **JOB-READY CHECKPOINT** | System-design bank rehearsed; every project passes the 90-min whiteboard test; pipeline review | 12 |

**Nov 9 job-ready definition (all must be true):**
- [ ] Can derive gradient descent, backprop, and attention by hand on a whiteboard
- [ ] AWS SAA-C03 passed
- [ ] GraphRAG flagship live, evaluated, blogged, with measured numbers
- [ ] MedGemma + Credit_Scorer + AlloyNext each pass the 90-min defensibility test
- [ ] ≥120 cumulative applications, real interviews in the calendar
- [ ] Every top-3 project has README + Loom + metrics
- [ ] Backend whiteboard set (rate limiter, Postgres indexing, async pitfalls, debug walkthrough) drilled alongside the ML set

---

## 9. Full curriculum breakdown

Every day of the 17-week window has an entry in [`09_CURRICULUM.md`](09_CURRICULUM.md) — Days 1–63.5 across Weeks 1–14. Weeks 15–17 are interview sprint (no new curriculum). The dashboard reads that file directly and surfaces today's content per track.

---

## 10. What "any AI or data role" means in practice

Top-3 archetypes targeted (from the June 2026 market audit in [`07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md)):

1. **Agentic Systems Engineer** — primary lane. Anthropic, OpenAI, ElevenLabs, PolyAI, Mistral, Cohere, DeepMind, Stability.
2. **Backend / Software Engineer** — safety net. GoCardless, Monzo, Tide, Stripe, Notion, Linear, Supabase, Klarna. Highest-volume funnel.
3. **Forward Deployed Engineer** — differentiator. EY UK FDE practice, Isidor (Bright Network), OpenAI London FDE, Google Cloud London.

Plus **AI/ML Research** lane unlocked via MedGemma → pharma sponsors GSK, AstraZeneca, Isomorphic Labs, RELX.

**GraphRAG positioning note (v1.3):** GraphRAG is the differentiator *inside* Agentic / AI-Engineer applications, not a fifth lane — junior JDs list graph DBs as one line inside AI-engineer stacks (07 §3.1); almost none hire against a "GraphRAG" title. Deploy the flagship as interview ammunition (measured graph-vs-vector RAGAS numbers); Neo4j-heavy companies and healthcare/pharma knowledge-graph teams are where it reads as direct experience.

**DS contingency (pre-staged, v1.3):** if the Week-8 funnel check shows <3 screens from ~30 applications, activate a 1-week Data Scientist module (SQL is already running via the drills track; add A/B testing + statistical inference: p-values, power, confidence intervals) and pivot ~30% of remaining volume to DS roles per [`03_APPLICATION_STRATEGY.md`](03_APPLICATION_STRATEGY.md) §4.

See [`03_APPLICATION_STRATEGY.md`](03_APPLICATION_STRATEGY.md) for the three resume variants (A Agentic / B Backend / C FDE) + cover-paragraph templates + Tier 1/2/3 company lists + cadence math.

---

## 11. Slip policy — what to cut when the week falls short

Each month has implicit buffer (project weeks are scope-capped, not time-capped). If a month overruns by >1 week or a Sunday review shows the week's hours dropped below 22 or mood dropped to Yellow-down: **cut scope**, in this order:

1. **Optional curriculum polish first** — drop subgraph-viz polish (Day 59) and multimodal/RoPE concept depth. (ColPali, RLHF hands-on, and vLLM hands-on were already reduced to concepts-only in v1.3 — their slots now fund the backend-interview days in 09 and are no longer available as buffer.)
2. **MedGemma parallel** (if in Weeks 6–7) — hold at "shipped adapter, no polished demo"
3. **AlloyNext FDE blog post** — shrink from 1,500 words to LinkedIn post
4. **CIFAR-10 polish** — accept the scope-cap
5. **SAA scope** — shrink to pass-line study rather than mastery of every domain

The last two weeks (interview sprint) are **protected — never consumed by study.** SAA exam date may slip to Week 9 maximum; beyond that, take the exam at pass-line readiness rather than blocking Month 3.

**Never cut:** applications, sleep, mental-health rest days, weekly log entries.

---

## 12. What this plan explicitly does NOT do

- It does not promise a job in 4 weeks. The realistic range is **8–14 weeks to first offer** per [`07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md).
- CKA, DOP-C02, MLA-C01 (deferred — revisit after first offer).
- Kubernetes beyond Docker (not required for target roles at this level).
- Migrating existing GCP projects to AWS (never — see §6 platform note).
- New greenfield portfolio projects beyond the flagship extension (Iron Rule #2).
- Waiting to apply until "ready" (Iron Rule #3 — applications start Week 1).
- It does not chase FAANG-tier or top AI labs first. T1 targets are realistic per [`03_APPLICATION_STRATEGY.md`](03_APPLICATION_STRATEGY.md).
- It does not pretend AI tools weren't used to build your existing projects. Defensibility under interview pressure is the test — see [`../project_calibration/`](../project_calibration/) §7 checklists.

---

## 13. Cross-references

- Per-project calibration playbooks → [`../project_calibration/`](../project_calibration/)
- Daily / weekly log templates → [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md)
- Application targets, tiers, cadence, resume variants → [`03_APPLICATION_STRATEGY.md`](03_APPLICATION_STRATEGY.md)
- Live market state + portfolio audit (Jun 16 2026) → [`07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md)
- Visa filter, salary floor, sponsor verification → [`05_VISA_AND_SPONSORSHIP.md`](05_VISA_AND_SPONSORSHIP.md)
- Screening-call spine → [`06_SCREENING_CALL_PREP.md`](06_SCREENING_CALL_PREP.md)
- Curriculum day-by-day → [`09_CURRICULUM.md`](09_CURRICULUM.md)
- Archetype proof points (CV evidence) → [`../HUNT_LIST_FRAMINGS.md`](../HUNT_LIST_FRAMINGS.md) *(status: needs trim to top-3 archetypes + AI/ML Research)*
- Dashboard for today's card + progress → [`../dashboard/`](../dashboard/)
- Session log → [`../_sessions.md`](../_sessions.md) · daily log → [`../_log.md`](../_log.md) · applications → [`../_applications.md`](../_applications.md)

---

## 14. History

- **v1.0** (2026-07-04): initial 17-week blend authored (Jul 5 – Oct 31), superseding the 12-week `00_PLAN.md`.
- **v1.1** (2026-07-04): absorbed the constitution content (Iron Rules, mood ladder, hour ladder, single goal, sunday cadence) from the retired `00_PLAN.md`. `00_PLAN.md` deleted; this file is the single plan.
- **v1.2** (2026-07-13 date reset): shifted window from Jul 5 – Oct 31 to Tue Jul 14 – Mon Nov 9 per user's "start from tomorrow" call. Weeks now run Tue → Mon (Day 1 = Tue Jul 14). All content unchanged; only calendar boundaries moved 9 days later.
- **v1.3** (2026-07-13): backend-interview coverage patch from the curriculum coverage audit (Cowork session): coding-drills stream defined (DSA/SQL/kata from Week 1), 09 day-swaps (Days 9/20/39/62 — Postgres depth, async correctness, backend system design, debug drill), exit gates extended with DSA/SQL/Postgres/system-design bars, Week-16 drill sets alternate ML ↔ backend, mock-format rule (FDE + pair-programming-with-AI), GraphRAG positioning + DS contingency notes, 09 dates aligned to the v1.2 window.

**Prior chapters preserved in `history/`:**
- Operation Skill Forge (Jan 11 – Mar 22 2026, planned but never ran) → `history/00_PROGRAM_CONSTITUTION.md`, `history/01_CURRICULUM_REFERENCE.md`, `history/02_ACTIVE_TRACKER.md`
- Week-1 calibration snapshot (2026-05-20, pre-reset assumptions) → [`../_week1_calibration.md`](../_week1_calibration.md)
- May 19 → Jun 14 window: doc set shipped, Jun 13 reconciliation captured, but calendar went off-track. The Jun 14 date-reset made Credit_Scorer Phase 1 of a 12-week plan; that plan was then superseded by v1.0 above on Jul 4.
