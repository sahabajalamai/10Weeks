# MedGemma — Calibration Playbook (v1.2 — Wk 6–7 · Aug 18–31)

> **How to read this doc.** Per the v1.1 blended plan ([`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §7 + §8), MedGemma calibration finishes fast in two weeks:
>
> - **Wk 6** (Aug 18–24) — held-out 30-note eval committed (ROUGE-L + BERTScore + format compliance); studied against SAA Domain 4 cost work
> - **Wk 7** (Aug 25–31) — cost ledger + HF model card refresh → **calibration DONE**
>
> **Cheapest single fix (per [`../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md`](../plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md) §7.4):** fill the HF model card — currently the default PEFT auto-generated stub. Every field is "[More Information Needed]." For a project whose pitch is "a verifiable fine-tuning artifact," a blank public card actively undermines it. This is the single cheapest credibility upgrade in the whole portfolio (~30 min).
>
> The §9 "Order of operations" table below preserves the v0.5 Weeks 3–5 layout for reference; the same adds now execute in Wk 6–7.

---

## Preserved v0.5 playbook (parallel track, Phase 2: Jun 28 – Jul 18)

**Path:** `D:\60 Days\Projects\Portfolio_Series\project_5_Finetune_MeedGeema\`
**Current state:** LoRA adapter shipped to HF Hub (`sahabajalam/Med_scribe_V2`), FastAPI `/convert` runnable locally, no public demo
**Calibration goal:** ship public demo + held-out eval numbers + cost ledger in ~16 hr running parallel to AlloyNext Weeks 3–5 of Phase 2

This project runs as a **parallel polish track** alongside Phase 2 (AlloyNext). It is the lightest calibration of the four — the model is shipped; most of the work is making the existing artifact recruiter-visible and held-out-eval-defensible.

---

## 1. Current state — verified

QLoRA fine-tune of MedGemma 1.5 4B-IT on a custom 20-specialty clinical notes dataset. Adapter pushed to HF Hub; reproducible inference path via PEFT. FastAPI `/convert` endpoint (`src/serving/api.py`) wraps inference behind a lazy model cache. Tests, evaluation harness (`src/evaluation/evaluate.py`), and Kaggle training notebook all present.

**Stack:** Python 3.11+, UV package manager, Hugging Face Transformers + PEFT + TRL (SFTTrainer), bitsandbytes (NF4 4-bit), FastAPI, Pydantic SOAP schema validation, ROUGE-L + BERTScore eval, structured logging + cost tracker utilities, Vite + Tailwind frontend scaffold (untouched).

**Training configuration:**
- Base: `google/medgemma-1.5-4b-it`
- Quantization: NF4 4-bit (QLoRA) + double quant
- LoRA: r=16, α=32, target modules `q_proj, v_proj, o_proj, gate_proj, up_proj, down_proj`
- Trainable params: ~30M (**0.69% of 4.3B**)
- 500 steps, batch 2 (grad accum 8 → effective 16), LR 2e-4, max seq 512
- Training time: ~10 hr on Kaggle T4 (free)
- Training loss: 2.00 → 0.87 → 0.27 → 0.022 (steps 25 / 100 / 200 / 500)

**Dataset:** 20 medical specialties (cardiology, dermatology, ER, endocrinology, family practice, GI, gen surgery, geriatrics, infectious disease, internal med, nephrology, neurology, OB/GYN, oncology, ortho, peds, rehab, psychiatry, pulmonology, rheumatology). ~80/10/10 train/val/test split.

**Held-out metrics (claimed in README):**
| Metric | MedGemma-LoRA | GPT-3.5 | GPT-4 |
|---|---|---|---|
| ROUGE-L | 0.76 | 0.71 | 0.82 |
| BERTScore F1 | 0.87 | 0.84 | 0.91 |
| 4-section format compliance | 95% | 92% | 98% |
| Cost / 1K tokens | $0.001 (cloud) / ~$0.0001 (self-host) | $0.002 | $0.03 |

**Cost claim:** 97% reduction vs GPT-4; **$54,600/yr savings** for a 50-doctor clinic (500 tokens/note × 30 notes/day × 250 days × 50 doctors).

**Deployment state:** local-runnable only. `gcp.ps1` + `pipeline.ps1` scaffolding exist; no public Cloud Run deploy. Frontend is a Vite scaffold; not wired to the API.

**Recent activity:** project is stable / shipped — primary risk is **wake-up cost** (similar to AlloyCode at the start of Phase 3). First ~1 hr of calibration is re-orienting.

**HUNT_LIST coverage:** archetype #2 (AI / ML Research) already cites this project explicitly — `src/training/config.py`, README §"Held-out clinical SOAP metrics", `sahabajalam/Med_scribe_V2`. No claim corrections needed.

---

## 2. JD coverage today

This project carries: Python (82.5%), Fine-Tuning (8.5% — and the **only** project with a published HF artifact), PyTorch (22%, via HF Transformers / PEFT / bitsandbytes), HuggingFace Hub (rising), FastAPI (10.7%), QLoRA / PEFT (the marquee 2026 fine-tuning skill), evaluation literacy (ROUGE-L + BERTScore + format compliance), clinical NLP / responsible AI / HIPAA framing.

**Holes:** no public demo URL (highest-leverage fix — same as the other three). Held-out metrics are README-claimed but no reproducible eval-run artifact committed. No cost ledger per `/convert` call. Frontend scaffold is empty. No model card on HF Hub beyond the auto-generated one.

---

## 3. Gaps this project will fill (across the portfolio)

Adding MedGemma as Project 4 reshapes the gap-fill responsibilities of the other three:

1. **Fine-Tuning + HF Hub artifact (8.5%)** — moves here from AlloyNext 4.2. MedGemma is the only project with a published adapter; AlloyNext doesn't need a second one.
2. **PyTorch (22% of JDs)** — formerly AlloyMLFlow's job (via TabNet). MedGemma carries this naturally via Transformers/PEFT. AlloyMLFlow's PyTorch add stays as a **nice-to-have** but is no longer the sole evidence.
3. **AI / ML Research archetype** — none of the other three projects support this lane. MedGemma unlocks pharma + research-adjacent sponsors (GSK, AstraZeneca, Isomorphic Labs, RELX).
4. **Evaluation literacy beyond LLM-as-judge** — ROUGE-L + BERTScore + format-compliance check is a different eval shape than RAGAS / DeepEval. Broadens the eval-framework story.
5. **Cost optimisation via fine-tuning** — adjacent to AlloyMLFlow's 3-layer routing story but a different mechanism (smaller specialised model vs cheaper-tier routing). Both stories sharper when contrasted.

---

## 4. Recommended additions (priority order)

### 4.1 Deploy to public Cloud Run URL with `/convert` + a 5-note demo gallery
- **Goal:** one URL a recruiter can hit; sees a messy clinical note → SOAP transformation in <5 seconds.
- **What:**
  - Containerise the inference path (base model is 4.3B + LoRA adapter — needs GPU OR CPU-tolerant inference; **decision required**: GPU Cloud Run is expensive idle, CPU inference at <2s is feasible per README but may need verification). Pick **CPU inference with bitsandbytes 4-bit + small batch** as the demo path; document the GPU path in README but don't deploy it.
  - `gcloud run deploy medscribe --image=... --region=europe-west2 --memory=8Gi --cpu=4 --max-instances=2 --concurrency=1`
  - Add 5 pre-loaded demo notes on the landing page covering different specialties — recruiter picks one, sees the SOAP output streamed.
  - Rate-limit by IP (1/min) so the demo doesn't burn budget.
  - README front-loads the demo URL + 30-second Loom.
- **Differentiator phrasing (README line):** "Live demo converts messy clinical notes to SOAP in <5 s. 5-note gallery across cardiology, ER, peds, OB/GYN, psychiatry."
- **Effort:** 4–5 hr (mostly Cloud Build config + CPU-inference verification + demo page)
- **Defensibility check:** can you defend CPU 4-bit vs GPU FP16 inference cost / latency? Can you whiteboard the LoRA-adapter-on-quantized-base load path?

### 4.2 Reproducible held-out eval run with the 30-note test set
- **Goal:** turn the README-claimed metrics into a reproducible artifact a recruiter can run.
- **What:**
  - Pick 30 held-out notes (or carve from the existing 10% test split): 6 per archetype-cluster across the 20 specialties.
  - Script `scripts/eval_heldout.py` that loads the adapter, runs inference on the 30 notes, scores with ROUGE-L (from `rouge_score`), BERTScore (HF), and the 4-section format check (`src/evaluation/evaluate.py` already has a check at lines 167–171 per HUNT_LIST).
  - Write results to `outputs/eval/heldout_v1_<date>.json` (committed) — exact numbers, plus per-specialty breakdown.
  - README "Held-out eval — v1 (2026-MM-DD)" section replaces the current generic table with the **committed run's actual numbers**.
- **Differentiator phrasing:** "Held-out 30-note eval committed at `outputs/eval/heldout_v1_2026-MM-DD.json`. ROUGE-L 0.7X / BERTScore F1 0.8X / format compliance 9X%. Reproducible via `uv run python scripts/eval_heldout.py`."
- **Effort:** 3–4 hr
- **Defensibility check:** can you defend the 30-note choice over 100? Can you explain ROUGE-L's failure modes on clinical text (e.g., synonym mismatch)?

### 4.3 Cost ledger per `/convert` call + monthly burn projection
- **Goal:** answer the cost-optimisation interview question with real numbers.
- **What:**
  - Extend `src/utils/cost_tracker.py` (already exists) to record per-request: model name, input tokens, output tokens, wall-clock seconds, calculated GPU-second cost (Cloud Run CPU $-per-vCPU-sec × CPUs used).
  - Surface in the `/convert` response under a `cost` field.
  - Aggregate: "Last 100 calls average: $0.0008 per note. At 30 notes/doctor/day × 50 doctors × 250 days: $300/year vs GPT-4 baseline $5,625/year."
  - Replace the README's hypothetical cost table with the **measured** numbers.
- **Differentiator phrasing:** "Per-request cost ledger in the API response. Measured: $0.0008/note CPU 4-bit inference; replaces the hypothetical claim."
- **Effort:** 1–2 hr
- **Defensibility check:** can you defend CPU-seconds-as-cost vs GPU-seconds-as-cost? Can you derive the $300/yr number on a whiteboard from first principles?

### 4.4 README front-load + Loom + HF Hub model card refresh
- **Goal:** one polished surface a recruiter sees in <30 seconds.
- **What:**
  - README hero block: live demo URL + 30-sec Loom + the measured eval table + the "97% cost reduction" comparison (now backed by 4.3 measured numbers, not claims).
  - HF Hub model card: replace auto-generated card with one that links the live demo, cites the held-out eval JSON, lists the 6 LoRA target modules + r/α, and includes the dataset specialty list.
  - Add `MODEL_CARD.md` to the repo (mirror of HF Hub card) so it's grep-visible.
- **Effort:** 2 hr
- **Defensibility check:** none (presentation polish)

### 4.5 (Optional, time-permitting) Privacy-preserving eval — PHI redaction round-trip
- **Goal:** demonstrate HIPAA-claim defensibility with an actual measurement.
- **What:**
  - 10 synthetic notes containing fake PHI (names, DOBs, MRNs).
  - Run through `/convert` → check whether any PHI surfaces in the SOAP output that wasn't in the input (it shouldn't, the model is generative not retrieval).
  - More usefully: run the input through Presidio (PII analyzer/anonymizer) → confirm PHI redaction works before inference if a deployment wanted that layer.
  - Write up as a 1-paragraph README section: "HIPAA framing — what self-hosting buys you, what it doesn't."
- **Effort:** 2–3 hr
- **Defensibility check:** can you defend the HIPAA-compliance claim honestly? (Hint: self-hosting is necessary not sufficient; BAA, encryption-at-rest, audit logs are also needed.)

---

## 5. Differentiator artifact

**A single README section titled "97% cost reduction at 95% format compliance — measured, not claimed"** with three rows:
- HF Hub adapter link + parameter math (~30M trainable on 4.3B base)
- Live demo URL + 30-sec Loom
- The held-out eval JSON path (`outputs/eval/heldout_v1_<date>.json`) with the table backed by it

Plus the per-request cost from 4.3 surfaced in the live demo response, so a recruiter clicking "Try it" sees the measured cost on the result page.

This single artifact answers three interview questions: "Have you actually fine-tuned a model end-to-end?", "Can you defend your eval setup?", and "Show me the cost math."

---

## 6. What NOT to add

- ❌ **A second fine-tune.** AlloyNext's 4.2 LoRA add is now redundant — MedGemma fills the HF Hub gap. Drop it from AlloyNext.
- ❌ **A new base model.** No Mistral / Llama / Phi-3 swap. One adapter, one HF page.
- ❌ **A fancier eval suite.** ROUGE-L + BERTScore + format compliance is plenty for a 4B fine-tune. Don't add DeepEval / RAGAS here — those live at AlloyCode / AlloyNext.
- ❌ **The Vite frontend.** The scaffold can stay untouched; the public demo lives on the Cloud Run landing page rendered by FastAPI's `StaticFiles`, mirroring AlloyMLFlow's collapsed-services pattern.
- ❌ **More specialties.** 20 is enough; expanding the dataset is a multi-week labelling task with diminishing recruiter signal.
- ❌ **A GPU-always-on deployment.** CPU 4-bit at <5s is fine for a demo; GPU idle cost wrecks the cost-savings story.
- ❌ **Real clinical data.** Synthetic notes only. Real PHI in a demo is a legal / ethical problem.
- ❌ **A "production HIPAA deployment" claim.** It's a portfolio project. Frame is "HIPAA-compatible architecture" not "HIPAA-certified deployment."
- ❌ **RLHF / DPO / preference tuning.** Out of scope; SFT is the right shape for SOAP structuring.

---

## 7. Defensibility checklist

- [ ] **Whiteboard the QLoRA setup** in 5 min: NF4 4-bit quant of the base, LoRA adapters on 6 target modules, what gets gradient updates vs what stays frozen.
- [ ] **Derive the trainable-parameter count** from r=16, base hidden_dim, and 6 target modules — defend the 0.69% number.
- [ ] **Defend NF4 over FP4 / INT8** quantization — when does each fail.
- [ ] **Defend SFTTrainer** over a manual training loop — what does TRL give you.
- [ ] **Explain ROUGE-L** in 60 seconds — longest common subsequence, when synonym mismatch makes it lie.
- [ ] **Explain BERTScore** in 60 seconds — token-level cosine similarity over BERT embeddings, when domain shift breaks it.
- [ ] **Defend the 80/10/10 split** and the held-out test design — what bias is baked in (specialty distribution, note length).
- [ ] **Derive the cost claim** — model size × inference cost × calls/year, where each number comes from, what wobbles under load.
- [ ] **Defend the HIPAA framing** honestly — self-hosting is necessary, not sufficient (BAA + audit logs + encryption-at-rest are also required).

**Top 10 likely interview questions:**
1. Walk me through the QLoRA pipeline end-to-end.
2. Why MedGemma over Llama-3-8B or Mistral-7B?
3. NF4 quantization — what's the trade-off vs FP16?
4. Derive the LoRA trainable parameter count.
5. ROUGE-L of 0.76 — is that good? Compared to what?
6. BERTScore F1 vs ROUGE-L — when does each fail?
7. The 95% format compliance — what's the failure mode in the 5%?
8. Self-hosted inference cost claim — show me the math.
9. HIPAA compliance — what's actually required for on-prem deployment of a fine-tuned model?
10. If we wanted to fine-tune on a new specialty only (say cardiology), what changes?

---

## 8. Time budget

| Track | Weekly hours dedicated | Total project hours | Calendar fit |
|---|---|---|---|
| Low (15) | ~3 | ~10 hr | parallel to Phase 2 Weeks 3–5; ship 4.1 demo + 4.4 README only |
| Mid (20) | ~4 | ~14 hr | parallel to Phase 2 Weeks 3–5; 4.1–4.4 in priority order |
| High (27–30) | ~5 | ~16–18 hr | parallel to Phase 2 Weeks 3–5; add 4.5 privacy eval |

These hours come from **redirecting AlloyNext 4.2 LoRA budget** (was 8–10 hr) plus a few hours of Phase 2 buffer. Calendar (Sep 5) unchanged.

---

## 9. Order of operations (parallel to Phase 2, Weeks 3–5: Jun 28 – Jul 18)

### Week 3 (Jun 28 – Jul 4) — Demo deploy
| MedGemma slot | Block |
|---|---|
| ~2 hr midweek | Re-read README + verify CPU inference path locally — wake-up |
| ~3 hr weekend | Cloud Run deploy + 5-note demo gallery + Loom (Add 4.1) |

(AlloyNext Week 3 — LangGraph rename runs as planned.)

### Week 4 (Jul 5 – Jul 11) — Held-out eval + cost ledger
| MedGemma slot | Block |
|---|---|
| ~2 hr midweek | Held-out eval script + committed JSON run (Add 4.2) |
| ~2 hr weekend | Cost ledger surfaced in API response (Add 4.3) |

(AlloyNext Week 4 originally had LoRA training run — **dropped**. Point AlloyNext 4.2 to MedGemma. Use the freed hours on the MedGemma slots here.)

### Week 5 (Jul 12 – Jul 18) — Polish + close
| MedGemma slot | Block |
|---|---|
| ~2 hr midweek | README front-load + HF Hub model card refresh (Add 4.4) |
| ~2 hr (optional) weekend | Privacy-preserving eval (Add 4.5) |

After Week 5, MedGemma is "done" for the calibration phase. The remaining Phase 2 weeks (6–12) belong fully to AlloyNext + Interview Mode.

---

## 10. Apply-to-jobs hook

| Resume variant | Companies (Tier 1) | Pitch one-liner using this project |
|---|---|---|
| A Agentic | Anthropic, OpenAI, Cohere | "QLoRA fine-tune of MedGemma 1.5 4B-IT on 20-specialty clinical notes. Held-out ROUGE-L 0.76 / BERTScore F1 0.87 / 95% format compliance. Adapter at `huggingface.co/sahabajalam/Med_scribe_V2`. Live demo on Cloud Run." |
| B Backend | Notion AI features, Supabase, Sentry AI | "FastAPI inference wrapper around a quantised LoRA-fine-tuned model. CPU 4-bit inference, lazy model cache, per-request cost ledger. <5 s wall clock per `/convert`." |
| **AI/ML Research (new lane)** | **GSK, AstraZeneca, Isomorphic Labs, RELX, pharma data teams** | "Fine-tuned domain LLM for clinical SOAP at 97% cost reduction vs GPT-4. Held-out eval committed; reproducible via single command. HF Hub adapter + model card." |

**Specific JD keywords this project provides:** QLoRA, LoRA, PEFT, fine-tuning, NF4 quantization, bitsandbytes, MedGemma, Gemma, SFTTrainer, TRL, ROUGE-L, BERTScore, HuggingFace Hub, model card, FastAPI, clinical NLP, SOAP, format compliance, cost optimisation, on-prem inference, HIPAA-compatible architecture, Pydantic schema validation.

---

## Cross-references

- Index, JD frequency table, sequencing → [`README.md`](README.md)
- Phase 2 schedule + Interview Mode → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §9
- AlloyNext 4.2 LoRA add (now dropped — see this doc §6) → [`02_AlloyNext.md`](02_AlloyNext.md)
- AI/ML Research archetype proof points → [`../HUNT_LIST_FRAMINGS.md`](../HUNT_LIST_FRAMINGS.md) §2
- Mood ladder if Week 4 / 5 trends Yellow-down (this parallel track is the first thing to drop) → [`../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../plan/08_FOUR_MONTH_BLENDED_PLAN.md) §5
