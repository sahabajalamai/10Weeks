# 4-Month Plan — Jul 14 to Nov 9, 2026

The operational plan for Sahabaj's UK AI/Backend/FDE job hunt. Supersedes the lapsed `history/00_PROGRAM_CONSTITUTION.md`, `history/01_CURRICULUM_REFERENCE.md`, and `history/02_ACTIVE_TRACKER.md`, plus the retired v0.5 12-week `00_PLAN.md`.

**Single goal:** signed UK **Skilled-Worker-sponsored** offer in **any AI or data role**, base ≥£33,400 (target ≥£40,000), by **2026-11-09**. Visa context: [`plan/05_VISA_AND_SPONSORSHIP.md`](plan/05_VISA_AND_SPONSORSHIP.md).

> 📅 **Plan v1.2 (2026-07-13 date reset).** The single source of truth is [`plan/08_FOUR_MONTH_BLENDED_PLAN.md`](plan/08_FOUR_MONTH_BLENDED_PLAN.md) — 17-week blended plan covering AI/ML curriculum + AWS SAA + GraphRAG flagship + interview prep. Iron Rules, mood ladder, hour ladder all live in that file. Weeks run **Tuesday → Monday**; Day 1 = Tue Jul 14.

---

## Where you are

The dashboard at [`dashboard/`](dashboard/) reads the current calendar day from your system clock and shows today's card + week calendar + progress strip. Open it at `http://localhost:3000/` after `cd dashboard && npm run dev`.

- **Window:** Tue 2026-07-14 → Mon 2026-11-09 (Day 1 → Day 119, 17 weeks).
- **Track:** 4-track blend — AI/ML curriculum (12 hr/wk) · Cloud/SAA (6 hr/wk) · Interview prep (5 hr/wk) · Coding drills (4 hr/wk) = ~27 hr/wk High track.
- **Daily study surface:** Job_Tracker's `/interview-prep` route. Calibration plans in [`project_calibration/`](project_calibration/) feed proof points into it via `covered_by_projects[]`.
- **Daily discipline (Iron Rule #5):** one line in `_log.md`, one line per session in `_sessions.md`, one line per application in `_applications.md`.

---

## Quick-scan structure

| Month | Weeks | Dates | Focus | Exit gate |
|---|---|---|---|---|
| **1 — ML Foundations + AWS Core Four** | 1–4 | Jul 14 – Aug 10 | GD + backprop hand-derived · Mini-GPT from scratch · AWS IAM/EC2/S3/VPC · Credit_Scorer defensibility | Derive GD + backprop by hand; transformer runs; churn API on AWS; ≥20 apps |
| **2 — LLM Engineering + SAA Exam** | 5–8 | Aug 11 – Sep 7 | BERT · LoRA/QLoRA · eval frameworks · MedGemma calibration · SAA Domains 3–4 · **SAA exam** | SAA passed; MedGemma defensible with measured numbers; ≥40 cumulative apps |
| **3 — GraphRAG Flagship + Agents** | 9–13 | Sep 8 – Oct 12 | Neo4j · GraphRAG methodology · flagship build on Credit_Scorer's regulatory graph · AlloyNext LangGraph rename · LangSmith | Flagship live with measured eval; blog post drafted; ≥80 cumulative apps; real screens |
| **4 — Production Polish + Interview Sprint** | 14–17 | Oct 13 – Nov 9 | CI/CD · vLLM/quantization · READMEs/Looms/metrics · whiteboard drills · **Job-ready checkpoint Nov 9** | ≥120 cumulative apps; every top-3 project passes the 90-min whiteboard test; signed offer or clear funnel |

Full detail in [`plan/08_FOUR_MONTH_BLENDED_PLAN.md`](plan/08_FOUR_MONTH_BLENDED_PLAN.md) §8. Curriculum days 1–63.5 in [`plan/09_CURRICULUM.md`](plan/09_CURRICULUM.md).

---

## The three archetypes (top-3 targeted)

1. **Agentic Systems Engineer** — primary lane. Anthropic, OpenAI, ElevenLabs, PolyAI, Mistral, Cohere, DeepMind, Stability.
2. **Backend / Software Engineer** — safety net. GoCardless, Monzo, Tide, Stripe, Notion, Linear, Supabase, Klarna. Highest-volume funnel.
3. **Forward Deployed Engineer** — differentiator. EY UK FDE practice, Isidor (Bright Network), OpenAI London FDE, Google Cloud London.

MedGemma unlocks an **AI/ML Research** lane for pharma sponsors (GSK, AstraZeneca, Isomorphic Labs, RELX). Full archetype scorecard + three resume variants + company deep-dives in [`plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §4.

---

## Portfolio (4 projects)

Per Iron Rule #2, curriculum greenfield weeks are replaced by calibration of existing projects wherever one exists. Playbooks in [`project_calibration/`](project_calibration/).

- **Credit_Scorer / AlloyMLFlow** — 7-node LangGraph + XGBoost + SHAP + Neo4j regulatory graph + FastAPI + Next.js + MCP + Cloud Run credit-scoring system. **Live at `credit-scorer-f3tstm7bbq-ew.a.run.app`.** The portfolio anchor.
- **AlloyNext / Job_Tracker** — job-hunt SaaS + Chrome extension + dev-journal CLI. FDE-narrative product; also the daily study surface via `/interview-prep`.
- **MedGemma** — QLoRA fine-tune (`sahabajalam/Med_scribe_V2` on HF Hub). Only fine-tuning artifact in the set.
- **AlloyCode / EUAI_GDPR** — static EU AI Act + GDPR compliance scanner. Deferred to post-Oct 31 on **focus** grounds (see [`plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §5 correction — it is mature, not sparse).

---

## File map

- [`plan/08_FOUR_MONTH_BLENDED_PLAN.md`](plan/08_FOUR_MONTH_BLENDED_PLAN.md) — **start here.** The single plan doc (v1.1). Single goal, Iron Rules, mood ladder, hour ladder, 17-week timeline, curriculum→project mapping, weekly rhythm, slip policy.
- [`plan/09_CURRICULUM.md`](plan/09_CURRICULUM.md) — Days 1–63.5 curriculum expanded from `08_` §8 into per-day content. Dashboard reads this.
- [`plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) — blended market audit (Jun 16 live re-audit + May 18 archetype scorecard/resume variants).
- [`plan/03_APPLICATION_STRATEGY.md`](plan/03_APPLICATION_STRATEGY.md) — Tier 1/2/3 company lists, weekly cadence, three resume variants, cover-paragraph templates, funnel math.
- [`plan/02_DAILY_TEMPLATE.md`](plan/02_DAILY_TEMPLATE.md) — daily entry template + Sunday weekly review.
- [`plan/05_VISA_AND_SPONSORSHIP.md`](plan/05_VISA_AND_SPONSORSHIP.md) — sponsorship filter, salary floor, gov.uk register process.
- [`plan/06_SCREENING_CALL_PREP.md`](plan/06_SCREENING_CALL_PREP.md) — reusable spine for recruiter / career-coach calls.
- [`project_calibration/`](project_calibration/) — per-project calibration playbooks. Credit_Scorer defensibility audit at [`03a_AlloyMLFlow_whiteboard.md`](project_calibration/03a_AlloyMLFlow_whiteboard.md).
- [`HUNT_LIST_FRAMINGS.md`](HUNT_LIST_FRAMINGS.md) — 10 archetype proof points (status: needs trim to top-3 + AI/ML Research).
- [`_jt_usage_log.md`](_jt_usage_log.md) · [`_sessions.md`](_sessions.md) · [`_week1_calibration.md`](_week1_calibration.md) — logs.
- [`dashboard/`](dashboard/) — Next.js today-card + progress-strip + markdown reader. Reads `plan/09_CURRICULUM.md` and `08_` §8 weekly tables directly.
- [`history/`](history/) — frozen Operation Skill Forge artefacts.

---

## Honest expectations

- **Timeline:** 8–14 weeks to first offer per [`plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §2. The 17-week plan budgets Weeks 15–17 as the interview sprint (protected — never consumed by study).
- **Conversion:** ~120–150 cumulative applications → ~15–20 recruiter screens → ~8–12 technical → ~4–6 hiring-manager → **1–2 offers**. See [`plan/03_APPLICATION_STRATEGY.md`](plan/03_APPLICATION_STRATEGY.md) §6.
- **Risks:** depression load drops a week's productivity to zero occasionally. The plan has explicit ladders for that ([`plan/08_FOUR_MONTH_BLENDED_PLAN.md`](plan/08_FOUR_MONTH_BLENDED_PLAN.md) §3 mood ladder + §11 slip policy). Two consecutive Yellow-down weeks → cut scope, do not push through.
- **What this plan does NOT promise:** a job in 4 weeks; FAANG / top-AI-lab offers without weeks 8+ of prep; that AI-assisted past work won't surface in interviews (defensibility is the whole point of the Month-1 Credit_Scorer pass and the Month-2 MedGemma calibration).

---

## Today's three actions (any day)

1. Open the dashboard at `http://localhost:3000/`. Read today's card (AI/ML + Cloud + Project + Apps).
2. Do the one AI/ML block from [`plan/09_CURRICULUM.md`](plan/09_CURRICULUM.md); log in `_sessions.md`.
3. Send the day's applications (1 on work days, 2 on Fri/free days for Months 3–4); log in `_applications.md`.

At Sunday's review: fill the weekly block in [`plan/02_DAILY_TEMPLATE.md`](plan/02_DAILY_TEMPLATE.md); check mood 7-day average against the ladder.
