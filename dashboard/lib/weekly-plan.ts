/**
 * Source of truth: `plan/08_FOUR_MONTH_BLENDED_PLAN.md` §8.
 *
 * We hardcode instead of parse because the plan is small (17 rows) and stable
 * once set. If the plan reschedules, update here — same tradeoff as
 * `parse-plan.ts` originally made for phase boundaries.
 *
 * Reset 2026-07-13: Day 1 = Tue 2026-07-14 (user picked "start from tomorrow").
 * Weeks run Tue → Mon (Day 1 = Tue; Day 7 = Mon).
 */

export interface WeeklyPlan {
  week: number;
  dateRange: string;
  month: 1 | 2 | 3 | 4;
  cloud: string | null;
  project: string | null;
  appsPerWeek: number;
}

export const PLAN_START = "2026-07-14"; // Tuesday · Day 1
export const PLAN_END = "2026-11-09"; // Monday · Day 119 (17 weeks × 7)
export const TOTAL_WEEKS = 17;

export const WEEKLY_PLAN: WeeklyPlan[] = [
  // Month 1 — ML Foundations + AWS Core Four (Jul 14 – Aug 10)
  {
    week: 1,
    dateRange: "Jul 14 – Jul 20",
    month: 1,
    cloud: "AWS account setup + IAM users/roles/policies + first EC2 & S3 by hand",
    project: "Credit_Scorer XGBoost/SHAP defensibility pass (whiteboard, closed laptop)",
    appsPerWeek: 5,
  },
  {
    week: 2,
    dateRange: "Jul 21 – Jul 27",
    month: 1,
    cloud: "Build a VPC by hand; deploy churn API to EC2 behind a security group",
    project: "1 mock: 'walk me through your credit-scoring model'",
    appsPerWeek: 5,
  },
  {
    week: 3,
    dateRange: "Jul 28 – Aug 3",
    month: 1,
    cloud: "SAA Domain 1 (security, 30%): KMS, SGs vs NACLs, Secrets Manager",
    project: "CIFAR-10 mini-project (scope-capped at 80% accuracy)",
    appsPerWeek: 5,
  },
  {
    week: 4,
    dateRange: "Aug 4 – Aug 10",
    month: 1,
    cloud: "SAA Domain 2 (resilient, 26%): Multi-AZ, ELB, Auto Scaling, SQS/SNS",
    project: "Mini-GPT generates text; whiteboard the attention formula cold",
    appsPerWeek: 5,
  },

  // Month 2 — LLM Engineering + SAA Exam (Aug 11 – Sep 7)
  {
    week: 5,
    dateRange: "Aug 11 – Aug 17",
    month: 2,
    cloud: "SAA Domain 3 (performance, 24%): EBS/EFS/S3 perf, ElastiCache, CloudFront",
    project: "DeepEval golden set (30 JDs) drafted over AlloyNext Blocks",
    appsPerWeek: 5,
  },
  {
    week: 6,
    dateRange: "Aug 18 – Aug 24",
    month: 2,
    cloud: "SAA Domain 4 (cost, 20%) — study against MedGemma's real cost ledger",
    project: "MedGemma calibration: held-out 30-note eval (ROUGE-L, BERTScore, format compliance)",
    appsPerWeek: 5,
  },
  {
    week: 7,
    dateRange: "Aug 25 – Aug 31",
    month: 2,
    cloud: "Practice exam 1 + 2; weak-area review",
    project: "MedGemma cost ledger + HF model card refresh — calibration DONE",
    appsPerWeek: 5,
  },
  {
    week: 8,
    dateRange: "Sep 1 – Sep 7",
    month: 2,
    cloud: "SAA EXAM (book only at 80%+ on two consecutive practice runs; slip to Wk 9 if not)",
    project: "1 mock system design: 'design a RAG system for 1M users'",
    appsPerWeek: 5,
  },

  // Month 3 — GraphRAG Flagship + Agents (Sep 8 – Oct 12)
  {
    week: 9,
    dateRange: "Sep 8 – Sep 14",
    month: 3,
    cloud: null,
    project: "Audit Credit_Scorer's existing regulatory graph — defend it first",
    appsPerWeek: 8,
  },
  {
    week: 10,
    dateRange: "Sep 15 – Sep 21",
    month: 3,
    cloud: null,
    project: "Flagship build sprint 1: entity/relation extraction, graph population",
    appsPerWeek: 8,
  },
  {
    week: 11,
    dateRange: "Sep 22 – Sep 28",
    month: 3,
    cloud: null,
    project: "Flagship build sprint 2: multi-hop traversal retrieval, RAGAS comparison vs vector-only baseline",
    appsPerWeek: 8,
  },
  {
    week: 12,
    dateRange: "Sep 29 – Oct 5",
    month: 3,
    cloud: null,
    project: "AlloyNext LangGraph rename ships (Block A–G typed state)",
    appsPerWeek: 8,
  },
  {
    week: 13,
    dateRange: "Oct 6 – Oct 12",
    month: 3,
    cloud: null,
    project: "Flagship: LangSmith traces + subgraph visualisation; technical blog post drafted",
    appsPerWeek: 8,
  },

  // Month 4 — Production Polish + Interview Sprint (Oct 13 – Nov 9)
  {
    week: 14,
    dateRange: "Oct 13 – Oct 19",
    month: 4,
    cloud: null,
    project: "DeepEval in CI on AlloyNext; Grafana/cost dashboard on flagship; blog post published",
    appsPerWeek: 10,
  },
  {
    week: 15,
    dateRange: "Oct 20 – Oct 26",
    month: 4,
    cloud: null,
    project: "Killer READMEs ×3, Loom walkthroughs ×3, metrics front-loaded",
    appsPerWeek: 10,
  },
  {
    week: 16,
    dateRange: "Oct 27 – Nov 2",
    month: 4,
    cloud: null,
    project: "Daily whiteboard drills; resume A/B analysis by reply rate; LinkedIn posts",
    appsPerWeek: 12,
  },
  {
    week: 17,
    dateRange: "Nov 3 – Nov 9",
    month: 4,
    cloud: null,
    project: "System-design bank rehearsed; every project passes 90-min whiteboard test",
    appsPerWeek: 12,
  },
];

export function getWeeklyPlan(week: number): WeeklyPlan | null {
  return WEEKLY_PLAN.find((w) => w.week === week) ?? null;
}
