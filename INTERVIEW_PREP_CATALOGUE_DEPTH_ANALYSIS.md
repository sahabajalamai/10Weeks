# Interview-Prep Catalogue — Depth Analysis & Redesign Brainstorm

> Companion to `INTERVIEW_PREP_RESEARCH_BRIEF.md` and `2026_market_concept_catalogue.md`.
> Question asked: *is the present catalogue sufficient, how are concepts categorised/displayed, and how should the system be designed?*
> Researched June 2026 (roadmap.sh / MathAcademy / edu knowledge-graph literature + LangGraph, PyTorch, AWS source docs).
> Suggested repo location: `project_4_Job_Tracker/INTERVIEW_PREP_CATALOGUE_DEPTH_ANALYSIS.md`

---

## 0. TL;DR verdict

**The catalogue is excellent on *breadth* and broken on *depth*.** It covers 12 archetypes and ~602 concepts, but it pins every row at **one fixed granularity** — usually "a tool" or "a technique" — and has **no structure *inside* a concept**. That is exactly the failure you spotted:

- **LangGraph** is *one row* (`langgraph`). But LangGraph is a syllabus: StateGraph, nodes, edges, conditional edges, reducers, checkpointers, threads, persistence, time-travel, `interrupt`/HITL, the `Send` API, subgraphs, streaming modes. ~15 testable atoms hidden inside one tile.
- **PyTorch** is *one row* (`pytorch`). But PyTorch is: tensors, autograd/DAG, `nn.Module`, `nn.functional`, optimizers + schedulers, `Dataset`/`DataLoader`, device/CUDA movement, AMP (`autocast`/`GradScaler`), `torch.compile`, gradient accumulation, determinism/seeding, `DistributedDataParallel`, serialization, TorchScript/ONNX/TorchServe. ~20 atoms in one tile.
- **AWS / GCP** barely exist: `aws_core`, `gcp_core`, `azure_core` are *one row each*. A real AWS screen is grouped into Compute (EC2/Lambda/ECS/EKS/Fargate/ASG), Storage (S3/EBS/Glacier), DB (RDS/DynamoDB), Networking (VPC/subnets/SG/Route53/ELB/CloudFront), Security (IAM/KMS/Secrets Manager), IaC (CloudFormation), Observability (CloudWatch/CloudTrail/X-Ray), ML (SageMaker/Bedrock), Serverless glue (Step Functions/SQS/SNS/API GW). 30+ atoms in one tile.
- **Python the language is *gone*.** The June refresh *hard-deleted* `python`, `tensorflow`, `feature_engineering`, `apache_iceberg`, `apache_airflow` (the brief says so explicitly). Python survives only as fragments (`python_async`, `python_pipelines`, `pandas_numpy`). The "assumed but still tested" foundations layer (Python idioms, Git, Docker, Linux, the math) has no home.

So the catalogue answers *"which topics matter in 2026?"* very well, and answers *"what exactly will they drill me on inside that topic?"* not at all. For a system whose entire thesis is **defensibility under follow-up questions** (`10Weeks` §3.4), the missing layer is the one that matters most: interviewers don't ask "what is LangGraph?" — they ask "how does a checkpointer differ from a reducer, and what breaks if you skip `thread_id`?"

**Recommendation:** keep the breadth, add **one depth level** (concept → sub-concept atom) plus a **prerequisite graph**, reinstate a **Foundations layer**, and let the UI **progressively disclose** depth. Details in §5–§8.

---

## 1. How the catalogue categorises & displays today (ground truth)

Three orthogonal axes are already in play, but only the first two are modelled cleanly:

| Axis | Values | Role |
|---|---|---|
| **Cross-cutting category** (1 per concept) | `ml`, `infra`, `language`, `tool`, `domain`, `soft`, `other` | Top-level UI grouping — one bento tile each on `/interview-prep` |
| **Archetype → subcategory** (1 subcategory per concept) | 12 archetypes, each with ~10–11 subcategories | The taxonomy backbone in `seed_data.py` |
| **Importance** (1 per concept) | `core` / `expected` / `nice` | Study-order prior (~30/50/20 split) |

Display flow:

```
/interview-prep                      → 7 bento tiles (the categories), donut counts hunt-list concepts
/interview-prep/<category>           → concepts grouped by subcategory in a sidebar
/interview-prep/<category>/<concept> → full-page markdown tutorial (KaTeX/Mermaid/GFM, localStorage)
```

Filtering: the hunt list (`primary_archetype_id` + `secondary_archetype_ids[]`) decides which archetypes' concepts surface. Data is a flat list of rows; each row = `(display_name, canonical_name, category, subcategory, importance, archetype links, aliases)`.

**The structural fact that causes the problem:** a concept is a **leaf**. There is exactly one row per concept and **no parent/child relation between concepts**, no prerequisite edges, and no notion that some "concepts" are actually containers for many others. Granularity is whatever the catalogue author happened to pick per row — and it's wildly uneven: `paged_attention` (a single mechanism) sits at the same level as `langgraph` (a framework) and `aws_core` (a whole cloud).

---

## 2. The core diagnosis: container concepts vs atomic concepts

Education research has a clean name for this. Ontologies of a subject can be **coarse-grained** or **fine-grained**, and the right grain depends on the job: coarse is fine for *recommending* what to study next, but you need **fine granularity to actually capture a curriculum's learnable elements** (Knowledge-State-Networks work, arXiv 2105.07733; the edu-KG prerequisite literature, Springer SLE 2019). The current catalogue is built at *recommendation grain* and is being *used* as a *curriculum* — a grain mismatch.

Concretely, every catalogue row is one of two very different things:

- **Atom** — a single learnable/testable idea with one tutorial's worth of content. `paged_attention`, `idempotency_keys`, `cuped`, `scd2`, `data_drift`. These are correctly sized. ~70% of the catalogue.
- **Container ("topic")** — a label that *stands for* a body of sub-skills, each of which is independently tested. `langgraph`, `pytorch`, `aws_core`, `gcp_core`, `rag`, `transformer`, `kafka`, `kubernetes`, `spark`, `dbt`, `system_design`, `advanced_sql`. ~30% of the catalogue, and they're the highest-traffic, highest-importance rows.

A container row gives you exactly **one** tutorial page where a *syllabus* belongs. You can write 800 words on "LangGraph" and still walk into the room unable to answer "what's the difference between `MemorySaver` and `PostgresSaver`, and why does HITL need a checkpointer?" — because the row never decomposed into the things that get asked.

> roadmap.sh's own critics put it well: *"learning is sequential, but knowledge is relational."* A flat ordered list of big topics hides both the **internal structure** of each topic and the **dependency edges** between them. The catalogue is currently a flat ordered list of big topics.

---

## 3. Worked decompositions (the missing layer, made concrete)

These are the atoms that *should* live under the container rows. Sourced from current (2026) docs and interview guides.

### 3.1 `langgraph` (currently 1 row → ~15 atoms)
StateGraph & the compile step · Nodes (state-in/state-out functions) · Normal edges · **Conditional edges** (the agent's decision mechanism) · State as `TypedDict` · **Reducers** (`Annotated`, `operator.add`, overwrite-vs-accumulate) · **Checkpointers** (`MemorySaver`/`SqliteSaver`/`PostgresSaver`) · Threads & `thread_id` · Persistence model · **Time-travel** (`get_state_history`, replay) · **`interrupt` / resume** (human-in-the-loop, `interrupt_before`, `update_state`) · **`Send` API** (map-reduce / parallel fan-out) · Subgraphs (composability, isolated vs shared state) · Streaming modes (`messages`/`updates`/`values`/`custom`) · Failure/recovery patterns (bounded cycles, tool-error handling).
*Interview reality:* the follow-ups land on reducers, checkpointer choice, and interrupt/resume — none of which exist in the catalogue today.

### 3.2 `pytorch` (currently 1 row → ~20 atoms)
Tensors (creation, ops, reshape, broadcasting) · CPU↔GPU movement (`.to(device)`) · **Autograd** (tape/DAG, `.backward()`, `requires_grad`, `detach`, grad accumulation, higher-order grads) · `nn.Module` (subclassing, `forward`, parameters) · `nn.functional` · Loss functions · **Optimizers** (SGD/Adam/AdamW) + LR schedulers · `Dataset` / `DataLoader` (batching, shuffling, workers) · **AMP** (`autocast`, `GradScaler`, FP16/BF16) · **`torch.compile`** (PyTorch 2.x speedups) · Transfer learning (modern `weights=` API) · Determinism/seeding (`manual_seed`, cuDNN flags) · `DistributedDataParallel` (all-reduce) · FSDP · Serialization (`state_dict`, checkpoints) · Deployment paths (TorchScript / ONNX / TorchServe) · Common failure modes (CUDA OOM, device mismatch, train/eval mode bugs, forgetting `optimizer.zero_grad()`).

### 3.3 `aws_core` (currently 1 row → group, not atom)
Should be a **subcategory**, not a concept. Children grouped:
- **Compute:** EC2, Lambda (+ cold starts/timeouts), ECS, EKS, Fargate, Auto Scaling, Elastic Beanstalk
- **Storage:** S3 (versioning/lifecycle/replication), EBS, Glacier
- **Databases:** RDS, DynamoDB, Aurora
- **Networking:** VPC, subnets, route tables, **security groups**, Route 53, ELB/ALB, CloudFront, Direct Connect
- **Security/Identity:** IAM (roles/policies/least-privilege), KMS, Secrets Manager, Shield, WAF, Macie
- **IaC:** CloudFormation (vs Terraform), CDK
- **Observability:** CloudWatch, CloudTrail, X-Ray
- **Serverless glue:** Step Functions, SQS (+ DLQ), SNS, API Gateway
- **ML:** SageMaker (+ Model Monitor), Bedrock
*(GCP mirror: GCS, Compute Engine, Cloud Run, GKE, Cloud Functions, BigQuery, Pub/Sub, IAM, Vertex AI, VPC.)*

### 3.4 Foundations layer (currently *deleted*, must return)
- **Python language:** data model/dunder methods, generators & iterators, decorators, context managers, `dataclasses`, typing/`TypedDict`/`Protocol`, `asyncio` & the event loop, the **GIL**, comprehensions, `*args/**kwargs`, packaging/venv/uv, exceptions, mutability gotchas.
- **Git:** branching, rebase vs merge, reset/revert, bisect, hooks.
- **Docker:** images vs containers, layers/cache, multi-stage builds, volumes, networking, slim/distroless.
- **Linux:** processes, signals, file descriptors, permissions, `grep/awk/sed`, `top`/`htop`, systemd.
- **CS math:** linear algebra for ML, probability, calculus/chain-rule (the autograd prerequisite), big-O.

Other container rows that need the same treatment (high priority, hunt-list-relevant): `transformer`, `rag`, `kafka`, `kubernetes`/`k8s_core`, `spark`, `dbt_models`, `system_design`, `advanced_sql`, `vector_databases`, `terraform`.

---

## 4. What the research says about categorisation (design inputs)

1. **Knowledge is a graph, not a list.** Edu-KG literature models a subject as concepts + **prerequisite edges** (a DAG): *learn basic before complex*. Prerequisites can also chain at coarser grains (resource → unit → course). The catalogue has the nodes but **zero edges**. (Springer SLE 2019; arXiv 2509.05393.)
2. **Granularity must be deliberate and can be mixed.** Ontologies legitimately contain both coarse "topics" and fine "skills," with **grouping relations** linking skills into coarser concepts. The fix isn't "make everything tiny" — it's "let a concept *contain* concepts." (arXiv 2105.07733.)
3. **Mastery trickles down the graph.** MathAcademy's core trick: practising an advanced topic implicitly credits its prerequisites, so progress propagates downward. A depth/prereq model lets you show *real* coverage (finishing "AMP" credits "tensors"), instead of a flat checklist. (mathacademy.com/how-our-ai-works.)
4. **Sequential path + relational map beats either alone.** roadmap.sh-style ordering tells you *what next*; a concept map tells you *how it connects*. Best UIs give both: an ordered study path **and** an explorable map per area. (roadmap.sh frontend-revamp critique; skilltreeapp.com's locked→available→started→completed state model.)
5. **State, not just presence.** Good learning UIs track each node through `locked → available → started → completed` and unlock dependents automatically. The catalogue currently tracks only "tutorial authored or not" in `localStorage`.

---

## 5. The desired system — design brainstorm

Five additions, in priority order. None throws away existing data.

### 5.1 Add a depth level: `concept → sub-concept (atom)`
Introduce a self-relation so a concept can be a **container** with children. Promote the worst offenders (`aws_core`, `gcp_core`) to **subcategories**, and turn framework/topic rows (`langgraph`, `pytorch`, `transformer`, `rag`, `kafka`, `kubernetes`, `spark`, `dbt`, `system_design`) into **topic concepts** whose children are the atoms in §3.

```
archetype → subcategory → concept(kind=topic) → concept(kind=atom)
                        → concept(kind=atom)          # leaves can still sit directly under a subcategory
```

Add two fields to the concept row:
- `kind`: `topic | atom` (default `atom`; back-compat with every existing row)
- `parent_concept_id`: nullable self-FK (null = top-level under its subcategory)

### 5.2 Add a prerequisite graph (DAG)
New table `concept_prerequisites(concept_id, requires_concept_id)`. Seed edges only where they pay off:
`autograd → tensors`, `amp → autograd`, `ddp → autograd`, `checkpointers → state`, `interrupt_hitl → checkpointers`, `rag → embeddings`, `reranking → rag`, `paged_attention → kv_cache`. Powers ordering + the "what to learn first" view + trickle-down progress.

### 5.3 Reinstate a Foundations cluster
A 13th pseudo-archetype `foundations` (or a cross-cutting `language`/`tool` home) carrying Python, Git, Docker, Linux, CS-math (§3.4). These are "assumed, not differentiating" (per `plan/07_MARKET_FIT_AND_PORTFOLIO_AUDIT.md` §3.1) — which is *precisely* why deleting them was wrong: assumed means **always silently tested**, never skipped.

### 5.4 Tutorial depth tiers (Bloom-style)
- **Atom** → one focused tutorial (current scaffold: definition / when it comes up / 60-sec pitch / worked example / follow-ups / gotchas / references).
- **Topic** → an **index page**: 3–4 sentence framing + a **map of its child atoms** (with their states) + the 2–3 "if you only learn three things" atoms flagged. No 800-word essay pretending to cover a framework.

### 5.5 Mastery state + roll-up
Per atom: `locked → available → started → completed` (replaces binary "authored?"). Roll up child states to the topic, topic states to the subcategory, so the donut on `/interview-prep` reflects *real* depth coverage and **trickles down** prerequisites (finishing an atom marks its prereqs as practised).

---

## 6. UI implications (the category page redesign)

Today: category page = flat subcategory sidebar + concept cards. Proposed:

1. **Progressive disclosure.** A topic concept renders as an expandable card; expanding reveals its atom children as a checklist/mini-map. Atoms open the tutorial; topics open the index page. (No new route needed — `/interview-prep/<category>/<concept>` already exists; topic pages just render children instead of a single editor.)
2. **Per-subcategory map view (optional toggle).** A skilltree-style canvas: atoms as nodes, prerequisite edges as arrows, colour = mastery state. Gives the "relational" view the flat list lacks. Mermaid (already supported) can render a static prereq graph cheaply before investing in an interactive canvas.
3. **"Start here" ordering.** Within a subcategory, sort by `importance` then topological order of the prereq DAG, so `core` + prerequisite-free atoms float to the top.
4. **Depth badge on cards.** Show "12 sub-concepts · 3 done" on a topic card so a container never again masquerades as a single flashcard.

The brief already lists this exact instinct as open work: *"subcategory pages if subcategory groups grow past ~12 concepts."* The depth model is the same idea pushed one level deeper.

---

## 7. Schema & seed_data sketch (implementable in the current stack)

Minimal migration (`056_concept_depth.sql`), additive only:

```sql
ALTER TABLE concepts ADD COLUMN kind text NOT NULL DEFAULT 'atom'
  CHECK (kind IN ('topic','atom'));
ALTER TABLE concepts ADD COLUMN parent_concept_id uuid
  REFERENCES concepts(id) ON DELETE SET NULL;

CREATE TABLE concept_prerequisites (
  concept_id          uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  requires_concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  PRIMARY KEY (concept_id, requires_concept_id),
  CHECK (concept_id <> requires_concept_id)
);

-- mastery state (replaces binary localStorage "authored?")
CREATE TABLE concept_progress (
  user_id    uuid NOT NULL,
  concept_id uuid NOT NULL REFERENCES concepts(id) ON DELETE CASCADE,
  state      text NOT NULL DEFAULT 'available'
             CHECK (state IN ('locked','available','started','completed')),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, concept_id)
);
```

`seed_data.py` nested shape (back-compatible: a plain row stays an atom):

```python
{
  "canonical": "langgraph", "display": "LangGraph", "kind": "topic",
  "category": "tool", "subcategory": "agent_frameworks", "importance": "core",
  "children": [
    {"canonical": "lg_stategraph", "display": "StateGraph", "importance": "core"},
    {"canonical": "lg_conditional_edges", "display": "Conditional Edges", "importance": "core"},
    {"canonical": "lg_reducers", "display": "State Reducers", "importance": "expected",
     "requires": ["lg_state"]},
    {"canonical": "lg_checkpointers", "display": "Checkpointers", "importance": "core"},
    {"canonical": "lg_interrupt_hitl", "display": "interrupt / HITL", "importance": "expected",
     "requires": ["lg_checkpointers"]},
    {"canonical": "lg_send_api", "display": "Send API (map-reduce)", "importance": "expected"},
    {"canonical": "lg_subgraphs", "display": "Subgraphs", "importance": "expected"},
    # ...
  ],
}
```

The seeder (`seed_from_catalogue`) gains: if a row has `children`, insert the parent as `kind=topic`, then insert children with `parent_concept_id` set and `requires` → `concept_prerequisites`. Idempotent merge stays as-is.

---

## 8. Prioritised rollout (don't boil the ocean)

The goal is ~500 authored tutorials — adding depth could explode that to ~1500 atoms. So sequence it:

1. **Schema first** (migration `056`) — zero content, unblocks everything.
2. **Decompose the ~10 highest-value containers** that are (a) `core` and (b) in *your* hunt-list archetypes. Likely: `langgraph`, `pytorch`, `rag`, `transformer`, `system_design`, `kafka`, `k8s_core`, `spark`, `advanced_sql`, `vector_databases`. ~150 new atoms — but these are the exact rows interviewers drill.
3. **Promote `aws_core`/`gcp_core` to subcategories**, seed the grouped service atoms in §3.3 (cloud shows up across `devops_sre`, `solutions_architect`, `forward_deployed`, `data_engineer`).
4. **Reinstate Foundations** (§3.4) — Python/Git/Docker/Linux/math. Author `core` atoms only first.
5. **Prereq edges + mastery roll-up** — add edges only inside the decomposed topics where ordering is non-obvious; wire the donut to roll up.
6. **Map view** — Mermaid static graph per subcategory first; interactive canvas only if it earns its keep.

Author in importance order *within* atoms too: `core` atoms of decomposed topics **before** `expected` atoms of untouched ones. Depth on the rows you'll actually be quizzed on beats breadth on rows you won't.

---

## 9. Keep / Add / Restructure (the diff to action)

| Decision | Items |
|---|---|
| **Keep as-is** | The 7 cross-cutting categories; the 12 archetypes; importance tiers; hunt-list filtering; the per-concept tutorial scaffold; the markdown/KaTeX/Mermaid viewer. All sound. |
| **Add** | `concept.kind` + `parent_concept_id`; `concept_prerequisites`; `concept_progress` mastery states; a `foundations` cluster; topic **index pages**; depth badges; (later) per-subcategory map view. |
| **Restructure** | `aws_core`/`gcp_core`/`azure_core` → subcategories with grouped service atoms; framework/topic rows (`langgraph`, `pytorch`, `transformer`, `rag`, `kafka`, `kubernetes`, `spark`, `dbt`, `system_design`, `advanced_sql`) → `kind=topic` + children. |
| **Reverse** | The June hard-delete of `python`/`tensorflow` foundations — they're "assumed," i.e. *always* tested, so they belong back in (as topics with atoms), not gone. |

---

## 10. Risks & open questions

- **Granularity explosion vs the 500-tutorial goal.** Mitigation: only decompose `core` containers in hunt-list archetypes; topic index pages don't need their own essay; `nice` atoms stay stubs.
- **Authoring burden.** Each atom still needs a tutorial. But this is the *good* burden — it's exactly the line-by-line depth that survives follow-ups (the `10Weeks` §3.4 defensibility thesis). Breadth you can't defend is the thing the 2026 market punishes.
- **Where do foundations live** — a 13th archetype, or purely under the `language`/`tool` categories? Leaning: a `foundations` archetype so it can be added to the hunt list explicitly and surface in the donut.
- **Prereq edges are real work to curate.** Don't over-build: edges only where order genuinely matters; skip the obvious.
- **Internal count drift** — the refresh docs say both "537" and "612"; pick the migration-directory/DB count as the single source of truth before quoting either on the portfolio.

---

*Bottom line: the catalogue is a strong map drawn at the wrong zoom level for studying. Add one level of zoom (atoms inside topics), draw the edges between nodes, put the foundations back, and let the UI reveal depth on demand. That converts a browse-able topic index into a defensible, interview-grade curriculum.*
