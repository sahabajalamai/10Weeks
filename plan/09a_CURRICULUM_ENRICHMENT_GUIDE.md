# Curriculum enrichment guide (how to continue later)

Instructions for enriching the remaining curriculum days in `plan/09_CURRICULUM.md` with the 8-field format the dashboard renders. Use this when you resume the work in a future Claude session (or do it yourself).

---

## 1. What's done vs pending

**Done (27 days, Month 1):** Days 1–6, 8–13, 15–20, 22–27. All carry the full 8-field format.

**Pending (28 days):**

- **Month 2 (Wk 5–8) — LLM engineering:** Days 29, 30, 31, 32, 33, 34, 36, 37, 38, 39, 40, 41
- **Month 3 (Wk 9–13) — RAG + GraphRAG flagship:** Days 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 60.5
- **Month 4 (Wk 14–17) — Interview sprint:** Days 61, 62, 63, 63.5

**Never enrich these (rest/review days — content is prescriptive, not conceptual):** Days 7, 14, 21, 28, 35, 42.

---

## 2. Format the parser expects

The dashboard's parser lives at `dashboard/lib/curriculum.ts`. It reads each `#### Day N — Title` block and extracts fields via regex `^-\s+\*\*Label:\*\*\s+(.+?)$`. Rules:

- Each field must be **one line**. Value can be long — semicolons for enumeration, no line breaks.
- Labels must be **exact**: `Why`, `Subtopics`, `From-scratch exercise`, `Defensibility check`, `Gotchas`, `Interview angle`, `Env (2026-07)` (optional), `Tutorial to create`.
- Tutorial value must be wrapped in backticks: `` `tutorials/ai_ml/curriculum/day_NN_slug.md` ``.

### Template

```markdown
#### Day N — Title
- **Why:** [1–2 sentence framing that ties to portfolio (Credit_Scorer / AlloyNext / MedGemma) OR to audit interview signal (§3.4 junior DS screens, §4.3 backend filter). Concrete, not generic.]
- **Subtopics:** [expanded concept surface with 2026-current details; semicolons between chunks; include mathematical notation where relevant]
- **From-scratch exercise:** [concrete steps numbered (1)/(2)/(3) with library versions, dataset names, dimensions; must be executable in 2–4 hr]
- **Defensibility check:** [numbered questions (1)/(2)/(3)/(4) that would appear on a whiteboard; include derivations where possible]
- **Gotchas:** [pitfalls with concrete failure modes; separated by semicolons]
- **Interview angle:** [1–3 typical junior-screen questions with one-line answers in parentheses]
- **Env (2026-07):** [library versions ONLY where they matter — e.g., PyTorch 2.7+, transformers 4.45+, tiktoken 0.8+; omit for pure-math days]
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_NN_slug.md`
```

---

## 3. Style rules

- **Tie every "Why" to your portfolio or the audit.** Not "important for ML" — "Credit_Scorer's XGBoost uses this; audit §3.4 flags this as top-3 junior screen topic."
- **Defensibility questions are the whiteboard closed-laptop set.** They must be answerable without a screen. Include derivations, not just "what is X."
- **Prefer 2026-current tech:** PyTorch 2.7 + `torch.compile`, RoPE over sinusoidal, GQA over MHA, RMSNorm over LayerNorm, AdamW over Adam, uv over pip, Python 3.12+, sklearn 1.7+, transformers 4.45+.
- **Interview-angle answers in parentheses** — the reader should be able to answer instantly, not go look it up.
- **Never write the tutorial itself.** You (Sahabaj) create tutorials in Claude Desktop. The curriculum only *mentions* the tutorial path.

---

## 4. Prompt to paste into next Claude Code session

> Enrich Days [LIST] in `plan/09_CURRICULUM.md` with the 8-field format documented in `plan/09a_CURRICULUM_ENRICHMENT_GUIDE.md`. Match the tone and depth of the completed Days 1–27. Verify your labels are exactly what the `dashboard/lib/curriculum.ts` parser expects. Do not create tutorial files. Do not touch Days 7, 14, 21, 28, 35, 42, or any Sunday-review / exit-gate day.

Fill `[LIST]` with a specific batch. Suggested batch sizes: 6–10 days per session so context stays clean.

**Batch suggestions:**

- **Batch A (Month 2 LLM basics):** 29, 30, 31, 32, 33, 34
- **Batch B (Month 2 fine-tuning):** 36, 37, 38, 39, 40, 41
- **Batch C (Month 3 RAG basics):** 43, 44, 45, 46, 47, 48
- **Batch D (Month 3 graph mechanics):** 49, 50, 51, 52, 53, 54, 55
- **Batch E (Month 3 agents + monitoring):** 56, 57, 58, 59, 60, 60.5
- **Batch F (Month 4 sprint):** 61, 62, 63, 63.5

---

## 5. Verification after each batch

1. `cd dashboard && npm run dev`, open `http://localhost:3000/?date=2026-XX-XX` for a day in the batch — confirm the today card renders all fields.
2. Grep for parser drift: `- \*\*[A-Z][a-z]+.*\*\*` at the start of curriculum lines should match a known label.
3. Spot-check one Defensibility check — read it out loud. If you can't answer, the enrichment is too abstract; ask Claude to make it more concrete.

---

## 6. When to stop enriching

You do not need to enrich all 28 pending days before starting the plan. The dashboard renders whatever is present and falls back gracefully. **Realistic order of value:**

1. **Batch A + B (Month 2)** before Wk 5 starts — highest interview leverage (LLM + PEFT).
2. **Batch C + D (Month 3 RAG/Graph)** before Wk 9 — the flagship project needs the whiteboard defence ready.
3. **Batches E, F** — nice to have; can enrich as you go.

If Sahabaj gets an offer at Wk 8, batches C–F never need to be enriched. Enrich just-in-time, not all-at-once.
