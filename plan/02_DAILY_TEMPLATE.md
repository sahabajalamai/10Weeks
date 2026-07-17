# 02 — Daily & Weekly Templates

This file replaces the empty `history/02_ACTIVE_TRACKER.md` template. The goal is **one daily entry every day you're awake**, even if the entry is a single line. The log is how the plan calibrates itself per `08_FOUR_MONTH_BLENDED_PLAN.md` §4–§5.

**Where to keep the log:** create a new file at `_log.md` in this folder (gitignored if you prefer — it's personal). Append new days at the **top**, newest first. Sunday review goes inline at the end of that week's entries.

---

## Daily entry template (copy-paste, takes 5 min to fill)

```markdown
---

### DAY [N] — [YYYY-MM-DD] ([Mon|Tue|...])

**Phase:** [1 Calibrate Credit_Scorer | 2 Calibrate AlloyNext + MedGemma + Interview | 3 AlloyCode (deferred)]
**Track:** [Low | Mid | High]   **Status:** 🟢|🟡|🔴

**Hours actually worked (focused):** ___ hr
**Mood / energy (1–10):** ___ / ___

**Focus today:**
- Block A (1.5–2 hr): _______________________
- Block B (1.5–2 hr): _______________________

**Built / shipped (links if applicable):**
- _______________________

**Applications sent:** ___   (cumulative this week: ___ / target ___)
**Interviews completed:** ___ (mock / screen / onsite / hiring-manager)

**Key learning (1–2 sentences in your own words):**
- _______________________

**Struggle (one thing that was hard):**
- _______________________

**Defensibility-check passed today?** [Yes / No / Didn't attempt]
- If yes: which concept? ____________
- If no: where did it break? ____________

**Tomorrow's plan (specific):**
- _______________________

**Mental-health note (only if non-default):** _______________________
```

---

## Field guide — what to actually write

### "Hours actually worked (focused)"
Real focused hours, not seat-time. If you sat at the desk for 4 hours but spent 2 of them anxious-scrolling, write 2. The point is for Week 1's sum to be honest enough to pick a track.

### "Mood / energy"
Two separate numbers. Mood is about feeling; energy is about capacity. Sometimes mood is 7 and energy is 3 (or vice versa). Both matter — energy decides what kind of work you can do today.

### "Applications sent"
Counts only when the application is **actually submitted** (button pressed, confirmation seen). "Drafted but not sent" is zero. The cumulative count is what matters per `03_APPLICATION_STRATEGY.md`.

### "Interviews completed"
Tag the type:
- **mock** — Pramp / Exponent / self-recorded
- **screen** — recruiter intro call (15–30 min)
- **tech** — technical interview round
- **HM** — hiring-manager round
- **onsite** — full loop (in-person or virtual loop)

### "Defensibility-check passed today?"
Once per day, pick one concept from the relevant `project_calibration/` doc §7 defensibility checklist. Try to whiteboard or write it from memory without AI. If it passes, write "Yes — [concept]." If it breaks, write where. The cumulative pass count is your interview-readiness signal.

### "Mental-health note"
Skip on default days (🟢 or Yellow-up). Use only when:
- Mood drops 2+ points from rolling average
- Sleep / appetite / fresh-meal cooking is slipping
- You're thinking about pausing
- You're thinking about more than pausing — **then call NHS 111 immediately, write the note after**

---

## Worked example (Day 3, Wed of Week 1, illustrative)

```markdown
---

### DAY 3 — 2026-05-21 (Wed)

**Phase:** 1 Defend
**Track:** Mid (default until Week 1 calibration)   **Status:** 🟡

**Hours actually worked (focused):** 2.5 hr
**Mood / energy (1–10):** 5 / 4

**Focus today:**
- Block A (1.5 hr): Read `src/api.py` route handlers 1-40; took notes on auth + RLS pattern
- Block B (1 hr): Applied to 2 roles — Junior Backend at GoCardless, AI Engineer at PolyAI

**Built / shipped:**
- Notes file at `_notes/alloynext_api_read.md` (not committed; personal)

**Applications sent:** 2 (cumulative this week: 6 / target 15)
**Interviews completed:** 0

**Key learning:**
- AlloyNext's RLS pattern is `created_by = auth.uid()` — every table. Soft-delete is via `deleted_at`, not row removal. Cleaner than I remembered.

**Struggle:**
- Got stuck for 40 min understanding why the `block_evaluator.py` Block-G smart-tier call is conditional on Block-F output. Need to re-read tomorrow.

**Defensibility-check passed today?** No
- Tried to whiteboard the conditional-tier routing logic. Got 70% of the way. Re-read needed.

**Tomorrow's plan:**
- Block A: re-read `block_evaluator.py` Block-F → Block-G path; whiteboard it cold
- Block B: apply to 3 roles (catch up to target)
```

---

## Sunday Weekly Review template (15 min, every Sunday)

Append at the end of the week's daily entries. This is the input to next week's plan adjustment.

```markdown
---

## WEEK [N] REVIEW — Sunday [YYYY-MM-DD]

**Hours summary:**
- Mon ___ + Tue ___ + Wed ___ + Thu ___ + Fri ___ + Sat ___ + Sun ___ = **___ hr total**
- Vs target this week: ___ / ___
- **Implied track for next week:** [Low / Mid / High]  (per `08_FOUR_MONTH_BLENDED_PLAN.md` §4)

**Mood / energy (7-day average):** ___ / ___
- 🟢 Green / 🟡 Yellow-up / 🟡 Yellow-down / 🔴 Red
- **Implied action:** [default targets / 80% targets / 50% targets + rest day / pause]

**Applications: ___ sent**, target ___
**Interviews: ___ mocks, ___ screens, ___ tech, ___ HM, ___ onsite**

**Defensibility checks passed this week:** ___ / 7

**Phase progress:**
- Milestones from `08_FOUR_MONTH_BLENDED_PLAN.md` for this week: __________
- Achieved: ___  Missed: ___
- Reason if missed: __________

**One thing to change next week:** __________

**Mental-health status:** 🟢🟡🔴
- If 🟡 Yellow-down two weeks running → drop a phase per `08_FOUR_MONTH_BLENDED_PLAN.md` §12
- If 🔴 → pause plan; call NHS 111 / Samaritans

**Honest sentiment (one sentence):** __________
```

---

## Application log (separate from daily)

Daily entries reference application counts. The actual application log lives in `_applications.md` in this folder (also gitignored — your data). Format:

```markdown
| Date | Company | Role | Resume variant | Source | Status | Next step | Notes |
|---|---|---|---|---|---|---|---|
| 2026-05-19 | EY UK | FDE | FDE | EY careers | Sent | – | First Big-4 FDE practice; April-2026 launch |
| 2026-05-19 | GoCardless | Junior Backend | Backend | LinkedIn | Sent | – | Python + Ruby full-stack role |
| 2026-05-20 | PolyAI | AI Engineer | Agentic | Greenhouse | Sent | – | London, agentic-adjacent |
| 2026-05-21 | Isidor (Bright) | FDE 2026 | FDE | Bright Network | Sent | – | Explicit grad/entry-level intake |
| ... | | | | | | | |
```

**Status column values:** Sent → Recruiter screen → Tech → HM → Onsite → Offer / Rejected / Ghosted / Withdrawn.

**Why a separate file:** the daily log captures the day. The application log is your funnel — it answers the question "where are you actually getting traction?" When you write the resume A/B test (Phase 4 Week 12), this table tells you which variant gets reply rates.

---

## Three pitfall reminders

1. **Don't backfill.** If you didn't log Wednesday on Wednesday, write Wednesday's entry as honestly as you can recall and prefix it `*(backfilled)*`. Don't pretend.
2. **Don't over-format.** The point is decision data, not a beautiful document. If a field is "didn't apply," write that.
3. **Don't catastrophise a bad day.** One Yellow-down day is data. Three in a row is a signal. The Sunday review is when you make decisions, not Wednesday.

---

## Cross-references

- Phase milestones tied to weekly hours/mood ladders → [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md) §4–§5, §6–§10
- Defensibility-check concepts to drill (per project) → [`project_calibration/`](project_calibration/) §7 checklists
- Application targets and weekly cadence → [`03_APPLICATION_STRATEGY.md`](03_APPLICATION_STRATEGY.md)
