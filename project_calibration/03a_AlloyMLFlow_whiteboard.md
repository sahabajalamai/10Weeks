# 03a — AlloyMLFlow / Credit_Scorer — whiteboard-from-memory doc

> P2 scaffold from planning session 2026-06-13. Companion: the calibration
> playbook at `03_AlloyMLFlow.md`, the planning doc at
> `C:\Users\SAB\.claude\plans\i-need-to-build-zazzy-sun.md`, and the
> reconciliation note at the top of `../plan/08_FOUR_MONTH_BLENDED_PLAN.md`.
>
> This doc is the **output** of the defensibility audit: one paragraph per
> top-level module, written from memory with the laptop closed. The point is
> to prove (to yourself and a future interviewer) that you can whiteboard
> the architecture cold in ≤10 minutes.
>
> **Discipline:** read the module, close the file, write the paragraph. If
> any paragraph reads like *"I read the README"*, the audit was too shallow —
> redo with the file truly closed. The May-17 mentor's 90-minute defensibility
> test (Iron Rule #1) is what this doc proves.

---

## Project under audit

`D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer`

## Audit window

2026-06-14 → 2026-06-16 (Phase 1, Week 1, Days 1–3 of the date-reset plan; same scope as the planning doc's P2 sub-step)

---

## Module checklist (fill paragraphs below)

> Initial list from exploration; add / remove as the codebase reveals itself.

- [ ] LangGraph workflow — the 7-node checkpointed pipeline
- [ ] XGBoost model + SHAP driver extraction
- [ ] Neo4j knowledge graph — regulatory retrieval
- [ ] FastAPI surface — endpoints + auth + structured-decision-packet response
- [ ] Next.js frontend — verdict UI, narrative pane, drivers
- [ ] MCP server — what it exposes, why
- [ ] Cloud Run deployment + single-service strategy
- [ ] Docker setup + Cloud Build pipeline
- [ ] Compliance critique pass (the regulatory-narrative loop)

---

## Whiteboard paragraphs

> One paragraph each. Aim for ≤200 words. Lead with the **why**, then the
> **shape**, then the **trade-off you'd defend out loud**.

### LangGraph workflow (7-node checkpointed pipeline)

(to write — closed laptop)

### XGBoost + SHAP

(to write)

### Neo4j knowledge graph

(to write)

### FastAPI surface

(to write)

### Next.js frontend

(to write)

### MCP server

(to write)

### Cloud Run + single-service deploy

(to write)

### Docker + Cloud Build

(to write)

### Compliance critique loop

(to write)

---

## Concepts → Job_Tracker linkage (week 1, days 4–5)

> For each paragraph above, name the JT concept(s) it proves and add them to
> `covered_by_projects[]` via the existing concept-catalog flow. This is the
> bridge from *"I built it"* → *"the system knows I can defend it"*.

| Module | Concept(s) proved | JT link added? |
|---|---|---|
| LangGraph workflow |  | [ ] |
| XGBoost + SHAP |  | [ ] |
| Neo4j knowledge graph |  | [ ] |
| FastAPI surface |  | [ ] |
| Next.js frontend |  | [ ] |
| MCP server |  | [ ] |
| Cloud Run deploy |  | [ ] |
| Docker + Cloud Build |  | [ ] |
| Compliance critique loop |  | [ ] |

**Target:** ~30 concepts linked when this column is fully ticked.

---

## Cloud Run demo + differentiators (week 2, days 6–9)

> From `03_AlloyMLFlow.md`'s differentiator list. Pick only those already
> ~80% scoped; do not expand.

- [ ] Grafana board
- [ ] Cost ledger
- [ ] Eval framework
- [ ] (add others from the playbook if 80%-scoped)

---

## Mock defense (week 2, day 10 — 2026-06-22)

> Use Claude Code as the interviewer. 90-minute whiteboard from memory.

### Freeze points (where memory or reasoning failed)

(record during the mock defense)

### Trade-offs I couldn't defend cleanly

(record)

### Next-week targets (derived from freeze points)

(fill after mock defense; feed into Phase 4 planning for AlloyNext / MedGemma)

---

## Done criteria (matches planning doc P2)

- [ ] Whiteboard paragraph exists for every module on the checklist
- [ ] ~30 concepts linked to Credit_Scorer in Job_Tracker
- [ ] Cloud Run demo live with 1–2 differentiators from the playbook
- [ ] One 90-minute mock defense completed, freeze points recorded

When all four boxes tick: Phase 3 ships. Move to Phase 4 (AlloyNext / MedGemma).
