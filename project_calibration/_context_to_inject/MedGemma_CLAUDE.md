# CLAUDE.md — MedGemma (Doctor's Scribe / clinical SOAP fine-tune)

Working context for Claude Code inside `D:\60 Days\Projects\Portfolio_Series\project_5_Finetune_MeedGeema\`. Auto-loads on session start.

> ⚠️ **v1.1 override.** Body below was authored during the v0.5 12-week plan. The active plan is now v1.1 (17-week, Jul 5 – Oct 31 2026) per `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md`. MedGemma calibration events are now **Wk 6 held-out eval + Wk 7 cost ledger + HF card refresh → DONE** (Aug 9–22) rather than "Phase 2 parallel polish Weeks 3–5 (Jun 28 – Jul 18)." Calibration scope + defensibility checklist remain valid; ignore phase-number claims and cross-reference the v1.1 week-map in `D:\60 Days\10Weeks\project_calibration\README.md` §Sequencing.
>
> **Cheapest single fix:** fill the HF model card (`models/doctor-scribe-lora/README.md`) — currently the default PEFT stub. ~30 min. Highest embarrassment-to-effort ratio in the whole portfolio (per `D:\60 Days\10Weeks\plan\07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` §7.4).

This project is one of **four** in Sahabaj Alam's 17-week UK job hunt. It's the lightest of the four for calibration purposes — the QLoRA adapter is already shipped to HF Hub at `sahabajalam/Med_scribe_V2`; calibration is polish + reproducible eval + a live public demo. Calibration plan lives at `d:\60 Days\10Weeks\project_calibration\04_MedGemma.md` (single source of truth).

---

## 1. Who Sahabaj is, briefly

- Age 30, MSc Data Science (Distinction), 5-year career break, returning to ML/AI engineering.
- Part-time job 4 days/week + cooking + depression load → real focused hours ~27–30/week (High track).
- Visa: Graduate Route (PSW) expires ~Nov 2027. Needs Skilled Worker sponsorship by then. Salary floor £33,400; target ≥£40,000.
- **One goal:** signed UK Skilled-Worker-sponsored offer in any AI or data role by 2026-08-11.

Crisis contacts (if anything in the conversation suggests danger): **NHS 111** (option 2 mental health) · **Samaritans 116 123** · text **SHOUT to 85258**.

---

## 2. What this project is

QLoRA fine-tune of **MedGemma 1.5 4B-IT** on a 20-specialty clinical SOAP-notes dataset. NF4 4-bit quant + LoRA (r=16, α=32) on 6 target modules. ~30M trainable params (0.69%). Adapter at `sahabajalam/Med_scribe_V2` on HuggingFace Hub. FastAPI `/convert` endpoint wraps inference with a lazy model cache. 80/10/10 train/val/test split. README-claimed eval: ROUGE-L 0.76 / BERTScore F1 0.87 / 95% 4-section format compliance.

**Stack:** Python 3.11+, UV, HF Transformers + PEFT + TRL (SFTTrainer), bitsandbytes (NF4), FastAPI, Pydantic SOAP schema, ROUGE-L + BERTScore eval, cost-tracker utilities. Vite + Tailwind frontend scaffold (untouched).

**Status:** model shipped, adapter on HF Hub, locally runnable, **no public demo URL yet**.

---

## 3. Where this fits in the 12-week plan

This is **Project 4 of 4**. It runs as a **parallel polish track** alongside Phase 4 (AlloyNext), targeting Weeks 6–8 (Jun 23 – Jul 13). It's the lightest calibration of the four because the adapter is already shipped.

**Phase ordering:**
1. AlloyMLFlow (Weeks 2–3, May 26 – Jun 8)
2. AlloyCode (Weeks 4–5, Jun 9 – Jun 22)
3. AlloyNext (Weeks 6–12, Jun 23 – Aug 11) — biggest scope, runs to plan-end
4. **MedGemma (parallel polish, Weeks 6–8, Jun 23 – Jul 13)** — runs alongside AlloyNext

Hours come from redirecting AlloyNext's previously-planned second LoRA add (8–10 hr, now dropped as redundant) plus a few hours of Phase 4 buffer. Calendar (Aug 11) unchanged.

---

## 4. Calibration plan (priority order)

Full detail at `d:\60 Days\10Weeks\project_calibration\04_MedGemma.md`. Quick reference:

1. **Deploy to public Cloud Run URL + 5-note demo gallery** (4–5 hr) — CPU 4-bit inference; rate-limited; landing page with pre-loaded notes across 5 specialties.
2. **Reproducible held-out 30-note eval** (3–4 hr) — `scripts/eval_heldout.py` writes committed JSON; replaces README's hypothetical table with measured numbers.
3. **Cost ledger per `/convert` call** (1–2 hr) — extend existing `src/utils/cost_tracker.py`; surface in API response; replace hypothetical $0.001 claim with measured $/note.
4. **README front-load + HF model card refresh** (2 hr) — demo URL + Loom + measured eval + model card with target-module breakdown.
5. **(Optional) Privacy-preserving eval** (2–3 hr) — Presidio PII redaction round-trip on 10 synthetic notes; 1-paragraph HIPAA framing.

**Differentiator artifact:** README section "97% cost reduction at 95% format compliance — measured, not claimed" with HF Hub adapter link + measured eval JSON path + live demo URL + per-request cost surfaced on the result page.

---

## 5. What NOT to add (per `04_MedGemma.md` §6)

- ❌ A second fine-tune (AlloyNext's was dropped; don't reintroduce).
- ❌ A new base model swap (no Mistral / Llama / Phi-3).
- ❌ A fancier eval suite — ROUGE-L + BERTScore + format compliance is enough; DeepEval / RAGAS live on the other projects.
- ❌ The Vite frontend (untouched is fine; FastAPI `StaticFiles` serves the demo page).
- ❌ More specialties (20 is enough).
- ❌ GPU-always-on deployment (wrecks the cost-savings story; CPU 4-bit is the demo).
- ❌ Real clinical data (synthetic only).
- ❌ A "production HIPAA deployment" claim (it's a portfolio project; "HIPAA-compatible architecture" is the honest framing).
- ❌ RLHF / DPO (SFT is the right shape).

---

## 6. How Claude should help (Iron Rule #1)

**Do NOT write portfolio-project code.** Every line of code on the CV must pass the 90-minute whiteboard-from-memory test. AI-written code passes the build test and fails the interview. Defensibility is the whole point.

**Default behaviour:**
- Explain concepts, suggest approaches, review what Sahabaj wrote.
- Read the existing code freely; quote file/line refs.
- Run the defensibility checklist (`04_MedGemma.md` §7) on any code that lands on the CV.

**You MAY:**
- Read this project's files (they are external to `10Weeks/` but read access is fine).
- Update / refine `d:\60 Days\10Weeks\project_calibration\04_MedGemma.md` if the calibration scope changes.
- Cross-reference the other three project plans when integration matters.

**You must NOT:**
- Write training code, inference-pipeline code, or eval-harness code that goes onto the CV.
- Touch `d:\60 Days\10Weeks\_log.md` or `d:\60 Days\10Weeks\_applications.md` — Sahabaj writes those by hand.
- Suggest AWS / Kubernetes / TensorFlow migrations.

---

## 7. Defensibility checklist (the bar)

Every item below must pass cold (no notes, no AI) before this project is interview-ready. Full list in `04_MedGemma.md` §7.

- Whiteboard the QLoRA setup in 5 min (NF4 4-bit, r=16, α=32, 6 target modules).
- Derive the trainable-parameter count (~30M / 0.69%) from r + base hidden_dim + target-module count.
- Defend NF4 over FP4 / INT8.
- Defend SFTTrainer over a manual training loop.
- Explain ROUGE-L and BERTScore in 60 seconds each; name their failure modes on clinical text.
- Derive the cost claim from first principles (model size × inference cost × calls/year).
- Defend the HIPAA framing honestly — self-hosting necessary, not sufficient.

---

## 8. Apply-to-jobs hook

This project's standout lane is **AI/ML Research** (HUNT_LIST archetype #2). None of the other three projects support it. Use to apply to:

- **GSK, AstraZeneca** (pharma ML / clinical data)
- **Isomorphic Labs** (DeepMind drug-discovery sister; verify sponsorship)
- **RELX** (Elsevier health-data)
- **Cohere health team** (verify; caution: Cohere had 15% layoffs Oct 2025)
- Resume Variant A (Agentic) also lands on **Anthropic / OpenAI / Cohere** for any agentic + applied-fine-tune intersection.

Pitch one-liner: *"QLoRA fine-tune of MedGemma 1.5 4B-IT on 20-specialty clinical notes. Held-out ROUGE-L 0.76 / BERTScore F1 0.87 / 95% 4-section compliance. Adapter at `huggingface.co/sahabajalam/Med_scribe_V2`. Live demo on Cloud Run with per-request cost ledger."*

---

## Cross-references (absolute paths back to `10Weeks/`)

- Full calibration plan → `d:\60 Days\10Weeks\project_calibration\04_MedGemma.md`
- Phase 4 schedule + Interview Mode → `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md` §10
- Iron Rules + mood ladder + crisis contacts → `d:\60 Days\10Weeks\CLAUDE.md` §6, `D:\60 Days\10Weeks\plan\08_FOUR_MONTH_BLENDED_PLAN.md` §3, §5
- Daily / weekly log templates → `d:\60 Days\10Weeks\02_DAILY_TEMPLATE.md`
- Application Tier 1/2/3 + cadence + resume variants → `d:\60 Days\10Weeks\03_APPLICATION_STRATEGY.md`
- Archetype #2 (AI/ML Research) proof points → `d:\60 Days\10Weeks\HUNT_LIST_FRAMINGS.md` §2
- Visa filter + salary floor → `d:\60 Days\10Weeks\05_VISA_AND_SPONSORSHIP.md`
- Calibration index + JD gap matrix → `d:\60 Days\10Weeks\project_calibration\README.md`

The `10Weeks/` workspace is read-only from this project. Read freely; do not write back.
