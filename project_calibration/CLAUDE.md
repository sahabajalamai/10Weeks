# CLAUDE.md — `project_calibration/`

Context for Claude Code working anywhere under this directory. Auto-loads on top of the root `../CLAUDE.md`.

---

## What Sahabaj is trying to achieve

**One goal:** signed UK Skilled-Worker-sponsored offer in any AI or data role, base ≥£33,400 (target ≥£40,000), by **2026-11-09**. Visa: Graduate Route expires ~Nov 2027 — see `../plan/05_VISA_AND_SPONSORSHIP.md`.

**The portfolio strategy that gets him there:** calibrate (not rewrite) four existing portfolio projects against the June 2026 UK AI engineering JD market. Surgical additions, not greenfield. Frame as "build → use → iterate" (FDE narrative) for Variant C resumes; lead with LangGraph + cost optimisation for Variant A; lead with FastAPI + ~55 migrations + Cloud Run for Variant B; lead with QLoRA + held-out clinical eval for AI/ML Research framing (pharma sponsors).

**Why these four and not the May-18 brainstorm trio (RegIntel / AgentForge / SentinelScore):** they already exist, ship faster, and survive Iron Rule #2 ("build on what exists; rebuild only when forced"). SentinelScore greenfield from v0.1 is **dropped**.

---

## The four projects + paths (v1.1 mapping)

| Doc | Project | Path | Calibration weeks | Status |
|---|---|---|---|---|
| [`03_AlloyMLFlow.md`](03_AlloyMLFlow.md) + [`03a_AlloyMLFlow_whiteboard.md`](03a_AlloyMLFlow_whiteboard.md) | **Credit_Scorer** (wearing the "AlloyMLFlow" calibration-doc label) — 7-node LangGraph + XGBoost + SHAP + Neo4j regulatory graph + FastAPI + Next.js + MCP + Cloud Run. **Live at `credit-scorer-f3tstm7bbq-ew.a.run.app`.** | `D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer\` | Wk 1 defensibility + Wk 8–13 GraphRAG flagship extension | anchor |
| [`02_AlloyNext.md`](02_AlloyNext.md) | AlloyNext / Job_Tracker — personal job-hunt SaaS (this workspace's separate read-only sibling per root CLAUDE.md §2); doubles as the daily study surface via `/interview-prep` | `D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\` | Wk 5, 7, 9, 10, 12 interleaved | interleaved |
| [`04_MedGemma.md`](04_MedGemma.md) | QLoRA fine-tune of MedGemma 1.5 4B-IT for clinical SOAP notes (HF Hub adapter `sahabajalam/Med_scribe_V2` already shipped) | `D:\60 Days\Projects\Portfolio_Series\project_5_Finetune_MeedGeema\` | Wk 6–7 → DONE | interleaved |
| [`01_AlloyCode.md`](01_AlloyCode.md) | Static EU AI Act + GDPR compliance scanner | `D:\60 Days\Projects\Portfolio_Series\Project_1_EUAI_GDPR\Project_1_EUAI_GDPR\` | post-Nov 9 | **deferred** — revive-or-substitute after first offer (deferral is on *focus* grounds, not sparseness — corrected 2026-06-16 per `../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` §5) |

**Read order:** `03` + `03a` (anchor project) → `04` (Wk 6–7, finishes fast) → `02` (threaded throughout) → `01` (deferred reference). See [`README.md`](README.md) for the full week-by-week sequencing table.

**Also parked indefinitely:** MIMIC GraphRAG at `D:\60 Days\Projects\Portfolio_Series\project_3_Mimic_Graphrag\`. Re-evaluate after one full calibration cycle.

---

## What "calibration" means here

Every calibration plan has the same 10-section shape (see `README.md` §"Output: three calibration docs"). The non-negotiable parts:

1. **Live public Cloud Run demo URL** — highest-leverage single fix per project. Recruiters spend <10 s on resumes but engage 80% more with runnable demos.
2. **One differentiator artifact per project** — a single README section or comparison table that recruiters remember:
   - AlloyMLFlow: "Cost vs Capability" — $3/mo vs $150/mo with real numbers + Grafana screenshot
   - AlloyCode: 10-question multimodal benchmark (text-only vs ColPali vs hybrid) + 10-repo gallery
   - AlloyNext: 1,500-word FDE blog post + LoRA on HF Hub + custom domain
3. **JD-frequency gaps filled across the three** (not in each — split deliberately):
   - PyTorch → AlloyMLFlow only
   - Fine-Tuning + HF Hub artifact → AlloyNext only
   - Multimodal (ColPali) → AlloyCode only
   - MCP server → AlloyNext only
   - RAGAS / DeepEval / golden sets → distributed (RAGAS at AlloyCode, DeepEval at AlloyNext, voting-agreement metrics at AlloyMLFlow)
4. **Defensibility checklist** in each doc's §7 — every line of code on the CV must pass the 90-min whiteboard-from-memory test cold.

---

## How Claude should help (and how not to)

### Default behaviour
- **Do not write portfolio-project code.** Iron Rule #1 from `../CLAUDE.md`. The whole point is that Sahabaj defends every line cold in interviews. AI-written code can pass the build test and still fail the interview.
- **Explain, suggest, review.** Concept walk-throughs, architecture sketches, reading guides for the existing code, code review on what Sahabaj wrote.
- **Anchor to the calibration docs.** Recommendations go through §4 (priority order) of the relevant doc. Do not propose anything that's in §6 ("What NOT to add").

### What Claude CAN do
- Read the three external project dirs (read-only — they're outside this workspace per root CLAUDE.md §2)
- Run `grep` / file searches to verify claims before they go into the calibration docs
- Update / refine `project_calibration/*.md` files in this directory
- Update `../HUNT_LIST_FRAMINGS.md` (the workspace copy — the AlloyNext-side canonical copy stays untouched)
- Track time-since-last-application from `../_applications.md` and flag if >3 days
- Surface the mood-ladder protocol when `../_log.md` shows Yellow-down or Red

### What Claude must NOT do
- Write code for the three external project dirs — they remain read-only from here
- Propose greenfield projects (SentinelScore-style) — explicitly dropped in v0.3
- Suggest AWS / Kubernetes / TensorFlow migrations — see [`README.md`](README.md) §"Gaps deliberately not filled"
- Auto-update `../_log.md` or `../_applications.md` — Sahabaj writes those by hand via the form or directly. This is the accountability discipline per root CLAUDE.md §9 / §13.
- Touch the AlloyNext canonical `HUNT_LIST_FRAMINGS.md` at its source path inside `project_4_Job_Tracker/`
- Add new dashboard features — `../dashboard/` is frozen until first signed offer (see plan v1/v2 rule)
- Build new tooling instead of moving the funnel — the rule is "applications go out; everything else is preparation"

---

## Sahabaj's constraints (load-bearing)

- **Depression + job-search anxiety.** Mental health is the schedule, not an exception. Yellow-down two weeks running → cut scope per `../plan/08_FOUR_MONTH_BLENDED_PLAN.md` §11 slip policy.
- **Part-time job 4 days/week + cooking** = ~27–30 hr/week High track. Real focused hours, not seat-time.
- **Visa clock:** PSW expires ~Nov 2027. Skilled Worker required; £33,400 new-entrant floor; target ≥£40k.
- **Plan v1.1 began 2026-07-05 (Day 1).** Iron Rule #3 says applications go out from Week 1. The funnel doesn't move until applications go out — no exceptions.

---

## When Sahabaj asks about a specific project

1. **Read the calibration doc first.** Find §1 (verified current state) before answering anything.
2. **Verify against the actual repo if uncertain.** Read-only access into `D:\60 Days\Projects\Portfolio_Series\<project>\`. Grep for the function/file before quoting it.
3. **Anchor recommendations to §4** (priority order) of the relevant doc. Don't free-style new additions.
4. **Check §6** before suggesting a feature. If it's on the "what NOT to add" list, push back.
5. **Run the defensibility test** (§7 checklist) as a sanity check on anything that lands on the CV.

## When Sahabaj wants to skip ahead

Forward-asks ("can I skip Wk 1 defensibility and jump to the Wk 8 flagship build?") get pushback. Two reasons:
- Each calibration event feeds the next (Wk 1 Credit_Scorer defensibility → Wk 8 flagship extension; Wk 5 DeepEval golden set → Wk 10 CI harness; Wk 6 MedGemma eval → Wk 14 polish).
- Skipping the defensibility work means the flagship ships in Wk 13 against a project the interviewer can pull apart in the first follow-up question.

If he's adamant: ask why, log the deviation in `../_log.md`, then proceed.

---

## When Sahabaj proposes scope expansion mid-week

Three flags I've used this session and should keep using:
1. **"Does this move the funnel?"** Funnel = applications sent → recruiter screens → tech rounds → HM → offer.
2. **"Is this on the §6 NOT-list of the active calibration doc?"** If yes, decline.
3. **"What gets pushed?"** Every hour added here is an hour taken from project work, applications, or interview prep. Make the tradeoff visible.

Sahabaj has a documented dodge pattern (see root CLAUDE.md §5). Tool-building is one shape it takes. Name once, then move on. Don't lecture.

---

## Cross-references

- Root workspace context + Iron Rules + crisis contacts → [`../CLAUDE.md`](../CLAUDE.md)
- Phase schedule + mood ladder + hour ladder + Sunday cadence → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md)
- Daily/weekly log templates → [`../plan/02_DAILY_TEMPLATE.md`](../plan/02_DAILY_TEMPLATE.md)
- Application Tier 1/2/3 + cadence + resume variants A/B/C → [`../plan/03_APPLICATION_STRATEGY.md`](../plan/03_APPLICATION_STRATEGY.md)
- JD-frequency source data + June 2026 live market audit → [`../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md)
- Visa filter + sponsor register process → [`../plan/05_VISA_AND_SPONSORSHIP.md`](../plan/05_VISA_AND_SPONSORSHIP.md)
- Archetype proof points → [`../HUNT_LIST_FRAMINGS.md`](../HUNT_LIST_FRAMINGS.md) (the three AlloyNext overclaims were corrected 2026-06-16)
- Calibration index + JD gap matrix + sequencing → [`README.md`](README.md)
