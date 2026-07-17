# How to use the files in this directory

Four standalone context files, each ready to drop into one of the four portfolio project directories as its `CLAUDE.md`. Once injected, Claude Code working inside that project picks up the context automatically.

> ⚠️ **Bodies are v0.5-era.** These files were authored during the 12-week plan and reference "Phase 1/2/3" framings. The active plan is now v1.1 (17-week, Jul 5 – Oct 31) per [`../../plan/08_FOUR_MONTH_BLENDED_PLAN.md`](../../plan/08_FOUR_MONTH_BLENDED_PLAN.md). The **project scope, gap analysis, and defensibility checklists remain valid**; only the phase-number scheduling drifted. Read each file's body as the calibration playbook; ignore the phase-number claims and cross-reference the v1.1 week-map in [`../README.md`](../README.md) §Sequencing.

## What to copy where

| File | Copy to | v1.1 mapping |
|---|---|---|
| `AlloyMLFlow_CLAUDE.md` | `D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer\CLAUDE.md` | Anchor project — Wk 1 defensibility + Wk 8–13 flagship extension. Body is templated for the original `project_multiagent-ml-flow`; specifics need adjustment for Credit_Scorer's 7-node + Neo4j + Next.js + MCP architecture. |
| `AlloyNext_CLAUDE.md` | `D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\CLAUDE.md` | Interleaved Wk 5, 7, 9, 10, 12. Doubles as the daily study surface via `/interview-prep`. If an existing `CLAUDE.md` is already there, merge — don't overwrite blind. |
| `MedGemma_CLAUDE.md` | `D:\60 Days\Projects\Portfolio_Series\project_5_Finetune_MeedGeema\CLAUDE.md` | Wk 6–7 (Aug 9–22) — held-out eval + cost ledger + HF model card refresh → DONE. If an existing `CLAUDE.md` is already there, merge — don't overwrite blind. |
| `AlloyCode_CLAUDE.md` | `D:\60 Days\Projects\Portfolio_Series\Project_1_EUAI_GDPR\Project_1_EUAI_GDPR\CLAUDE.md` | **Deferred to post-Oct 31.** Only inject when reviving. Note the nested directory — file goes in the inner `Project_1_EUAI_GDPR\`. |

PowerShell one-liners (review before running):

```powershell
# Anchor project (Credit_Scorer wearing AlloyMLFlow brand) — inject at plan start
Copy-Item "d:\60 Days\10Weeks\project_calibration\_context_to_inject\AlloyMLFlow_CLAUDE.md" "D:\60 Days\Projects\Portfolio_Series\project_2_Credit_Scorer\CLAUDE.md"

# Interleaved calibration targets — inject before Wk 5 (early Aug)
Copy-Item "d:\60 Days\10Weeks\project_calibration\_context_to_inject\AlloyNext_CLAUDE.md" "D:\60 Days\Projects\Portfolio_Series\project_4_Job_Tracker\CLAUDE.md"
Copy-Item "d:\60 Days\10Weeks\project_calibration\_context_to_inject\MedGemma_CLAUDE.md" "D:\60 Days\Projects\Portfolio_Series\project_5_Finetune_MeedGeema\CLAUDE.md"

# Deferred — only if AlloyCode is being revived post-Oct 31
# Copy-Item "d:\60 Days\10Weeks\project_calibration\_context_to_inject\AlloyCode_CLAUDE.md" "D:\60 Days\Projects\Portfolio_Series\Project_1_EUAI_GDPR\Project_1_EUAI_GDPR\CLAUDE.md"
```

**Original AlloyMLFlow target `project_multiagent-ml-flow`:** no longer the referent. Do not inject `AlloyMLFlow_CLAUDE.md` there — the brand label has moved to Credit_Scorer.

## What's in each file

- **The job-hunt context** — Sahabaj's goal, visa floor, timeline, mental-health protocol, calibration-not-rewrite framing
- **What this specific project is** — name, tech stack, verified current state (from the 2026-05-19 exploration + 2026-06-16 audit corrections)
- **The calibration mapping** — v0.5 phase framing in the body; v1.1 week-map at the top of this README overrides
- **Calibration plan** — what to add (priority order), what NOT to add, differentiator artifact, defensibility checklist
- **How Claude should help / NOT help** — Iron Rule #1 (no portfolio code writing), what's allowed (concept explanations, reading, code review)
- **Absolute path cross-references** — back to the 10Weeks workspace docs (work from any project dir)

## Updating these files

Each context file is **derived from** the matching calibration doc in `..\` (parent dir):
- `AlloyMLFlow_CLAUDE.md` ← `..\03_AlloyMLFlow.md`
- `AlloyCode_CLAUDE.md` ← `..\01_AlloyCode.md`
- `AlloyNext_CLAUDE.md` ← `..\02_AlloyNext.md`
- `MedGemma_CLAUDE.md` ← `..\04_MedGemma.md`

If a calibration doc changes (new priority, dropped gap, scope tweak), update the context file too, then re-copy. Single source of truth lives in the parent calibration doc; this directory is the projection ready for injection.

## After injection, what changes

Once copied into a project's root, opening Claude Code in that project will:
1. Auto-load the new `CLAUDE.md` at session start
2. See the full calibration plan as context
3. Know Iron Rule #1 (don't write portfolio code; defensibility is the point)
4. Know the mood ladder + crisis contacts
5. Have absolute paths back to `D:\60 Days\10Weeks\` if it needs to cross-reference

The three project workspaces stay separate from `D:\60 Days\10Weeks\`. Claude Code in `project_4_Job_Tracker\` can READ the 10Weeks docs via absolute path but should not write to them — that's the same rule going the other direction.
