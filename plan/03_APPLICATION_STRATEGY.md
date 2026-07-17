# 03 — Application Strategy

The 12-week plan succeeds or fails on **application throughput times match quality**. This file turns the market research in `07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` into a concrete weekly system: which companies, which resume variant, what cadence, what to track.

> **HARD FILTER — apply before every application:** Sahabaj is on a Graduate Route (PSW) visa with ~1.5 years remaining. He needs Skilled Worker visa sponsorship from the eventual employer. **Only apply to companies on the [Register of Licensed Sponsors — Workers](https://www.gov.uk/government/publications/register-of-licensed-sponsors-workers).** Salary floor must be **≥£33,400** (new-entrant threshold), target **≥£40,000**. See [`05_VISA_AND_SPONSORSHIP.md`](05_VISA_AND_SPONSORSHIP.md) for the full filter. **Do NOT mention visa status in cover letters.** Raise it only when the recruiter asks about availability at the end of the screen.

---

## 1. Three tiers

Every UK target maps to one of three tiers. The tier decides resume variant, application priority, and whether you burn a real shot now or wait.

### Tier 1 — High-leverage, apply this week
Companies actively hiring junior/early-career, where your profile clears the obvious filters. These are your **primary funnel**. Apply with the most-aligned resume variant. Goal: get into the interview pipeline within 2–3 weeks so you're sharp by Week 6+.

| Company | ATS / Source | Role types open (May 2026) | Resume variant | Notes |
|---|---|---|---|---|
| **Anthropic London** | Greenhouse — on watched list | 52 open London roles; junior AI eng exists | Agentic | MSc Distinction credible; £340k senior reference suggests strong junior comp |
| **OpenAI London** | Ashby — on watched list | FDE London + AI Eng | Agentic (or FDE for the FDE role) | Targeting 8000 staff end-2026 |
| **ElevenLabs** | Ashby — on watched list | Multiple AI Eng | Agentic | $11B valuation Feb 2026, hypergrowth |
| **PolyAI** | Greenhouse — on watched list | Conversational AI eng | Agentic | London, your archetype-1 fit |
| **GoCardless** | Greenhouse — on watched list | Full-stack Python + Ruby | Backend | Junior pathway exists; AI tools team |
| **EY UK FDE practice** | **NOT** on watched list — **add** | Graduate / entry-level FDE | FDE | **Launched April 2026**; first Big-4 in UK |
| **Isidor (via Bright Network)** | NOT on watched list — add | Forward Deployed Engineer 2026 | FDE | **Explicit grad/entry-level intake** |
| **Mistral London** | Ashby — on watched list | Junior LLM eng | Agentic | Active hiring |
| **DeepMind / Google Cloud London** | Greenhouse — on watched list | Wide range; Google Cloud has 59 FDE roles globally | Agentic + FDE | Add Google Cloud careers explicitly to scanner |
| **Stability AI** | Greenhouse — on watched list | London open-source AI | Agentic | Apply opportunistically |

**Tier 1 cadence:** **3–5 high-quality, individually-tailored applications per week.** Each one gets a custom cover paragraph that names the team, the product, and one technical detail you noticed.

### Tier 2 — Volume / safety net
Companies where the role match is good but the differentiator is small. Worth applying broadly with light tailoring. Interview reps that you don't mind losing.

| Company / Source | Role types | Resume variant |
|---|---|---|
| Monzo (note: Go/Kotlin not Python) | Internships + DS roles | Backend (DS angle) |
| Tide, Zopa, Moneybox | Backend Python | Backend |
| Stripe, Intercom | Junior eng | Backend or Agentic |
| Mews, Cleo | Python backend | Backend |
| GitLab, Datadog, Sentry | Python AI/observability | Backend |
| Notion, Linear, Supabase | Python + TS | Backend |
| Cohere (⚠️ 15% layoffs Oct 2025) | Customer Eng | Agentic — apply but don't bank |
| Klarna, Capital.com, Farfetch | Python at scale | Backend |
| Workday companies (GSK, AstraZeneca, Barclays, Lloyds, Unilever, Shell, BP, RELX) | Various grad DS / DE | Backend or DS (Data Scientist resume variant — TBD) |
| Smaller fintechs / AI startups on LinkedIn | Various | Tailored per JD |

**Tier 2 cadence:** **8–12 applications per week.** Light tailoring (one-sentence opener referencing the company; otherwise reuse the variant). The point is volume — phone screens are the goal.

### Tier 3 — Stretch / wait-and-strengthen
Companies you want but where the profile isn't ready. **Do not apply until weeks 8+** unless a specific role explicitly opens for fresh-grads/internship. Burning a shot at these in Week 2 wastes a 12-month re-application window.

| Company | Why wait |
|---|---|
| Palantir London (Senior FDE) | £155k–£195k band; senior-only |
| Databricks senior FDE | Senior-only at junior comp |
| Senior AI eng at Wayve, Synthesia, Isomorphic | Mostly senior + research-PhD |
| Top consulting (McKinsey, BCG) | Different lane |

**Tier 3 cadence:** **0 in Weeks 1–7. 1–2/week in Weeks 8–12 if a junior posting appears.**

---

## 2. Companies to add to `src/scanner/watched_companies.py`

These surfaced in `07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` as actively hiring but are not in your scanner today. Adding them is a 10-minute task in AlloyNext **and you can do it without code-modifying anything else** — these are just new rows.

| Company | ATS | London office? | Priority |
|---|---|---|---|
| Wayve | (check; likely Greenhouse) | yes | high |
| Synthesia | (check) | yes | high |
| Improbable | (check) | yes | medium |
| Isomorphic Labs | (DeepMind sister) | yes | medium |
| Cleo | (check; Ashby likely) | yes | medium |
| Google Cloud | Google careers | yes | high (59 FDE roles) |
| Databricks | (Greenhouse likely) | yes | medium |
| Ramp | (Ashby) | partial | low (mostly US) |
| Rippling | (Ashby) | partial | low |
| Lumora Solutions | LinkedIn | yes | medium (FDE-focused) |
| EY UK | EY careers | yes | high (FDE practice) |
| Accenture | Accenture careers | yes | medium |
| Deloitte | Deloitte careers | yes | medium |
| BJSS | BJSS careers | yes | medium |
| Isidor | Bright Network | yes | high (grad FDE intake) |
| MillTechFX | Bright Network | yes | low (junior platform eng) |

Adding these widens your scanner without changing AlloyNext code — just appending to the watched list.

---

## 3. Three resume variants

The headlines and lead-projects below are the version from `07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` §6, brought here for daily reference. **Pick the variant per role** — never send the same resume to every company.

### Variant A — Agentic Systems Engineer (use for Tier 1 AI / LLM Eng roles)

> **Headline:** Early-career AI Engineer | Production agent systems (LangGraph-pattern, Gemini, Neo4j) | MSc DS Distinction
>
> **Lead project:** AlloyNext — block-by-block agentic evaluator (will be relabelled LangGraph in Phase 4)
> **Second project:** GraphRAG over MIMIC-IV + PubMed
>
> **Apply with this variant to:** Anthropic, OpenAI, ElevenLabs, PolyAI, Mistral, Cohere, DeepMind, Stability, GitLab AI team, Notion AI features.

### Variant B — Backend / Software Engineer (use for Tier 1+2 Backend roles, your highest-volume funnel)

> **Headline:** Backend Engineer | Python · FastAPI · Postgres · GCP | Full-stack capable
>
> **Lead project:** AlloyNext — 111 FastAPI routes, 34 SQL migrations, 28k LOC Next.js, Cloud Run pipeline
> **Second project:** Azure vectorised inference endpoint (3s → 25ms)
>
> **Apply with this variant to:** GoCardless, Monzo (DS angle), Tide, Zopa, Moneybox, Stripe, Mews, Cleo, GitLab, Datadog, Sentry, Notion, Linear, Supabase, Klarna, Workday-listed grad schemes.

### Variant C — Forward Deployed Engineer (use for FDE / Customer Eng roles)

> **Headline:** Forward-Deployed-pattern Engineer | Build → use → iterate loop | Python + AI production stack
>
> **Lead project:** AlloyNext — dogfooding-driven product loop (40 commits / 60 days as sole user)
> **Second project:** MIMIC-IV PoC — deployable 1,500-patient slice of a 53K-patient dissertation system
>
> **Apply with this variant to:** EY UK FDE, Isidor (Bright), OpenAI London FDE, Anthropic Customer Eng, Google Cloud FDE London, Lumora, Intercom Customer Eng, Accenture / Deloitte / BJSS AI practices.

---

## 4. Weekly cadence per month (v1.1 — 17-week map)

Aligned to [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md) §8. Applications run **from Week 1** (Iron Rule #3).

| Month | Week | Dates | Tier 1 apps | Tier 2 apps | Mocks | Real interview target |
|---|---|---|---|---|---|---|
| **1 — ML Foundations + AWS Core Four** | 1 | Jul 14–20 | 2 | 3 | 0 (set up Pramp) | 0 |
|  | 2 | Jul 21–27 | 2 | 3 | 1 (Credit_Scorer walk-through) | 0 |
|  | 3 | Jul 28–Aug 3 | 2 | 3 | 1 | 0 |
|  | 4 | Aug 4–10 | 2 | 3 | 1 (Mini-GPT attention formula cold) | 0–1 |
| **2 — LLM Engineering + SAA Exam** | 5 | Aug 11–17 | 2 | 3 | 1 (RAGAS/DeepEval concept walk-through) | 0–1 |
|  | 6 | Aug 18–24 | 2 | 3 | 1 (LoRA math + MedGemma metrics) | 1 |
|  | 7 | Aug 25–31 | 2 | 3 | 1 (MedGemma calibration DONE) | 1 |
|  | 8 | Sep 1–7 | 2 | 3 | 1 (system design: RAG for 1M users) | 1 |
| **3 — GraphRAG Flagship + Agents** | 9 | Sep 8–14 | 3 | 5 | 2 (defend Credit_Scorer's regulatory graph) | 1 |
|  | 10 | Sep 15–21 | 3 | 5 | 2 (entity/relation extraction) | 1–2 |
|  | 11 | Sep 22–28 | 3 | 5 | 2 (multi-hop traversal + RAGAS comparison) | 2 |
|  | 12 | Sep 29–Oct 5 | 3 | 5 | 2 (LangGraph nodes/state; AlloyNext rename ships) | 2 (aim for 1 real screen) |
|  | 13 | Oct 6–12 | 3 | 5 | 2 (agent patterns, LangSmith); **blog post drafted** | 2+ screens |
| **4 — Production Polish + Interview Sprint** | 14 | Oct 13–19 | 3 | 7 | 3 (Docker/CI/CD, injection defense); **blog published** | 3+ screens |
|  | 15 | Oct 20–26 | 3 | 7 | 3 (portfolio polish; READMEs + Looms) | 3+ screens |
|  | 16 | Oct 27–Nov 2 | 4 | 8 | 4 (daily whiteboard drills: GD, backprop, attention, GraphRAG) | ≥1 HM round |
|  | 17 | Nov 3–9 | 4 | 8 | as scheduled (system-design bank rehearsed) | **JOB-READY CHECKPOINT** — every project passes 90-min whiteboard test |

**Totals (High track, on-plan):** ~44 Tier-1 apps + ~76 Tier-2 apps = **~120 cumulative applications** over 17 weeks + ~28 mocks + ≥6 real screens. **The plan's Nov 9 job-ready gate expects ≥120 cumulative applications** — see [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md) §8 Month-4 exit definition.

**Volume vs conversion:** if by Week 6–8 the funnel is dead (zero screens after ~30 apps), the problem is resume framing or the CV gap story, not the projects — revise the headlines using the three variants below (§5) before adding volume.

---

## 5. Cover-paragraph templates (Tier 1)

Tier 1 applications get an individual cover paragraph. Templates by archetype:

### Agentic template
> Hi [hiring manager / "team"],
>
> I'm applying for the [role] at [company]. I'm an early-career AI engineer with an MSc Data Science (Distinction) returning from a career break via intensive self-directed work since January. I noticed [company] is [one technical specific you genuinely noticed from their blog / careers page / product]. My most relevant project is [AlloyNext / GraphRAG] — [one-sentence specific that maps to their stack]. Resume attached; happy to walk through any layer in detail.

### Backend template
> Hi,
>
> Applying for the [role]. Backend-leaning generalist; MSc Data Science Distinction; returning from a career break. Recent: AlloyNext — 111 FastAPI routes + 34 SQL migrations + Cloud Run pipeline. The [specific thing from their JD or eng blog] caught my eye because [genuine reason]. Resume attached.

### FDE template
> Hi [hiring manager],
>
> Applying for the [role]. The FDE pattern — ship the integration, use it, iterate against the friction — is how I prefer to work; honest scope is that I haven't done this with a paying customer, but I ran the same loop against myself as the sole user of AlloyNext (40 commits / 60 days) and shipped a Chrome extension companion when web friction was too high. Returning from a career break via intensive self-directed AI engineering. Resume attached.

**Length cap:** 80 words. Recruiters scan; long covers get skipped.

---

## 6. The honest funnel math

Industry junior-tech-job market in UK May 2026 is contracted (46–53% drop per `07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` §2.1). Realistic conversion at your profile:

- **Application → recruiter screen:** 8–15% if resume is on-target (Backend variant Tier 2). Closer to 3–5% for Tier 1 senior-bias roles.
- **Recruiter screen → technical:** 50–70% (you clear the basics easily).
- **Technical → hiring manager:** 30–50% (this is where defensibility kicks in — Phase 1 Week 1 work pays off here).
- **HM → offer:** 30–50% if the rest cleared.

**Implied math:** 100 Tier-2 + 30 Tier-1 applications = ~10–15 screens → ~6–10 technicals → ~3–5 HM rounds → **1–2 offers**.

**Translation:** the plan budgets ~163 applications over 12 weeks. The honest expectation is **1–2 offers if everything works**. That's why the plan is 12 weeks, not 4.

---

## 7. Red flags to filter out before applying

Per the v03 design-evolution proposal in `devlog/design-evolution/v03-workflow-and-pipeline-redesign.md`, your archetype framings should eventually carry red-flag tags. Until then, use this heuristic:

- "5+ years experience required" — skip (waste of an application unless they explicitly mention career-returners)
- "PhD required" or "PhD strongly preferred" — skip unless the rest is exceptional
- "Senior" / "Staff" / "Principal" in title — skip (you'll be filtered)
- "On-call" + "single engineer team" — skip during mental-health context
- Stack you have zero exposure to (Rust / Elixir / Haskell at the core) — skip; not worth the prep cost
- "Sales engineering" / "pre-sales" titles dressed as FDE — read the actual role; if it's 80% client meetings 20% code, skip unless you want that path

Better to send 12 strong applications than 30 random ones.

---

## 8. When the plan says drop apps for a week

Per `08_FOUR_MONTH_BLENDED_PLAN.md` §5 Mood Ladder:
- 🟡 **Yellow-down two consecutive weeks** → drop Tier 1 applications for one week, keep Tier 2 light tailoring, focus rest of energy on mental health
- 🔴 **Red** → all applications paused; the offer math is meaningless if you can't show up

Applications are easier to resume than mental health is to repair. The system tolerates a week's pause; one phone screen you fail because you're not present costs more than one missed week of applying.

---

## Cross-references

- Phase timeline + weekly milestones → [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md) §6–§10
- Per-project deliverables that gate when each resume variant is ready → [`project_calibration/`](project_calibration/)
- Daily application count + funnel logging → [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md) Application log section
- Source data behind every Tier 1 company pick → [`07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md)
- Source archetype proof points that map to each resume variant → [`HUNT_LIST_FRAMINGS.md`](HUNT_LIST_FRAMINGS.md)
