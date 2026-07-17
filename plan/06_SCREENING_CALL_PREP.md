# 06 — Screening Call Prep

Reusable framing doc for short (15–30 min) intro calls with career-coach consultancies, recruiters, or hiring screeners. Open this on a second screen during the call.

The **§0 Next call** block at the top is overwritten before each call. Sections §1–§9 are the reusable spine.

---

## §0 Next call — 2026-05-27

| Field | Value |
|---|---|
| Date / time | 2026-05-27 |
| Format | Phone or video (confirm before the call) |
| Duration | 15 minutes |
| Counterparty | Paid career-coach / job-hunt consultancy (not a recruiter; not visa-specialist) |
| What they know about me | CV + LinkedIn only. **Career break and visa status are both fresh reveals.** |
| My single goal from this call | Give them honest enough inputs that the plan they build for me is executable. Underselling wastes the session; overselling produces a plan I can't deliver on. |

**One thing to internalise before dialling:** this is not a recruiter screen. I am not "selling myself to be placed." I am briefing an advisor. Honesty about the calibration gap (§4) and the visa constraint (§3) makes their advice useful. Bravado makes it useless.

---

## §1 The opener — 60–90 seconds

When they say "tell me about yourself" / "give me a quick overview":

> I'm Sahabaj — 30, MSc Data Science with Distinction, based in the UK on a Graduate Route visa. I'm coming off a 5-year career break and I've been back in deep technical work since January, building agent and backend systems end-to-end. Right now I'm working part-time, four days a week, which gives me the rest of the week to ship portfolio projects — four of them now, covering LLM agent orchestration, fine-tuning, a compliance scanner, and a full-stack job-hunt SaaS I dogfood myself.
>
> What I want from this conversation is your honest read on which of my angles — agentic AI, backend, or forward-deployed — has the best hit rate in the UK market right now given the visa timeline, and what's blocking me that I can't see from the inside.

**Word count: ~140. Spoken pace ~110 wpm = ~75 seconds.** Read it aloud once with a stopwatch before the call.

**What this opener does:**
- Anchors with the credible facts first (MSc Distinction, technical depth)
- Surfaces the break and visa as facts, not confessions (§2, §3 already half-done)
- Names the four projects without claiming depth (§4 protected)
- Ends with a *question for them* — frames me as someone hiring an advisor, not pitching for work

**What this opener does NOT do:**
- Doesn't apologise
- Doesn't pre-commit to one archetype
- Doesn't quote project metrics (those come only if probed)

---

## §2 The career-break reveal — when they probe

If they ask "what happened in those 5 years?" or "tell me more about the break":

> Family reasons — I'm not going to go into it on a 15-minute call, but it was about people who needed me, not about me drifting. I made the decision to come back in January, and since then I've been working through the public ML/AI build curriculum on my own time: agent systems on LangGraph, fine-tuning on PEFT/QLoRA, RAG over real knowledge graphs, and the FastAPI / Postgres / Cloud Run plumbing that makes all of it deployable. The break isn't a question mark for me; the question is whether the market reads it the same way.

**~45 seconds. ~80 words.**

**Do NOT:**
- Apologise. The break is a fact, not a deficit.
- Over-explain the family situation. One sentence, then pivot.
- List grievances about the market.

**Do:**
- End with the live question — "does the market read it the same way I do?" — which redirects to *their* expertise.

---

## §3 The visa surfacing — within first 5 minutes, NOT at the end

This is a deliberate departure from `03_APPLICATION_STRATEGY.md` and `05_VISA_AND_SPONSORSHIP.md`, which both say "never mention visa unless asked; raise it at end of recruiter screen." Those rules are for **recruiter screens** where visa can be an instant disqualifier. This is a **paid career coach** whose job is to advise. An advisor working without the visa constraint is wasting both our time.

**Surface it inside the first 5 minutes** — either inside the opener (built into §1) or the first time they ask "what are you looking for?"

Script if you need to add it as a separate beat:

> Quick constraint that should shape everything you advise on: I'm on a Graduate Route visa with about 18 months left. So any role we discuss has to come from a company on the UK Skilled Worker sponsor register, and the base needs to clear £33,400 — the new-entrant threshold — with a real target of £40k or above. That filter cuts the addressable market by a fair bit and I'd rather we both work inside it from the start.

**~30 seconds. ~75 words.**

**Tone:** matter-of-fact. Not apologetic, not defensive. It is a fact about the world, like saying "I live in London." If they treat it as a problem, that tells me something about whether this consultancy is a fit for me.

---

## §4 The four projects — honest framing

If they ask "walk me through your strongest project" or "what have you built":

**Rule for this section (Iron Rule #1 from CLAUDE.md):** every sentence in here has to be defensible *today*, not at the end of the calibration phase. If they probe one level deeper than what I say, I need to be able to answer cold. If I can't, the sentence is too strong.

> ⚠️ **Post Jun 13 reconciliation, the 4 projects are: Credit_Scorer (Phase 3 active) + AlloyNext (Phase 4) + MedGemma (Phase 4 parallel) + AlloyCode (Phase 5 deferred).** Lead order below reflects what's most-built and most-defensible *today* — AlloyNext leads on infrastructure depth; Credit_Scorer leads on AI/ML breadth once the Phase 3 audit is complete; MedGemma is the verifiable fine-tune; AlloyCode is mentioned only if specifically asked.

### Lead with AlloyNext (most-built, infrastructure-defensible)

> AlloyNext is a job-hunt SaaS I built and use myself as the sole user. The honest scope is: 21 FastAPI routers, 39 Postgres migrations, a Next.js frontend, a Chrome extension for 35+ job boards, deployed as two Docker images on GCP Cloud Run behind a custom domain. The AI layer is a multi-block Gemini evaluation pipeline with a deterministic regex gate before any expensive call. I can defend the infrastructure end-to-end today; the AI pipeline I'm doing a deep-dive on this month so I can interview cold on it.

### If they want more — Credit_Scorer (the active calibration project)

> Credit_Scorer is a regulatory-aware credit-scoring system — a 7-node LangGraph pipeline with XGBoost + SHAP for the score itself, a Neo4j knowledge graph for the regulatory retrieval layer, FastAPI on the backend, Next.js for the verdict UI, an MCP server, and Cloud Run deployment. The interesting part is the compliance-critique loop: the model's output isn't allowed to ship until a separate agent has cross-checked the rationale against the regulatory retrieval. I'm two weeks into a defensibility audit — happy to whiteboard any module that comes up.

### If they want more — MedGemma fine-tune

> QLoRA fine-tune of MedGemma 4B on a curated clinical dataset across 20 specialties. About 0.69% trainable parameters; 97% cost reduction versus GPT-4 for the same task; format-compliance hit 95% on a held-out set. Shipped behind a FastAPI inference API with Pydantic SOAP validation for HIPAA-compatible on-prem deployment. Adapter is on HuggingFace Hub at `sahabajalam/Med_scribe_V2`.

### Only if they specifically ask — AlloyCode (deferred)

> AlloyCode is a static EU AI Act + GDPR compliance scanner. Currently deferred — the codebase is sparse and I prioritised the more-mature Credit_Scorer for this calibration window. I'll revive or substitute it depending on which direction the role conversations go after this round.

**Calibration honesty line — use if they probe a project I can't yet defend cold:**

> Honest answer: I built this — but I'm currently in a defensibility sprint, which is exactly the work of being able to whiteboard this from memory without notes. I'm a few weeks out from being able to do that for every layer. If you'd like to test me on the parts I can defend today, the [infrastructure / data layer / pipeline orchestration] is where I'd start.

This sentence is the doc's load-bearing protection against an interview-pattern trap. **Use it without hesitation.** A career coach will respect calibration honesty far more than bluffed depth.

---

## §5 The three archetype variants — neutral presentation

If they ask "what kind of role are you targeting?":

> I have material for three angles and I genuinely don't know which has the highest hit rate for someone in my position. Quick read:
>
> **Agentic Systems Engineer.** Early-career engineer who builds LLM agent loops end-to-end — LangGraph state machines, tool-using planners, evaluation harnesses. Lead with AlloyNext and the MLOps orchestrator.
>
> **Backend / Software Engineer.** Backend-leaning generalist across Python / FastAPI / Postgres and a TS / Next.js frontend when I have to. Lead with AlloyNext's infrastructure footprint.
>
> **Forward Deployed Engineer.** The build-use-iterate loop is how I prefer to work. Honest scope: I haven't done this for a paying customer; the same loop ran against me as the sole user of AlloyNext for ~40 commits in 60 days.
>
> Which of those three should we build a plan around? Or — should we run all three in parallel and let the market decide?

**This question is the most valuable 30 seconds of the call.** Their answer tells me whether this consultancy actually understands the UK AI market or just runs a generic process.

---

## §6 What I'm looking for — if they ask

| Field | Answer |
|---|---|
| **Role** | Any AI engineering, ML engineering, or data engineering role. Backend if the team is solid. Will consider data scientist if the pipeline work is real. |
| **Salary** | Floor £33,400 (visa floor). Target £40,000+. Negotiable on the upside, not below floor. |
| **Geography** | UK. London-targetable. Open to Cambridge / Bristol / Manchester / Edinburgh if the role is right. Remote-UK is fine. |
| **Timeline** | Signed offer ideally by 2026-09-05 (12-week plan target). Visa buffer goes to 2027-08, so the real cliff is later — but I'm planning to the 12-week target, not the cliff. |
| **Sector** | Open — AI labs, fintech, SaaS, consultancy FDE practices, pharma data, enterprise data teams. Not picky. The visa filter cuts the list more than my preferences would. |

---

## §7 Five questions to ask THEM

Save these for the back third of the call. Their answers reveal whether they're worth paying.

1. **Sponsor pipeline.** "Which companies in your client / candidate network actively sponsor early-career AI or backend roles right now — not in theory, in the last 90 days?"
2. **Realistic timeline.** "For someone in my profile — MSc Distinction, career return, visa clock, four portfolio projects mid-calibration — what's the realistic time-to-first-offer based on candidates you've placed?"
3. **Variant pick.** "Which of the three angles I just described do you think has the highest hit rate in the UK May 2026 market?" *(Pin them on this. Vague answers = vague service.)*
4. **What's blocking me.** "What do you see in my profile that I can't see from the inside — what's the thing that's quietly killing applications I don't realise is killing them?"
5. **Engagement model.** "Walk me through how the engagement works — what's the cost, what's the timeline, what's the exit criterion for ending it?" *(Ask this last. The earlier questions test whether the answer is worth hearing.)*

---

## §8 Don'ts

- **Don't apologise for the break.** It's a fact, not a deficit.
- **Don't oversell project defensibility.** "I'm calibrating that right now" is a clean answer that protects future interviews. A bluffed answer here gets repeated to their hiring-manager contacts.
- **Don't commit to one archetype before they advise.** The whole point of the call is to get their read.
- **Don't accept advice that ignores the visa constraint.** If they hand me a Tier-1 list with non-sponsoring companies in it, that's a signal about their fit, not about my plan.
- **Don't pretend to know things I don't.** "I haven't looked at that yet — what would I find?" is a better answer than a guess.
- **Don't agree to pay before the second conversation.** First 15 minutes are diagnostic; commitment comes later.
- **Don't disclose mood / mental-health context.** Not relevant to this call. The schedule accommodates it (per `08_FOUR_MONTH_BLENDED_PLAN.md` §5); the consultancy doesn't need to.

---

## §9 Logistics

- [ ] Open this doc on a second screen (or print §1 + §3 + §5 onto one A4 page)
- [ ] Have water within reach — 15 minutes of focused speech goes dry
- [ ] Close Slack / email / browser tabs — one window for the call, one for this doc
- [ ] Phone on silent, but visible (in case they call from a different number than expected)
- [ ] Have CV PDF open in case they reference a specific bullet
- [ ] Pen + notebook for the answers to §7
- [ ] If video: plain background, daylight if possible, camera at eye level

**Post-call (5 min while it's fresh):**
- Note their answers to the 5 questions in §7 (verbatim if possible)
- Rate the call: did they engage with the visa constraint? did they pick an archetype? did they have specific sponsor names? — if all three are no, they're a generic process, not a fit
- Log in `_log.md` and `_applications.md` as appropriate

---

## Cross-references

- Verbatim archetype positioning → [`HUNT_LIST_FRAMINGS.md`](HUNT_LIST_FRAMINGS.md)
- Resume variants + cover templates → [`03_APPLICATION_STRATEGY.md`](03_APPLICATION_STRATEGY.md)
- Visa / sponsorship / salary math → [`05_VISA_AND_SPONSORSHIP.md`](05_VISA_AND_SPONSORSHIP.md)
- Project calibration plans (Phases 2–4) → [`project_calibration/`](project_calibration/)
- Iron Rules + current phase → [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md)
