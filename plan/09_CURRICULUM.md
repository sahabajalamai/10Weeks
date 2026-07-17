# 09 — Full Curriculum (Days 1–63.5)

> **Source:** expands the week-level breakdown in [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md) §4 into per-day content. Iron Rule #1 (defensibility before novelty) is the design constraint — every day ends with a **defensibility check** you should be able to answer on a whiteboard, closed-laptop.
>
> **Cadence.** 63.5 curriculum days spread across Weeks 1–14 (Jul 14 – Oct 19). Weeks 15–17 are interview sprint — no new curriculum, all polish + interviewing.
>
> **Tutorial files.** Each day suggests a path under `tutorials/ai_ml/curriculum/day_XX_slug.md`. Create as you go — the checklist auto-detects them and tracks your progress. Notes you highlight get tagged and searchable.
>
> **Time budget.** Block A on any day is ~1.5–2 hr of curriculum. If a day feels too heavy, split it across two days and slip the week — that's Iron Rule #2 (rigour > velocity).
>
> **v1.3 patch (2026-07-13).** Dates aligned to the v1.2 window (Tue Jul 14 → Mon Nov 9). Backend-interview patch per the curriculum coverage audit: Day 9 = Postgres depth (Days 8–9 merged), Day 20 = async correctness (CIFAR-10 → Day 45), Day 39 = backend system design (RLHF → concepts inside Day 40), Day 62 = live debugging drill (vLLM → concepts inside Day 61), ColPali → concepts inside Day 44, MCP added to Day 33, Langfuse/OTel mapping added to Day 58, new **Drills track** (DSA + SQL + backend katas) below.

---

## Table of contents

- **[Month 1](#month-1--ml-foundations--core-math-days-128)** — Days 1–28 — ML Foundations + Math (Jul 14 – Aug 10)
- **[Month 2](#month-2--llm-engineering--saa-exam-days-2948)** — Days 29–48 — LLM Engineering (Aug 11 – Sep 7)
- **[Month 3](#month-3--graphrag-flagship--agents-days-49605)** — Days 49–60.5 — GraphRAG + Agents (Sep 8 – Oct 12)
- **[Month 4](#month-4--production--interview-sprint-days-61635)** — Days 61–63.5 — Production + Interview Sprint (Oct 13 – Nov 9)
- **[Cloud track — SAA-C03 prep](#cloud-track--saa-c03-preparation-weeks-18)** — parallel Block B for Weeks 1–8
- **[Drills track — DSA + SQL + backend katas](#drills-track--dsa--sql--backend-katas-weeks-117)** — parallel screen-prep stream, Weeks 1–17
- **[Exit gates](#exit-gates--the-only-tests-that-matter)**

---

## Month 1 — ML Foundations + Core Math (Days 1–28)

Goal: classical ML end-to-end + **gradient descent and backprop derivable on paper** + Mini-GPT from scratch generating text. Everything hand-derived at least once.

### Week 1 · Jul 14–20 · Classical ML + GD deep dive

#### Day 1 — Linear regression + MSE
- **Why:** the atom of ML. Every deeper technique (logistic, GD, trees, NNs, transformer attention) inherits the loss-derivation logic from today. Ties directly into Credit_Scorer's Platt calibration (linear regression on model logits) that you'll defend in Wk 1.
- **Subtopics:** ML workflow (train/val/test — why three splits, leakage risk when preprocessing on all); bias–variance decomposition (E[(y-ŷ)²] = σ² + Bias² + Var); linear regression closed form θ = (XᵀX)⁻¹Xᵀy; MSE from Gaussian-noise MLE (why squared, not absolute); `sklearn.LinearRegression` uses SVD (`scipy.linalg.lstsq`), not direct inverse — know why.
- **From-scratch exercise:** implement linear regression in NumPy on **California Housing** (`fetch_california_housing()` — 20,640 × 8 features; Boston was removed in sklearn 1.2 for ethical reasons). Add bias column, use `np.linalg.solve(XᵀX, Xᵀy)` (not `inv` — numerically safer). Compare coefficients against `sklearn.LinearRegression` — should match to 1e-6. Plot predicted-vs-actual + residuals-vs-fitted; note the target cap at 5.0001 that shows as a vertical stripe.
- **Defensibility check:** (1) derive the normal equation from `∂MSE/∂θ = 0` on paper — show the algebra; (2) why does closed-form fail when `XᵀX` is singular (rank-deficient features), and what's the ridge fix `(XᵀX + λI)⁻¹Xᵀy`; (3) why MSE and not MAE (Gaussian vs Laplacian noise); (4) with 100 features and 50 samples, does closed-form work (no — overdetermined; need regularisation).
- **Gotchas:** forgetting the bias column (θ has no intercept, predictions systematically shift); using `np.linalg.inv` on singular XᵀX raises `LinAlgError` (use `solve`); coefficients matching to 1e-8 not 1e-16 is fine (float precision).
- **Interview angle:** "Derive gradient descent for linear regression" (from MSE gradient); "You have 10K features and 1K samples — can you use the normal equation?" (no, singular; ridge or SGD); "Why is a linear regression coefficient interpretable and when isn't it?" (only when features are uncorrelated).
- **Env (2026-07):** Python 3.12+, NumPy 2.x, scikit-learn 1.7+, matplotlib 3.9+. `uv add` for deps.
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_01_linear_regression.md` (write in Claude Desktop when you sit down for Day 1; use the sections above as scaffolding).

#### Day 2 — Logistic regression + GD variants
- **Why:** extends linear regression to classification. Sigmoid + BCE is the output-layer math for every classification NN from Day 15 onward and the BERT classifier head (Day 30). The BCE-gradient derivation is asked in nearly every junior DS screen per the June 2026 audit §3.4.
- **Subtopics:** sigmoid σ(z) = 1/(1+e⁻ᶻ) and its logit inverse; log-odds interpretation of linear outputs; binary cross-entropy BCE(y,p) = -y·log(p) - (1-y)·log(1-p); why BCE not MSE for classification (MSE non-convex under σ; vanishing gradients near saturation); GD variants — batch (all data per step, smooth but slow) vs SGD (one sample, noisy but online) vs mini-batch (typical 32–256, balances both); learning-rate schedules (constant, step decay, cosine annealing, warmup).
- **From-scratch exercise:** SMS-spam classifier on the SMS Spam Collection (5,572 messages via Kaggle CSV or `fetch_openml('SMS_Spam_Collection')`). NumPy: sigmoid + BCE + mini-batch SGD from scratch. Overlay 3 loss curves (batch / SGD / mini-batch=32) on one figure — mini-batch should be smoothest. Compare test AUC against `sklearn.LogisticRegression`.
- **Defensibility check:** (1) derive `∂BCE/∂w` — start from BCE, chain through σ, arrive at `xᵀ(σ(Xw) - y)`; (2) why is BCE convex under sigmoid but MSE isn't; (3) SGD vs batch vs mini-batch — one sentence trade-off each (compute cost + gradient noise + convergence stability); (4) what happens if η is 10× too large (loss diverges — overshoots minimum in every step).
- **Gotchas:** numerical overflow in sigmoid for large negative z — use `scipy.special.expit` or the log-sum-exp trick; forgetting to shuffle between epochs — model overfits to sample order; feature-scale mismatch — SGD takes forever or diverges.
- **Interview angle:** "Derive the logistic-regression gradient on the whiteboard" (BCE + chain through σ); "Why prefer BCE over MSE for classification?" (convex + non-saturating gradients under σ); "SGD vs batch — when each?" (SGD for streaming / memory-limited; batch when data fits and you want smooth convergence).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_02_logistic_regression.md`

#### Day 3 — Decision trees + Random Forests
- **Why:** first non-parametric model — no gradients, no smoothness assumptions. Underpins XGBoost (Day 5) which is Credit_Scorer's champion. Tree-based feature importance is a defending-Credit_Scorer necessity when interviewer asks "why did XGBoost pick this feature?"
- **Subtopics:** decision tree learning (greedy CART); impurity measures — entropy `H = -Σp·log₂p` vs Gini `G = 1 - Σp²`; information gain = parent impurity − weighted child impurity; overfitting via depth (unpruned trees memorise); pruning knobs (`max_depth`, `min_samples_leaf`, cost-complexity); bagging = bootstrap sampling + averaging; Random Forest = bagging + random feature subsets per split; out-of-bag (OOB) error as free validation; feature importance via mean decrease in impurity (fast, biased for correlated features) vs permutation importance (slow, unbiased).
- **From-scratch exercise:** Titanic survival (`sklearn.datasets.fetch_openml('titanic')` — Sex, Age, Pclass, Fare, Embarked). Fit `RandomForestClassifier(n_estimators=100, oob_score=True)`. On paper: hand-compute Gini impurity for the root's candidate split on Sex (survival rates ~74% F vs ~19% M). Plot `.feature_importances_`. Compare OOB score to a 80/20 held-out split — should agree within ±0.02.
- **Defensibility check:** (1) whiteboard Gini `G = 1 - Σp²` for a 3-class distribution [0.5, 0.3, 0.2]; (2) why doesn't gradient descent work on trees (loss isn't differentiable in split-point choice — splits are discrete); (3) how does RF reduce variance vs a single deep tree (averaging N ≈-independent predictors); (4) when does Gini differ meaningfully from entropy (rarely — Gini is 2× faster; slightly favours balanced splits).
- **Gotchas:** `.feature_importances_` on correlated features splits importance between them, understating both — use permutation importance for correlated data; forgetting `random_state` — different runs give different orderings; deep trees (>15) still overfit even inside bagging.
- **Interview angle:** "Entropy vs Gini — when does the choice matter?" (rarely; Gini faster; pick either); "What's OOB error and why is it free?" (bootstrap leaves ~37% out per tree — that's a free per-tree validation set); "How does RF handle high-cardinality categorical features?" (target encoding usually; RF's split search can also handle ordinal codes reasonably).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_03_trees_and_forests.md`

#### Day 4 — MATH DAY · Gradient descent deep dive 🧠
- **Why:** THE unlock day of Month 1. Every NN from Day 15 onward is gradient descent at scale — backprop (Day 17), Adam (Day 18), transformer training (Day 27) all rest on today. Single most-tested topic in junior-DS technical screens per audit §3.4.
- **Subtopics:** update rule `θₜ₊₁ = θₜ - η·∇f(θₜ)`; convex vs non-convex losses (convex has unique min; non-convex has many locals — NN losses); Lipschitz constant L of ∇f and the convergence condition `η < 2/L`; momentum intuition — accumulate past gradients as velocity, beats vanilla GD in ravine-shaped losses; the geometric picture (steepest descent = perpendicular to level curves); Taylor first-order approximation as the origin of the update rule.
- **From-scratch exercise:** on paper first — for `f(x) = x² − 4x + 5` with `x₀=0, η=0.1`, compute `∇f = 2x − 4`, run 10 iterations by hand, verify convergence to `x* = 2`. Then NumPy sweep `η ∈ {0.01, 0.1, 1.0, 2.0}`; plot 4 trajectories on one figure (slow-decay / good convergence / boundary oscillation / divergence). For this f, `L = 2` so critical `η = 2/L = 1.0` — verify.
- **Defensibility check:** (1) derive the update rule from `f(θ + Δθ) ≈ f(θ) + Δθᵀ∇f`, argmin over unit Δθ direction; (2) what happens when `η > 2/L` (divergence — draw the "overshoot" picture on whiteboard); (3) why does momentum accelerate ravine-shaped losses (dampens perpendicular oscillation, accumulates along the axis); (4) local vs global minima in NN losses (non-convex; many locals; SGD noise typically escapes them; global min not required).
- **Gotchas:** computing `∇f` as x instead of 2x for `f = x²` — factor-of-2 propagates; picking η "by feel" rather than by the ratio to L; forgetting the negative sign in the update (moves away from the minimum).
- **Interview angle:** "Derive GD from first principles" (Taylor + steepest descent); "What determines the maximum stable learning rate?" (Lipschitz L of ∇f; `η < 2/L`); "Why momentum?" (accelerates in curved basins, dampens perpendicular oscillation).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_04_gradient_descent.md`

#### Day 5 — Boosting + XGBoost
- **Why:** XGBoost is Credit_Scorer's champion model (test AUC 0.766, Brier 0.076 per audit §7.2). Every Credit_Scorer interview question routes through today. The boosting intuition also generalises to LightGBM, CatBoost. Understanding boosting = understanding the anchor project.
- **Subtopics:** boosting intuition (sequentially fit weak learners to residuals of the previous ensemble; each tree corrects prior mistakes); XGBoost hyperparameters — `n_estimators`, `max_depth` (typically 3–8), `learning_rate` (η ≈ 0.05–0.3), `subsample` (row sampling), `colsample_bytree` (column sampling per tree), `reg_alpha` (L1), `reg_lambda` (L2); early stopping on validation loss to prevent overfitting; SHAP (Shapley values from game theory — each feature's marginal contribution to a prediction); global (feature importance) vs local (per-instance) interpretability.
- **From-scratch exercise:** UCI Adult income prediction (`fetch_openml('adult')` — 48,842 rows, binary classification). Train `xgboost.XGBClassifier(n_estimators=1000, learning_rate=0.1, early_stopping_rounds=50)` on 80/10/10 split. Add SHAP: `shap.TreeExplainer(model).shap_values(X_test)` — summary plot. Compare test AUC to a RandomForest baseline (RF usually loses by 0.01–0.03).
- **Defensibility check:** (1) whiteboard bagging vs boosting — bagging reduces variance (parallel independent trees, averaged), boosting reduces bias (sequential correction); (2) why does early stopping work (validation loss stops improving before training loss — that's where overfitting begins); (3) SHAP `TreeExplainer` vs `KernelExplainer` (Tree: exact + fast for tree models; Kernel: model-agnostic + slow); (4) how does XGBoost handle missing values (learns a default direction per split at training — no imputation needed).
- **Gotchas:** `n_estimators=1000` without early stopping = severe overfitting; `learning_rate=1.0` = same problem in a different shape; SHAP summary plot ordering can mislead with correlated features — use SHAP interaction values or drop-column importance for the follow-up.
- **Interview angle:** "Bagging vs boosting — one sentence each" (bagging averages independent models; boosting sequentially corrects errors); "What does XGBoost's `learning_rate` control?" (weight of each new tree in the sum — lower rate + more trees = smoother fit); "How does SHAP work?" (weighted average of a feature's marginal contribution across all possible feature orderings — Shapley values from cooperative game theory).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_05_xgboost.md`

#### Day 6 — Classification metrics
- **Why:** Credit_Scorer reports test AUC 0.766 and Brier 0.076 (audit §7.2) — you must be able to defend *why those numbers, why on that split, and why that threshold*. Metric-choice questions are the second-most-asked topic in junior DS screens after gradient derivations.
- **Subtopics:** confusion matrix (TP/FP/TN/FN → precision = TP/(TP+FP), recall = TP/(TP+FN), F1 = 2PR/(P+R)); ROC curve (TPR vs FPR across thresholds) and AUC as `P(score₊ > score₋)`; PR curve (precision vs recall) and average precision; class-imbalance handling (`class_weight='balanced'`, resampling — SMOTE for tabular, careful with leakage); calibration (reliability diagram, Brier score, Platt vs isotonic — Credit_Scorer uses Platt); stratified k-fold vs plain k-fold (stratified preserves class ratio per fold — mandatory when minority class < 20%).
- **From-scratch exercise:** on the Day 5 XGBoost + Adult income model: (1) compute confusion matrix + precision/recall/F1 at threshold sweep 0.05 → 0.95 in 0.05 steps; (2) plot ROC and PR curves side-by-side; (3) fit Platt calibration (`CalibratedClassifierCV(method='sigmoid', cv=5)`) and plot reliability diagram before/after; (4) pick an operating point defensibly — e.g., "recall ≥ 0.80 at max precision" — and justify with the cost matrix.
- **Defensibility check:** (1) when does ROC-AUC lie? (severe imbalance — AUC stays flat while PR-AUC collapses; e.g., 1% positives, a model that ranks all negatives first still gets 0.5 AUC but ~0 average precision); (2) derive that AUC equals the probability a random positive scores higher than a random negative; (3) why is Brier score better than log-loss for comparing calibrated models (Brier is a proper scoring rule; log-loss punishes confident wrong predictions infinitely); (4) when is F1 misleading (assumes precision and recall are equally costly — rarely true in production).
- **Gotchas:** using accuracy on 95/5 imbalanced data (a model that predicts "all negative" scores 0.95); optimising for AUC and reporting F1 (different operating points — always report both threshold-independent and threshold-specific); leakage in SMOTE — must apply *inside* the CV loop, never before; unstratified k-fold on rare-class data — some folds may have zero positives.
- **Interview angle:** "When would you use PR-AUC over ROC-AUC?" (when the positive class is rare and you care about precision); "Your model has AUC 0.85 but the business complains predictions look overconfident — what's happening and how do you fix it?" (miscalibration; use Platt or isotonic); "Explain Brier score in one sentence" (mean squared error between predicted probability and 0/1 outcome — a proper scoring rule that penalises both discrimination and calibration).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_06_classification_metrics.md`

#### Day 7 — Sunday review
- **Task:** fill the weekly review block in [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md) §Sunday Weekly Review. Sum hours vs 27h floor. Mood/energy trend. Adjust Week 2 scope if needed. Log defensibility misses.
- **Rest** if on target. Do NOT push through Yellow-down.

---

### Week 2 · Jul 21–27 · Preprocessing + serving

#### Day 8 — Feature engineering + preprocessing (merged — MSc-review pace)
- **Why:** Kaggle-grandmaster consensus and every senior DS interview loop: "feature engineering beats model choice for tabular." Credit_Scorer's XGBoost lift over a linear baseline is 70% features, 30% model. Also the topic where MSc grads leak on interviews — `fit_transform` on the full dataset before splitting is the classic disqualifier.
- **Subtopics:** encoding categoricals (one-hot vs target vs ordinal vs frequency; when each fails); interactions (multiplicative, ratio, polynomial) + log/box-cox for skewed distributions; missingness taxonomy — MCAR (Missing Completely At Random, no bias), MAR (Missing At Random given observed), MNAR (Missing Not At Random — bias baked in, hardest); imputation strategies (mean/median, KNN, iterative/MICE, indicator flags); scalers — StandardScaler (mean=0, std=1; fails on outliers), MinMaxScaler (0–1; also outlier-sensitive), RobustScaler (median + IQR; outlier-safe); leakage-safe `sklearn.Pipeline` (`ColumnTransformer` + `Pipeline` — fit once on train, transform on test).
- **From-scratch exercise:** on Adult income: (1) engineer 3 features that lift XGBoost AUC by ≥0.01 vs Day 5 baseline (e.g., `capital_gain > 0` binary, `hours_per_week × education_num`, log of `fnlwgt`) — track each in MLflow with the delta; (2) corrupt 20% of the `age` column to NaN and compare drop-row / mean-impute / KNN-impute / iterative-impute, all inside a leakage-safe Pipeline; (3) show the leakage bug explicitly — fit `StandardScaler` on the full dataset before splitting, compare vs correct pipeline, quantify the AUC inflation.
- **Defensibility check:** (1) why does one-hot encoding sometimes hurt tree models? (high cardinality → very sparse splits → each dummy carries little signal per split; tree can't reconstruct the "any of these" idea); (2) what's the failure mode when you scale train and test separately? (test distribution differs → inference-time inputs land outside train range → model output degrades silently); (3) when is target encoding dangerous? (leakage if you use test-fold statistics; must fold-out target encoding); (4) MAR vs MNAR — give one concrete example of each in tabular data.
- **Gotchas:** calling `fit_transform` on train + test concatenated (the classic MSc mistake — inflates test-set metrics); target-encoding without a cross-fitted mean (leaks target into features); one-hot on a 10K-category column (memory blowup — use hashing or embeddings); forgetting `handle_unknown='ignore'` in `OneHotEncoder` (breaks on unseen categories at inference).
- **Interview angle:** "Walk me through how you'd handle 30% missing data in a critical feature" (taxonomy — first ask MCAR/MAR/MNAR, then choose imputation + indicator flag); "Explain leakage in one sentence and give an example" (any information from val/test influencing train — most commonly, fitting a scaler on all data before splitting); "One-hot vs target encoding for a 500-category feature — which and why?" (target with cross-fitting; one-hot explodes dimensionality).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_08_features_preprocessing.md`

#### Day 9 — Postgres depth 🔧 (backend-interview patch, v1.3)
- **Why:** the v1.3 backend-interview patch — Backend Engineer (Variant B safety net) is your salary-floor archetype. Audit §4.3 flags Postgres depth as the #1 filter that eliminates AI-heavy candidates from backend loops. AlloyNext runs Postgres in production (111 routes, 34 migrations) so every question maps to your own code.
- **Subtopics:** B-tree indexes (when they're used, when they're ignored — leading column, LIKE with prefix only, function calls kill index use); composite + partial indexes (`CREATE INDEX ... WHERE status='active'`); reading `EXPLAIN (ANALYZE, BUFFERS)` output — Seq Scan vs Index Scan vs Bitmap Heap Scan, cost estimates vs actual timing; transaction isolation levels — Read Committed (default; permits non-repeatable read + phantom read), Repeatable Read (blocks non-repeatable), Serializable (blocks all anomalies via SSI); MVCC internals (tuple visibility, VACUUM); connection-pooling math — pool size = `((core_count × 2) + effective_spindle_count)` (PgBouncer rule) vs Cloud Run's per-instance ceiling; N+1 queries + how ORMs cause them (`select_related` / `joinedload`).
- **From-scratch exercise:** against AlloyNext's own Postgres (read-only): (1) pick 3 real queries from `src/api/`, run `EXPLAIN (ANALYZE, BUFFERS)` before adding an index vs after — capture the timing delta; (2) reproduce a non-repeatable read with two `psql` sessions and screenshot the transcript; (3) compute the right PgBouncer pool size for AlloyNext's Cloud Run service given its concurrency setting; (4) find one N+1 pattern in the codebase (if any) and describe the fix without editing (audit rule: read-only from 10Weeks).
- **Defensibility check:** (1) whiteboard why a B-tree index doesn't help `WHERE lower(email) = …` (functional expression → planner can't use index unless it's an expression index `CREATE INDEX ON users (lower(email))`); (2) state Postgres's default isolation level (Read Committed) and the anomalies it permits (non-repeatable read + phantom read + write skew); (3) when do you *want* Serializable (money movement, inventory, anything with a "check-then-act" pattern); (4) MVCC in one sentence — how does a long-running transaction cause table bloat? (holds a snapshot → VACUUM can't reclaim old row versions → table grows).
- **Gotchas:** implicit type coercion breaks indexes (`WHERE id = '123'` where id is int); indexing every column (write amplification + planner confusion); `SELECT *` in production (extra I/O, breaks index-only scans); running `VACUUM FULL` in production (takes exclusive lock — table unusable); pool size = workers × 2 (naive rule that starves Postgres of memory).
- **Interview angle:** "Walk me through what happens when I run `SELECT ... FROM users WHERE email = 'x'`" (parser → planner → executor → index scan or seq scan → tuple visibility check under MVCC); "Your API is 3 seconds p99 on a query that runs in 5ms in psql — where's the time?" (network round-trips, connection acquisition, ORM overhead, serialisation); "What isolation level would you pick for a financial transfer and why?" (Serializable or Repeatable Read + explicit SELECT FOR UPDATE — must prevent lost updates and write skew).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_09_postgres_depth.md`

#### Day 10 — Clustering + PCA
- **Why:** unsupervised methods are the "reality check" of ML — no labels, no metric to hide behind. PCA is the linear-algebra bedrock for embeddings (Day 22), attention geometry (Day 23), and the visualisations you'll put in the GraphRAG blog post (Wk 13). k-means and DBSCAN come up in every EDA task and in "how would you segment users?" screens.
- **Subtopics:** k-means / Lloyd's algorithm (init → assign → update → repeat until convergence); k-means++ initialization (spread seeds inversely proportional to distance from existing centroids); elbow method (plot within-cluster SSE vs k, find the "kink") vs silhouette score (mean of (b-a)/max(a,b) per point — ranges [-1, 1]); DBSCAN (density-based; `eps` + `min_samples`; handles noise + non-convex clusters); hierarchical clustering (agglomerative + dendrogram, Ward/complete/single linkage); PCA math — covariance matrix `C = XᵀX/(n-1)`, eigendecomposition `C = VΛVᵀ`, top-k eigenvectors as principal components; explained variance ratio.
- **From-scratch exercise:** (1) implement k-means from scratch in NumPy — with k-means++ init — on Old Faithful (2D, easy to plot); (2) compare vs `sklearn.cluster.KMeans` — should match centroids to 3 decimals given same seed; (3) run PCA on MNIST (60K × 784) reducing to 50 dims first, then 2 dims for visualisation — colour by digit class; (4) elbow + silhouette on your k-means; (5) DBSCAN on the same 2D projection, compare labels.
- **Defensibility check:** (1) derive PCA as maximizing variance — set up the Lagrangian `max wᵀCw subject to wᵀw = 1`, solve to get `Cw = λw` (eigenvector equation); (2) why is scaling before PCA essential (features with larger scale dominate the covariance matrix — PCA finds "high-variance in units" not "high-variance in signal"); (3) k-means fails on what shapes (non-convex — spirals, moons — because Euclidean distance to centroid assumes spherical clusters); (4) DBSCAN vs k-means — one sentence trade-off (k-means needs k, assumes convex; DBSCAN handles noise + arbitrary shape but needs `eps` tuning + fails on varying densities).
- **Gotchas:** k-means without k-means++ (random init → local minima → run `n_init=10` and take the best); forgetting to scale before PCA (categorical dummies dominate); PCA on a wide-then-tall matrix (should transpose or use randomised SVD); silhouette score is O(n²) — impossible on >100K points, sub-sample.
- **Interview angle:** "How do you pick k for k-means?" (elbow + silhouette + domain knowledge; no single right answer); "PCA vs t-SNE vs UMAP — one sentence each" (PCA: linear, fast, preserves global variance; t-SNE: non-linear, preserves local neighbourhoods, no global meaning; UMAP: non-linear, preserves both, faster than t-SNE); "You cluster users with k-means, elbow suggests k=5, business wants 20 segments — what do you do?" (either hierarchical to get a tree the business can prune, or GMM for probabilistic assignments).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_10_clustering_pca.md`

#### Day 11 — Cross-validation + regularization
- **Why:** the two disciplines that separate "trained a model" from "trained a model that generalises." Every interview will probe both. Credit_Scorer's XGBoost uses early stopping (a form of regularisation) + stratified k-fold — you must be able to defend both choices. L1/L2 derivations are Day-1 questions in fintech / risk-scoring loops.
- **Subtopics:** k-fold (mean + std of val metric across folds), stratified k-fold (preserves class ratio — mandatory for imbalanced), time-series splits (`TimeSeriesSplit` — expanding or rolling window, no future leakage), group k-fold (when rows are correlated by group, e.g., same patient); L2 (ridge) as `min ||y − Xθ||² + λ||θ||²` → closed form `θ = (XᵀX + λI)⁻¹Xᵀy`; L1 (lasso) as `min ||y − Xθ||² + λ||θ||₁` → no closed form, solved via coordinate descent or LARS; ElasticNet (`αL1 + (1-α)L2`) for correlated features; geometric intuition — L2 shrinks all coefficients smoothly, L1's diamond-shaped constraint region has corners on axes → optimal solution often lands exactly on a corner → coefficient = 0 exactly.
- **From-scratch exercise:** (1) implement ridge regression from scratch — `θ = np.linalg.solve(XᵀX + λ*I, Xᵀy)` — on California Housing (Day 1); (2) plot coefficient paths for `λ ∈ {0.01, 0.1, 1, 10, 100, 1000}` — all coefs shrink toward zero, none reach zero; (3) fit `sklearn.linear_model.Lasso` on the same, plot its paths — several coefs snap exactly to zero at moderate λ; (4) 5-fold stratified CV on Adult income with a `Pipeline` — report mean±std AUC; (5) show a leakage bug — apply `StandardScaler().fit_transform(X_full)` before CV vs inside the Pipeline — quantify the difference.
- **Defensibility check:** (1) derive why L1 gives sparse solutions and L2 does not — draw the loss ellipses + L1 diamond vs L2 circle constraint region on paper, show the intersection lands on a corner (axis) for L1 more often; (2) derive ridge closed form from `∂(||y − Xθ||² + λ||θ||²)/∂θ = 0`; (3) k-fold vs stratified k-fold — one-sentence "when each fails" (plain k-fold on imbalanced data → some folds have zero positives → NaN metrics); (4) why does cross-validation over-estimate generalisation error compared to a held-out test set (each fold's val is smaller than the full test set → higher variance in metric estimate).
- **Gotchas:** shuffling before time-series split (leaks future into past — model looks great, fails in production); computing CV metric as `mean` without `std` (a 0.82 mean ± 0.15 std is a very different model from 0.82 ± 0.01); LASSO with highly correlated features picks one arbitrarily (use ElasticNet or grouped variants); forgetting `random_state` in KFold (non-reproducible).
- **Interview angle:** "L1 vs L2 — when would you use each?" (L1 for feature selection / sparsity; L2 for pure shrinkage / when all features matter; ElasticNet when correlated); "Your 5-fold CV gives 0.85 AUC, held-out test gives 0.72 — what happened?" (leakage in preprocessing, temporal drift, or CV folds don't reflect test distribution); "Derive ridge on the whiteboard" (start from penalised loss, differentiate, solve).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_11_regularization.md`

#### Day 12 — MLflow + experiment tracking
- **Why:** AlloyMLFlow's calibration-doc label references MLflow explicitly — you already have it in your portfolio's name, you'd better know it cold. Also the tool most-mentioned in MLE JD requirements after "Python" and "scikit-learn." Manual tracking is the #1 reproducibility failure MLEs get grilled on: "walk me through how you'd reproduce a 6-month-old model's results."
- **Subtopics:** MLflow tracking API (`mlflow.log_param`, `log_metric`, `log_artifact`, `log_model`); autologging for XGBoost/PyTorch/sklearn; runs vs experiments (experiment = folder, run = execution); `mlflow.set_tag()` conventions (git commit SHA, data version, author, environment); model registry (`mlflow models register`, stage transitions Staging → Production → Archived); MLflow projects (declarative `MLproject` YAML for reproducible runs); UI comparison (parallel coordinates, scatter, run-vs-run diff); backend stores (local file / SQLite / Postgres for teams).
- **From-scratch exercise:** (1) wrap Day 5 XGBoost in `mlflow.start_run()`; log params, metrics, and the SHAP summary plot as an artifact; (2) sweep 10 hyperparameter combos (`learning_rate ∈ {0.01, 0.1, 0.3}`, `max_depth ∈ {3, 6, 9}`) and log each as a separate run under one experiment; (3) tag each run with the git commit SHA (`subprocess.check_output(['git', 'rev-parse', 'HEAD'])`); (4) open the MLflow UI (`mlflow ui`) and use parallel coordinates to identify which params matter; (5) register the best run's model — transition to "Staging" via the API.
- **Defensibility check:** (1) why is manual tracking (spreadsheets, filenames) a reliability failure at 20+ experiments (human error rate compounds → wrong metric attributed to wrong config → decisions on false data); (2) what's the minimum you need to reproduce a run 6 months later (code SHA + data SHA + env spec + params + seed); (3) autologging vs manual `log_param` — one trade-off (autolog is safe default but logs everything including junk; manual gives clean runs but risks omissions); (4) why register a model instead of just saving the artifact (registry gives you stages, aliases, and a promotion audit trail).
- **Gotchas:** logging inside a training loop instead of once per run (creates 1000-metric graphs, unreadable — use `mlflow.log_metric('loss', v, step=epoch)` correctly); forgetting to log the data version (irreproducible if data changes); autologging XGBoost + logging manually → double-logged params; using local file store in a team (races on the file lock → corrupted metadata).
- **Interview angle:** "Walk me through how you'd reproduce your top model from six months ago" (code SHA + data version + env spec + registry stage lookup); "MLflow vs Weights & Biases — one difference?" (MLflow: OSS, self-host, model registry built-in; W&B: SaaS, richer viz, better collaboration); "How do you decide when to promote a model from Staging to Production?" (offline metric threshold + shadow inference + business-KPI holdout — not just "the number went up").
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_12_mlflow.md`

#### Day 13 — FastAPI + serving
- **Why:** AlloyNext exposes 111 FastAPI routes in production; Credit_Scorer serves via FastAPI on Cloud Run — you can literally walk into an interview and pull up production code. FastAPI is the #1 Python-serving framework in 2026 UK JDs (Backend + MLE tracks). Wk 14 apps deploy uses this stack — today is where you build the muscle.
- **Subtopics:** FastAPI routing (path + query params, path validation); Pydantic v2 request/response schemas (`BaseModel`, `field_validator`, `model_config`); dependency injection (`Depends()` for DB sessions, auth, config); `async def` vs `def` endpoints (async when I/O-bound, sync when CPU-bound); Uvicorn (ASGI server, workers, `--reload` in dev only); request logging middleware; auto-generated OpenAPI docs at `/docs`; error handling (`HTTPException`, exception handlers, `RequestValidationError`); response models to hide internals.
- **From-scratch exercise:** (1) wrap Day 5 XGBoost in a FastAPI `/predict` endpoint — Pydantic request schema for the 14 Adult features, response schema with prediction + probability; (2) add input validation (age > 0, hours_per_week ≤ 100) via `field_validator`; (3) middleware that logs `{method, path, status, latency_ms}` per request; (4) test with `curl -X POST` on 3 valid + 2 invalid payloads — verify 422 responses have readable error messages; (5) compare Uvicorn single-worker vs 4-worker throughput with `hey -n 1000 -c 10`; (6) study one AlloyNext route from `src/api/` and describe the middleware/DI pattern in a 3-line comment (read-only from 10Weeks).
- **Defensibility check:** (1) why async endpoints don't help a CPU-bound model (event loop is single-threaded — a blocking CPU call halts every concurrent request); when do they help (I/O-bound: DB queries, HTTP calls to LLM APIs, S3 reads); (2) how does Pydantic differ from `dataclass` (Pydantic validates at construction, coerces types, integrates with OpenAPI); (3) walk through what happens when a request hits `POST /predict` (Uvicorn accepts → FastAPI routes → dependency resolution → Pydantic validates → handler runs → response serialised → returned); (4) how do you handle a slow model call in an async endpoint (`run_in_executor` to move to threadpool, or make the whole endpoint sync + let workers handle concurrency).
- **Gotchas:** `async def` + a blocking `time.sleep(1)` inside (freezes all traffic — must use `asyncio.sleep`); returning a huge object without a `response_model` (leaks internals + no OpenAPI schema); Pydantic v1 vs v2 syntax mixups (v2: `model_config = ConfigDict(...)`, `field_validator`; v1: `class Config`, `@validator`); `--reload` in production (memory leaks over time — dev only); no rate limiting (one bad actor DOSes the model).
- **Interview angle:** "Explain the request/response cycle in FastAPI" (Uvicorn → ASGI → FastAPI router → DI → Pydantic validate → handler → serialise); "When would you use `async def` vs `def` for a model endpoint?" (async for I/O; sync + more workers for CPU); "How do you serve a PyTorch model with FastAPI — what are the failure modes?" (thread safety, GPU contention, cold-start latency; pattern: load once at startup with `lifespan`, use `torch.no_grad()`, batch requests if throughput matters).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_13_fastapi.md`

#### Day 14 — Sunday review + churn API deploy
- **Task:** build a churn-prediction dataset (e.g. Telco dataset). Train a model. Wrap in FastAPI. Deploy to the EC2 instance you set up in Week 1. Test with `curl` from your laptop. Log the URL in `_log.md`.
- **Weekly review** per §Sunday Weekly Review.

---

### Week 3 · Jul 28–Aug 3 · Neural networks + Backprop

#### Day 15 — Neural network foundations
- **Why:** the bridge from classical ML → deep learning. Everything from Day 17 backprop through the transformer stack (Days 22-27) starts here. If you can't defend activations + vanishing gradient on the whiteboard, every LLM interview stalls at the "explain your model" step.
- **Subtopics:** perceptron (McCulloch–Pitts) as `y = f(wᵀx + b)`; XOR is not linearly separable → need hidden layer → 2-layer NN can represent XOR; universal approximation theorem intuition (2-layer NN with enough hidden units can approximate any continuous function on a compact set — but "enough" can mean exponential); activation functions — sigmoid (σ(z) = 1/(1+e⁻ᶻ), saturates at 0/1, derivative max 0.25), tanh (rescaled sigmoid, saturates at ±1, zero-centred), ReLU (max(0,z), no saturation for positive, "dying ReLU" for negative), GELU (`z·Φ(z)`, smooth ReLU-like, standard in transformers), Swish/SiLU (`z·σ(z)`); vanishing gradient (product of derivatives < 1 shrinks toward zero across many layers → early layers stop learning); exploding gradient (product > 1 → NaNs).
- **From-scratch exercise:** (1) implement a 2-layer NN in NumPy for MNIST — `input(784) → hidden(64, ReLU) → output(10, softmax)`; (2) forward pass only today: init weights small-random, one-hot the labels, compute logits + softmax + cross-entropy; (3) test on 100 samples — accuracy will be ~10% (random) since no training yet; (4) plot activation histograms per layer for 3 activations (sigmoid vs tanh vs ReLU) on the same forward pass — visualise saturation (sigmoid clusters near 0/1; ReLU has a spike at 0).
- **Defensibility check:** (1) why does sigmoid saturate — derive `σ'(z) = σ(z)(1 − σ(z))`, max value 0.25 at z=0, approaches 0 as |z| grows; (2) what does saturation do to gradients in early layers (product of small derivatives → early-layer gradient → 0 → weights don't update); (3) why does ReLU help — non-saturating for positive z, derivative is 0 or 1, no vanishing; (4) what's the "dying ReLU" problem and how do you fix it (neurons stuck at negative pre-activation → always output 0 → never update; fix with LeakyReLU or careful init/lr); (5) sketch the XOR truth table and show why a single perceptron can't solve it.
- **Gotchas:** using sigmoid in hidden layers of deep nets (vanishing gradient — historical lesson from ~1990s); ReLU with too-large init or lr → dying ReLU; not zero-centring inputs (slows convergence); softmax overflow — subtract max before exp (`softmax(z - z.max())`).
- **Interview angle:** "Why did the field switch from sigmoid/tanh to ReLU?" (vanishing gradient + faster compute — no exponential); "Explain the vanishing gradient problem in one sentence" (product of activation derivatives < 1 shrinks the gradient toward zero across many layers, so early layers stop learning); "GELU vs ReLU — why do transformers use GELU?" (smooth + non-monotonic near zero → empirically better on language tasks; smoothness also gives cleaner gradients).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_15_nn_foundations.md`

#### Day 16 — Matrix calculus for NNs
- **Why:** the language backprop is written in. Miss this and Day 17 is a wall of confusing indices. Also the single most common "gotcha" in interviews for PyTorch/JAX roles: "why does `.matmul` fail with shape (32, 10) @ (10,)?" — because you don't know your dimensions cold.
- **Subtopics:** Jacobian matrices — `∂y/∂x` for `y ∈ ℝᵐ, x ∈ ℝⁿ` has shape (m, n); gradient as `∇f = (∂f/∂x)ᵀ` for scalar-valued f; chain rule in matrix form — `∂L/∂x = (∂y/∂x)ᵀ · ∂L/∂y` (note the transpose; some texts use different layout — pick "denominator layout" and stay consistent); dimension analysis as a debugging tool — "shape of gradient == shape of parameter"; batch dimension conventions — most NN libraries put batch first `(B, D)`, so `y = XW + b` with X shape `(B, D_in)`, W shape `(D_in, D_out)`, y shape `(B, D_out)`; broadcasting bias `b` across batch; sum reduction when broadcasting is present in the gradient.
- **From-scratch exercise:** (1) on paper, derive the shapes of `∂L/∂W`, `∂L/∂b`, `∂L/∂X` for a batched linear layer `Y = XW + b` where X:(B,D_in), W:(D_in,D_out), b:(D_out,) — you should get `∂L/∂W = Xᵀ (∂L/∂Y)` shape (D_in, D_out); `∂L/∂b = sum over batch of ∂L/∂Y` shape (D_out,); `∂L/∂X = (∂L/∂Y) Wᵀ` shape (B, D_in); (2) implement all three in NumPy with B=4, D_in=3, D_out=2; (3) verify with numerical gradient checking — perturb each entry by ε=1e-5, `(f(θ+ε) − f(θ−ε))/(2ε)` should match your analytical gradient to ~6 decimals.
- **Defensibility check:** (1) why is `∂L/∂W = Xᵀ (∂L/∂Y)` and not `(∂L/∂Y) X` — pure dimension analysis: W is (D_in, D_out), so the gradient must be (D_in, D_out); Xᵀ is (D_in, B), (∂L/∂Y) is (B, D_out) → matmul gives (D_in, D_out); (2) why does `∂L/∂b` sum over the batch dimension — b is broadcast across B rows, so the gradient of the loss w.r.t. b accumulates all B contributions; (3) if you forget the transpose in the update, what happens (shape error at best; silently wrong training at worst if shapes happen to align).
- **Gotchas:** dimension-first layout confusion (some old textbooks use "numerator layout" — Jacobian shape (n, m) not (m, n)); forgetting the batch-sum for bias gradient (bias never updates, or updates with wrong magnitude); assuming `X @ W` == `W @ X` (matmul is not commutative — always dimension-check both operands); numerical gradient check ε too small (float noise dominates) or too large (Taylor error).
- **Interview angle:** "What's the shape of the gradient of the loss w.r.t. W in a linear layer with batch size B?" (same as W); "Explain why bias gradient sums over the batch dimension" (bias is broadcast across the batch — gradient must accumulate); "Walk me through the shapes in `y = Wx + b` for a batch — every dimension" (X:(B,D_in), W:(D_in,D_out), b:(D_out,), Y:(B,D_out)).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_16_matrix_calculus.md`

#### Day 17 — MATH DAY · Backprop from scratch 🧠
- **Why:** THE unlock day of Month 1 for deep learning. Every NN from here (Days 18-27) is backprop-through-a-different-shape. The whiteboard-backprop question appears in ~60% of junior ML interview loops (audit §3.4). If you can do this closed-laptop, you defend every subsequent day's project.
- **Subtopics:** chain rule on a computational graph (nodes = ops, edges = tensors); forward pass caches intermediate activations for reuse in backward; backward pass = reverse topological traversal, multiplying local Jacobians; automatic differentiation vs symbolic vs numerical — autograd builds the graph dynamically at runtime; for a 2-layer NN with cross-entropy loss on softmax output, the beautiful result: `∂L/∂z_output = ŷ − y` (one-hot target); layer-by-layer backward — softmax + CE → ReLU → linear → ReLU → linear → input.
- **From-scratch exercise:** (1) on paper first — hand-derive the full backward pass for a 2-layer NN: `X → Linear1 → ReLU → Linear2 → Softmax → CE`; write out `∂L/∂W2`, `∂L/∂b2`, `∂L/∂W1`, `∂L/∂b1` with dimension annotations; (2) implement in NumPy, extending the Day 15 forward pass with backward; (3) gradient checking — for each of the 4 parameter tensors, pick 5 random entries, perturb by ε=1e-5, `(L(θ+ε) − L(θ−ε))/(2ε)` should match your analytical grad to ~6 decimals; (4) actually train it on MNIST for 5 epochs with lr=0.01 — should hit 95%+ test accuracy; save the loss curve.
- **Defensibility check:** whiteboard the entire backward pass for a 2-layer NN with ReLU + softmax + CE, closed-laptop. Specifically: (1) show `∂L/∂z_out = ŷ − y` (write the softmax + CE algebra that cancels beautifully); (2) derive `∂L/∂W2 = h1ᵀ(ŷ − y)` where h1 is the ReLU-activated hidden; (3) propagate through ReLU — `∂ReLU/∂z = 1 if z > 0 else 0` (a mask); (4) show `∂L/∂W1 = Xᵀ · (mask ⊙ (ŷ − y) W2ᵀ)`; (5) explain gradient checking + why it catches ~all analytical-gradient bugs.
- **Gotchas:** forgetting to cache intermediate activations in forward (can't compute backward without them); using `1/N` for CE gradient (already averaged) vs summing (need to divide); softmax + CE derived separately (numerical issues + more work) vs combined (`softmax_cross_entropy_backward` = `(ŷ − y)/N` in one step); off-by-one in ReLU mask (use z > 0, not z ≥ 0).
- **Interview angle:** "Derive backprop for a 2-layer NN with ReLU on the whiteboard" (the canonical question — this day makes it 20 minutes of confident writing instead of a stall); "Why is softmax + CE combined derivative so clean?" (softmax denominator cancels — write it out); "What's gradient checking and when do you use it?" (numerical verification of analytical gradients during dev; slow (O(params × forward passes)) so run once on small net, then trust autograd).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_17_backprop.md`

#### Day 18 — Initialization + optimizers
- **Subtopics:** why zero init breaks NNs (weight symmetry — all neurons in a layer compute the same output → same gradient → stay identical forever); small-random init failure at depth (activations shrink or explode geometrically); Xavier/Glorot init `Var(W) = 2/(fan_in + fan_out)` for tanh/sigmoid (preserves activation variance); He init `Var(W) = 2/fan_in` for ReLU (accounts for the half killed by ReLU); LeCun init (`1/fan_in`, SELU); vanilla SGD (`θ − η∇L`); momentum (`v ← βv + ∇L; θ − ηv`) accumulates velocity (β ≈ 0.9); Nesterov momentum (evaluate gradient at look-ahead position); Adam (first + second moment estimates with bias correction — `m̂, v̂`, update = `η · m̂/√(v̂ + ε)`); AdamW (decouples weight decay from the gradient step — correct L2 behaviour); when SGD+momentum beats Adam (large-batch training, better generalisation in vision).
- **Why:** initialization is the difference between "training silently diverges" and "hits 95% in 5 epochs." AdamW is the default optimizer in every LLM training script from BERT to Llama — you'll see it in Days 27, 38, 41. Interviewers love the "why does zero init break NNs" question because it separates people who read the paper from people who imported `torch.optim`.
- **From-scratch exercise:** (1) train the Day 17 NN with 3 inits — all zeros, uniform ±0.5, Xavier — plot 3 loss curves on one figure over 5 epochs; zeros stays flat, uniform diverges or overshoots, Xavier trains smoothly; (2) with the winning init, compare SGD lr=0.01, SGD+momentum β=0.9 lr=0.01, Adam lr=1e-3 — same 3-curve plot; (3) show learning-rate sensitivity — train Adam at lr ∈ {1e-2, 1e-3, 1e-4, 1e-5} — plot; (4) implement Adam yourself in NumPy (10 lines) and verify against `torch.optim.Adam` on a small tensor sequence.
- **Defensibility check:** (1) derive why zero-init causes symmetric weights and prevents learning — every neuron in a hidden layer receives the same input, same weight (0), same activation, same gradient → weights update identically forever → no representational diversity; (2) why does Xavier init work for tanh but not ReLU? (Xavier assumes symmetric activation around 0 — ReLU kills half → variance drops by 2, hence He's `2/fan_in`); (3) why does Adam adapt per-parameter? (second-moment estimate `v` divides each param's update by RMS of its own recent gradients → parameters with historically large gradients get smaller effective lr, and vice versa); (4) AdamW vs Adam — what's the fix? (Adam applies L2 by adding to gradient → interacts with the adaptive lr; AdamW decouples weight decay `θ ← θ(1 − λη) − η · m̂/√v̂` → correct decay independent of gradient magnitude).
- **Gotchas:** using Xavier with ReLU (variance drops; use He); Adam with weight decay set via `weight_decay=` when using `torch.optim.Adam` (that's actually L2 → use `AdamW` instead); forgetting bias correction in Adam (first few steps are biased toward zero); LR too high with Adam (loss explodes silently since Adam masks it via adaptive scaling early on).
- **Interview angle:** "Why does zero-init not work for NNs?" (symmetry breaking argument); "AdamW vs Adam — one difference?" (decoupled weight decay); "When would you use SGD+momentum over Adam?" (large-batch vision training, when Adam's implicit regularisation hurts generalisation, or when you need exact convergence guarantees).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_18_optim_init.md`

#### Day 19 — PyTorch fundamentals
- **Why:** PyTorch is the framework for every LLM/CV project in your Wk 5-13 arc (BERT, PEFT, MedGemma, RAG, GraphRAG) and the industry standard as of 2026. The transition from NumPy backprop → PyTorch autograd is the moment you stop implementing gradients and start iterating on architectures. Nearly every ML engineer JD lists PyTorch as required.
- **Subtopics:** `torch.Tensor` vs `numpy.ndarray` (GPU support, autograd, in-place ops); `requires_grad=True` and the computational graph autograd builds dynamically; `nn.Module` — `__init__` for params + `forward` for compute (backward is auto-generated); `nn.Linear`, `nn.ReLU`, `nn.Sequential` (containers); `torch.utils.data.Dataset` (`__len__` + `__getitem__`) and `DataLoader` (batching, shuffling, workers); training loop pattern: forward → loss → `optimizer.zero_grad()` → `loss.backward()` → `optimizer.step()`; eval mode via `model.eval()` + `with torch.no_grad():`; device management (`.to(device)`); saving with `torch.save(model.state_dict())` not the full model.
- **From-scratch exercise:** (1) rewrite the Day 17 2-layer MNIST NN in PyTorch — `nn.Sequential(nn.Linear(784, 64), nn.ReLU(), nn.Linear(64, 10))`; (2) use `torch.utils.data.DataLoader` with batch_size=64, `torchvision.datasets.MNIST` on-disk; (3) train 5 epochs with `torch.optim.SGD(lr=0.01)`; (4) verify loss trajectory matches your NumPy version to ~1e-3 (same seed, same init, same lr); (5) profile one training step with `torch.profiler` — note the CPU vs GPU time; (6) demonstrate the "you forgot `zero_grad`" bug — comment it out, watch gradients accumulate, loss explode.
- **Defensibility check:** (1) explain what `loss.backward()` does internally (walks the graph backwards from `loss`, applies chain rule at each node, accumulates gradients into `.grad` of each leaf tensor); (2) explain `optimizer.step()` (reads `.grad` of each parameter, applies the optimizer's update rule in place — e.g., `p -= lr * p.grad` for SGD); (3) why must you call `optimizer.zero_grad()` (gradients accumulate by default — designed for gradient accumulation across mini-batches — must clear each iteration); (4) `model.eval()` — what does it change? (BatchNorm uses running stats not batch stats; Dropout is a no-op) and why is `torch.no_grad()` still needed on top (eval doesn't disable autograd — no_grad skips the graph build, saving memory + speed).
- **Gotchas:** forgetting `optimizer.zero_grad()` → gradients accumulate (loss explodes or trains "too fast"); using `.numpy()` on a GPU tensor without `.cpu()` first (RuntimeError); training with `model.eval()` still on (Dropout off, BN uses running stats, model underfits); loading weights on wrong device (`torch.load(map_location=)`); using `.detach()` when you meant `.data` (subtle — `.data` bypasses autograd entirely, unsafe); modifying tensors in-place while a graph references them (raises `RuntimeError` at backward).
- **Interview angle:** "Walk me through a PyTorch training loop line by line" (batch → forward → loss → zero_grad → backward → step → metrics); "Difference between `model.eval()` and `torch.no_grad()`?" (eval changes layer behaviour — BN/Dropout; no_grad disables autograd for speed/memory); "You get an OOM error training a model that fits at inference — why?" (activations cached for backward — inference releases them; fixes: gradient checkpointing, mixed precision, smaller batch).
- **Env (2026-07):** PyTorch 2.7+, torchvision 0.22+, Python 3.12+. Prefer `torch.compile(model)` for 20-40% speedup on modern GPUs.
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_19_pytorch.md`

#### Day 20 — Async correctness + load testing 🔧 (backend-interview patch, v1.3; CIFAR-10 moved to Day 45)
- **Why:** the v1.3 backend-interview patch — every backend loop grills on async. AlloyNext runs FastAPI + async endpoints in production; you must be able to defend the async choices in `src/api/`. This is also the topic where AI-heavy candidates get filtered — audit §4.3 flags "async correctness" as the highest-leverage backend concept to master.
- **Subtopics:** asyncio event-loop semantics (single-threaded cooperative scheduler; awaited tasks yield control); blocking-the-loop failure mode (`time.sleep`, CPU-bound work, sync DB calls freeze all concurrent requests); `async def` vs threadpool in FastAPI (async: I/O concurrency on the loop; sync `def` handlers auto-run in threadpool — good escape hatch for CPU/blocking); asyncpg vs psycopg2 (asyncpg is native async, ~3× faster than psycopg2 in async mode); connection pooling under async (never share connections across tasks); backpressure (limit concurrent tasks with `asyncio.Semaphore` to prevent resource exhaustion); load-testing tools — `hey` (simple RPS + latency histogram), `locust` (scripted user behaviour), `wrk` (highest RPS).
- **From-scratch exercise:** (1) take Day 13 `/predict` — add two variants: `/predict-blocking` that calls `time.sleep(0.5)` inside `async def`, `/predict-async` that uses `asyncio.sleep(0.5)`; (2) load-test both with `hey -n 500 -c 20` — blocking should serialise (~20s wall); async should complete in ~0.5s; (3) convert one AlloyNext-style query to asyncpg; benchmark vs psycopg2 sync under concurrency 50; (4) add an `asyncio.Semaphore(10)` around a "call to external LLM" mock — show how it caps concurrent calls; (5) demonstrate the "sync call in async handler" bug with an actual DB driver — capture the p99 latency degradation.
- **Defensibility check:** (1) explain why async endpoints don't help a CPU-bound model — and exactly when they do (event loop is single-threaded; CPU work blocks all concurrent tasks; async helps when the endpoint awaits I/O — DB, HTTP, disk); (2) what happens when you call `time.sleep()` inside `async def` (blocks the event loop for that duration → every concurrent request stalls → p99 latency spikes); (3) how does FastAPI handle sync vs async handlers differently (async runs on the loop; sync def runs in a starlette threadpool of ~40 workers by default); (4) why is `asyncpg` faster than psycopg2 in async apps (native async protocol, no thread-hopping, batched pipeline).
- **Gotchas:** using `requests` (sync) inside `async def` instead of `httpx.AsyncClient` (blocks the loop); creating a new DB pool per request (should be app-scoped via `lifespan`); mixing asyncpg's `Connection` across tasks (undefined behaviour); no timeout on `httpx` calls (a slow upstream stalls the pool forever); load-testing without warmup (cold-start latency skews the histogram).
- **Interview angle:** "Walk me through what happens when 100 requests hit an `async def` endpoint that calls `requests.get()`" (each request blocks the loop for the HTTP round-trip; total wall time = 100 × single-request time, not concurrent); "How would you add rate-limiting to an async endpoint?" (`asyncio.Semaphore` around the shared resource, or Redis-based token bucket for cross-instance); "What's the correct way to call a legacy sync library from an async handler?" (`loop.run_in_executor(None, sync_fn, args)` or `starlette.concurrency.run_in_threadpool`).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_20_async_correctness.md`

#### Day 21 — Sunday review
- **Task:** if any of Days 15–20 didn't pass the defensibility check, revisit them today. Backprop especially — do not carry this gap into transformers.
- **Weekly review** per §Sunday Weekly Review.

---

### Week 4 · Aug 4–10 · Transformers from scratch

#### Day 22 — Tokenization + embeddings
- **Why:** the entry point of every LLM. If you can't defend "why 50257 tokens?" or "why does 'strawberry' have 3 tokens?" you fail the LLM warmup question in every AI role. Also load-bearing for Days 29 (BERT), 41 (MedGemma fine-tune, where tokenization affects fine-tuning cost) and 44 (RAG chunking, which is really a tokenization problem).
- **Subtopics:** subword tokenization motivation — word-level (huge vocab, OOV problem) vs char-level (very long sequences, poor semantics) → subword balances; BPE algorithm (start with chars, iteratively merge the most-frequent pair, build merge table); WordPiece (BERT — likelihood-based merges); SentencePiece (unsegmented text; used by T5, mT5, Llama); byte-level BPE (GPT-2 onward — operates on UTF-8 bytes, handles all languages); embedding matrix as a (vocab_size, d_model) lookup — position embedding added separately (Day 25); tied vs untied input/output embeddings (tied saves parameters, standard in GPT-2/BERT); tokenization affects context-length economics (a long token = more info per position).
- **From-scratch exercise:** (1) install `tokenizers` (HuggingFace, Rust-backed) and train a BPE tokenizer on WikiText-2 first 10k lines, vocab_size=8000; (2) encode/decode 3 sentences — inspect the token IDs; try the classic "strawberry"/"tokenization" splits; (3) also try `tiktoken.encoding_for_model('gpt-4')` on the same sentences — note the vocab is 100K+ and byte-level; (4) create a `nn.Embedding(8000, 128)` layer, look up embeddings for your 3 encoded sentences; (5) initialise randomly (untrained) — cosine similarity between any two tokens will be near zero; observe.
- **Defensibility check:** (1) why is BPE preferred over word-level for LLMs (fixed vocab avoids OOV; better generalisation across morphology "run/runs/running" share subwords; fewer parameters in the embedding matrix); (2) walk through BPE training on a toy corpus "low low lower lower newest widest" — first merges are "es", "est", "lo", "low", show the sequence; (3) byte-level BPE — why does it help multilingual? (any UTF-8 sequence is representable → no lost characters); (4) what's the trade-off in vocab_size? (larger vocab = shorter sequences but bigger embedding matrix + softmax → slower training + inference).
- **Gotchas:** applying `.strip()` before tokenization on models that use whitespace prefix (Llama, GPT-2 → "hello" ≠ " hello" → different token IDs → surprisingly different generations); comparing tokenizer outputs across models (GPT-2's " hello" != BERT's "hello"); training BPE on data with different casing than production ("Hello" and "hello" become distinct tokens); very rare tokens with random init dominate softmax gradients until seen enough times.
- **Interview angle:** "Explain BPE in one sentence" (subword tokenization that iteratively merges the most-frequent adjacent pair, giving a fixed vocab with no OOV); "Why does GPT-4 tokenize 'strawberry' as 3 tokens?" (byte-level BPE + training-corpus statistics — 'straw'+'berry' or similar splits are frequent enough to survive as multi-token); "What's the effect of tokenizer choice on downstream fine-tuning?" (mismatched tokenizer means input tokens have random embeddings → catastrophic; always use the model's paired tokenizer).
- **Env (2026-07):** `tokenizers` 0.20+, `tiktoken` 0.8+, `transformers` 4.45+.
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_22_tokenization.md`

#### Day 23 — Self-attention math
- **Why:** the single equation that unlocks GPT, BERT, Claude, Llama, and every retrieval-augmented system. If you can derive `softmax(QKᵀ/√d)V` cold, you can explain any transformer paper in an interview. Every AI/ML role loop tests this — usually as "explain attention" with escalating follow-ups.
- **Subtopics:** attention as a soft-lookup — query × keys → similarity scores → softmax → weighted sum of values; scaled dot-product attention formula `Attention(Q,K,V) = softmax(QKᵀ/√dₖ) V`; derivation from KV-store analogy (hard lookup: argmax(Q·Kᵀ) → V_index; soft lookup: softmax); why `√dₖ` scaling — variance of dot product `Q·K = Σᵢ QᵢKᵢ` with unit-variance components grows linearly in dₖ → without scaling, softmax saturates for large dₖ → gradients vanish; encoder self-attention (bidirectional) vs decoder self-attention (causal mask — set upper-triangular pre-softmax scores to −∞); attention as a set-to-set operator (permutation-invariant without PE).
- **From-scratch exercise:** (1) implement single-head self-attention in NumPy — `Q, K, V ∈ ℝ^{4 × 8}` random; compute `S = Q@K.T / sqrt(8)`, softmax over last axis, `out = A @ V`; (2) manually inspect the (4, 4) attention matrix — rows sum to 1; (3) show causal masking — set `S[i, j > i] = -1e9` before softmax, verify future is invisible; (4) plot the attention pattern as a heatmap; (5) sanity-check against `torch.nn.functional.scaled_dot_product_attention` with the same inputs — should match to 1e-6.
- **Defensibility check:** derive the full attention formula on whiteboard closed-laptop: (1) Q, K, V come from linear projections of input X (`Q = XW_Q` etc); (2) `scores = QKᵀ` — shape (seq, seq); (3) `scores / √dₖ` — variance normalization; (4) causal mask if decoder; (5) `A = softmax(scores)` per row; (6) `output = AV` — shape (seq, dᵥ); (7) explain what each output row represents (weighted sum of value vectors, weights being attention over other tokens). Then: why divide by `√dₖ`? (dot product of two dₖ-dim vectors with iid unit-var components has variance dₖ → without scaling, magnitudes grow with dₖ → softmax saturates to one-hot → gradient vanishes). Additional Qs: (a) why is attention permutation-invariant? (b) is the transformation O(n²) in sequence length? (yes — the (n, n) attention matrix; motivates FlashAttention + linear-attention variants).
- **Gotchas:** softmax overflow — subtract row max before exp; mask value −∞ vs −1e9 (both work but −1e9 can leak in float16); forgetting the `/√dₖ` (works on tiny d, silently breaks on d=64+); scaling K but not Q (mathematically wrong — the scaling is on the dot product, not one operand).
- **Interview angle:** "Derive scaled dot-product attention" (Q,K,V → scores → scale → mask → softmax → weighted V); "Why √dₖ and not dₖ?" (variance grows linearly in dₖ, std grows as √dₖ — dividing by √dₖ normalizes to unit variance); "Why is attention O(n²)?" (n×n attention matrix; motivates FlashAttention memory-optimal tiling and linear-attention approximations); "Explain attention as a KV-store" (soft version of hard lookup — instead of picking one value, weighted average of all values by query-key similarity).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_23_self_attention.md`

#### Day 24 — Multi-head attention
- **Why:** the "why do transformers work" question. Multi-head is where the "different heads attend to different things" story lives — grammatical structure, coreference, factual retrieval — and it's the paper-follow-up interviewers love ("what does attention head 5 in layer 3 do?"). MQA/GQA are 2024-2026 innovations you should know for LLM roles (Llama 3, Mistral, Gemma).
- **Subtopics:** projections `W_q, W_k, W_v ∈ ℝ^{d_model × d_model}` — split into `n_heads` heads of dim `dₖ = d_model / n_heads`; per-head attention runs in parallel (batched matmul over the head axis); concatenate head outputs then project with `W_o ∈ ℝ^{d_model × d_model}`; parameter count = 4 · d_model² (four square projections), independent of n_heads; why multi-head matters — different heads learn different relations (attention-map studies); Multi-Query Attention (MQA — one KV, many Q heads → smaller KV cache); Grouped-Query Attention (GQA — groups of Q heads share KV → middle ground, standard in Llama-2/3, Mistral 7B); MHA vs MQA vs GQA memory trade-off at long context; KV cache during autoregressive generation.
- **From-scratch exercise:** (1) implement `MultiHeadAttention` in PyTorch — 3 linear projections + reshape to `(B, H, N, dₖ)` + scaled dot-product + concat + output projection; (2) verify parameter count: `4 · d_model²` for `d_model=512, n_heads=8` → 4·262144 = 1,048,576; (3) sanity-test against `torch.nn.MultiheadAttention` with same weights and inputs — outputs should match to ~1e-5; (4) implement GQA variant — 8 query heads, 2 KV heads → verify param count drops from 1M to `2·d_model² + 2·d_model·(d_model/4) = 2·262144 + 2·65536 = 655,360`; (5) profile MHA vs GQA memory during a 1024-token forward pass — KV cache size is the win.
- **Defensibility check:** (1) why not just make `d_model` bigger instead of using multiple heads (multi-head lets different subspaces attend to different aspects — grammatical vs semantic vs positional — in parallel; empirically better than a single wide head at same param count); (2) why does each head use `dₖ = d_model/n_heads` (keeps total compute equal to single-head at d_model — no cost, only reorganisation); (3) MQA vs GQA vs MHA — one sentence trade-off (MHA: quality, largest KV cache; MQA: smallest KV cache, quality drops on some tasks; GQA: near-MHA quality at ~4× smaller KV cache — 2026 standard); (4) how does KV caching work during inference? (cache K and V for all prior positions → each new token only computes Q for itself and attends over the cached KV → O(N) per step instead of O(N²)).
- **Gotchas:** wrong reshape order when splitting heads (`view(B, N, H, dₖ)` then transpose vs direct `view(B, H, N, dₖ)` — must match your PyTorch version's expectation); forgetting to transpose back before output projection; MQA with `nn.MultiheadAttention` — the built-in doesn't support it; you write it manually; KV cache memory blows up at long context — the actual reason Llama 3 uses GQA.
- **Interview angle:** "Why multi-head instead of a single bigger head?" (subspace decomposition — different heads capture different linguistic phenomena); "What's GQA and why does Llama 3 use it?" (grouped-query attention; reduces KV cache size by grouping query heads to share KV → critical for 128K-context inference); "During autoregressive generation, what dominates memory?" (KV cache: n_layers × n_heads × seq_len × dₖ × 2 (K+V) × bytes_per_element — grows linearly with context length).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_24_multi_head.md`

#### Day 25 — Positional encoding
- **Subtopics:** why attention needs PE (attention on `X` and `permute(X)` gives the same set of outputs — order is invisible); sinusoidal PE (original Transformer paper — `PE(pos, 2i) = sin(pos/10000^{2i/d})`, `cos` for 2i+1; extrapolates to longer seqs than trained, but poorly); learned PE (BERT — `nn.Embedding(max_len, d_model)`, no extrapolation beyond max_len); RoPE — Rotary Positional Embedding (RoFormer 2021, Llama/Mistral/Gemma standard) — rotate Q and K by an angle proportional to position; relative position bias (ALiBi — added directly to attention scores, extrapolates well); why RoPE beats sinusoidal at long context (encoding relative not absolute position — better length generalisation).
- **Why:** RoPE is in every 2026 open-weight LLM (Llama 4, Mistral, Gemma 2, DeepSeek). Understanding it — especially "why does it extrapolate better?" — is the differentiator question in modern LLM interviews. Also foundational for context-length scaling techniques (NTK-aware, YaRN, LongRoPE) that come up in agentic/long-context roles.
- **From-scratch exercise:** (1) implement sinusoidal PE in NumPy — `d_model=32, max_len=100` — visualise the (100, 32) encoding matrix as a heatmap; you should see sinusoidal columns at increasing wavelengths left→right; (2) confirm cosine similarity between `PE[10]` and `PE[11]` is high; `PE[10]` and `PE[50]` is lower; (3) implement RoPE for the same 32-dim, apply to a random query tensor — verify that the dot product `q_rotated · k_rotated` only depends on the *relative* position `m - n`, not absolute m or n (mathematical property of RoPE); (4) run attention on a 6-token sequence with and without PE — with PE, positional info is preserved; without, permutation-invariant chaos.
- **Defensibility check:** (1) explain why attention is permutation-invariant without PE — attention is a set-to-set operator; `softmax(QKᵀ)V` doesn't depend on token order, only pair similarities; (2) what breaks if you skip PE entirely (model can't distinguish "Alice loves Bob" from "Bob loves Alice"); (3) sinusoidal vs learned vs RoPE — one trade-off each (sinusoidal: extrapolates a bit, but not to 100× training length; learned: fits data best but hard cap at max_len; RoPE: encodes relative position, extrapolates well, dominant in 2026); (4) how does RoPE encode relative position? (rotating Q and K by `mθ` and `nθ` respectively — dot product depends only on `(m-n)θ`); (5) why do 128K-context models still need context-length tricks even with RoPE? (attention frequencies at high positions become too fine — YaRN/NTK-aware scaling rescales the base).
- **Gotchas:** applying PE after the input embedding without matching scale (sinusoidal PE has values in [-1, 1]; embeddings might be much larger → PE gets drowned); RoPE + FlashAttention needs the fused kernel to know about rotation (or apply RoPE outside attention); learned PE on inference with longer sequences than training → error or garbage.
- **Interview angle:** "Sinusoidal vs RoPE — why do modern LLMs use RoPE?" (relative not absolute positions; extrapolates better; cheaper — no extra parameters); "Why does attention need positional encoding at all?" (permutation invariance of softmax(QKᵀ)V); "What is YaRN and why does it exist?" (extends RoPE-based models to longer context than trained by rescaling frequencies; needed for 128K+ context because raw RoPE degrades beyond ~4× trained length).
- **Env (2026-07):** `torch.nn.functional.scaled_dot_product_attention` supports RoPE via user-side rotation; FlashAttention 3 has fused RoPE.
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_25_positional_encoding.md`

#### Day 26 — Transformer block from scratch
- **Why:** the atom that stacks 12× (BERT-base) or 32× (Llama-7B) or 96× (GPT-3) to form the full model. Every architectural variant in the wild (pre-norm, RMSNorm, SwiGLU, MoE) is a modification of *this* block. Being able to draw the block on the whiteboard makes every "what's inside a transformer?" question a warm-up.
- **Subtopics:** LayerNorm — normalise per-token across features `y = (x - μ)/σ · γ + β`; RMSNorm (2019) — drops mean centring, only `y = x/RMS(x) · γ` — 2× faster, Llama-standard; residual connections (`x + sublayer(x)`) — enables deep training via gradient highway; FFN — two linear layers with GELU (or SwiGLU in modern LLMs — Llama, Mistral) — expand to 4× d_model then contract; SwiGLU — `(xW_1) ⊙ swish(xW_2) · W_3` (3 matrices instead of 2, 2/3× hidden dim to keep param count comparable); pre-norm (`x + attn(ln(x))`) vs post-norm (`ln(x + attn(x))`) — pre-norm trains more stably at depth; causal masking for decoders (upper-triangular −∞ mask before softmax).
- **From-scratch exercise:** (1) implement a full Transformer decoder block in PyTorch: `x → LN → causal MHA → residual → LN → FFN(4x with GELU) → residual`; use `d_model=128, n_heads=4, ffn_dim=512`; (2) verify input and output shapes match `(B, N, d_model)`; (3) stack 6 blocks — count params, should be ~2M ((12·d²·1 for attn + 8·d²·1 for FFN) × 6 layers ≈ (12·16384 + 8·16384) · 6 = 1.97M); (4) swap LayerNorm → RMSNorm; measure forward pass time — RMSNorm should be ~15% faster; (5) swap GELU → SwiGLU (adjust FFN hidden to 2/3 to match params); (6) demonstrate the "post-norm at depth" instability — train 12 blocks post-norm on TinyShakespeare — loss diverges; pre-norm converges.
- **Defensibility check:** (1) why does the residual connection prevent gradient collapse in deep networks (gradient can flow through `x + f(x)` directly via the identity path → even if `f` has small gradients, the residual keeps signal alive — enables 100+ layer nets); (2) what's the role of LayerNorm (normalise activation distribution per token → stabilises training + reduces internal covariate shift; γ,β restore representational capacity); (3) pre-norm vs post-norm — which is standard today and why (pre-norm; more stable at depth because the residual is un-normalised — enables training 100B+ param models); (4) why does the FFN expand to 4× d_model then contract? (expansion gives the model space to combine attention-selected features non-linearly; empirical ratio from original Transformer paper — still used); (5) RMSNorm vs LayerNorm — why did Llama switch? (~15% faster, minimal quality drop; the mean-centring turns out to be less important than the scale normalisation).
- **Gotchas:** post-norm at depth silently trains to NaN; forgetting the LayerNorm before attention/FFN (pre-norm bug — accidentally becomes post-norm); FFN activation function mismatch (GELU vs ReLU vs SwiGLU — must match your published model); using biased LayerNorm in an unbiased-linear architecture (Llama uses no biases).
- **Interview angle:** "Walk me through one transformer block" (pre-norm → attn → residual → pre-norm → FFN → residual); "Why residual connections?" (gradient highway → enables depth); "RMSNorm vs LayerNorm — one difference and why did Llama pick it?" (RMSNorm drops mean centring; faster; empirically loses little quality); "SwiGLU — why did modern LLMs adopt it over GELU?" (gated activation empirically improves quality per parameter — PaLM ablation showed it, Llama/Mistral adopted).
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_26_transformer_block.md`

#### Day 27 — Mini-GPT training
- **Why:** the payoff day — you've built every piece (Days 15-26) and today they compose into a training LLM. "I trained a GPT from scratch on Shakespeare" is a Wk 4 exit-gate resume bullet + an interview story that instantly signals fundamentals. It also grounds every future LLM discussion — you actually know what happens inside a training loop, not just what `model.fit()` prints.
- **Subtopics:** full architecture — token embed + positional embed → N × decoder block → final LayerNorm → LM head (tied to token embed matrix); next-token prediction as causal language modelling (each position predicts position+1); cross-entropy loss over vocabulary, averaged over all non-mask positions; teacher forcing (train-time: input the ground-truth prefix; predict next) vs autoregressive generation (inference: model's own output feeds next step); learning rate schedule (linear warmup 2000 steps → cosine decay); mixed-precision training with `torch.amp.autocast` + `GradScaler` (fp16/bf16 speeds up ~2×, saves memory); gradient clipping (`torch.nn.utils.clip_grad_norm_(model.parameters(), 1.0)`) prevents exploding-gradient NaN; sampling — greedy vs top-k vs top-p vs temperature.
- **From-scratch exercise:** (1) stack 4 decoder blocks — `d_model=128, n_heads=4, ffn_dim=512, block_size=128, vocab_size=~65 (char-level)`; total params ~500K; (2) train on TinyShakespeare (1MB text) for 30 min on GPU or 2 hr on CPU with AdamW lr=3e-4, warmup=100 steps, batch_size=32; (3) log loss curves per step in MLflow (Day 12); (4) after training, generate 200 characters with temperature=0.8 top-k=40 starting from "ROMEO: "; should produce Shakespeare-flavoured gibberish with real word shapes, some real words, and pseudo-dialogue structure; (5) also run temperature=0 (greedy) — will loop; and temperature=2.0 — will be near-random; (6) plot validation loss vs train loss — should track closely on this small dataset.
- **Defensibility check:** (1) derive the training loss for next-token prediction — `L = -1/(BN) · ΣᵢΣₜ log p(xᵢ,ₜ₊₁ | xᵢ,≤ₜ)`; softmax over vocab dimension at each position; (2) explain the difference between train-time teacher forcing and inference-time autoregressive generation (train: parallel over all positions since we have the target sequence, all positions predict "next" simultaneously via causal mask; inference: sequential — sample from position t distribution, append, sample position t+1); (3) why is training parallelisable across positions but inference sequential? (causal mask lets us do the full forward pass in one shot at train time — each position can see all prior; at inference, each new token requires the previous to be sampled first); (4) walk through the sampling loop with KV cache (Day 24) — first forward is O(N²); each subsequent token is O(N) via cache; (5) why gradient clipping? (LLM training is prone to loss spikes — occasional bad batch → huge gradient → NaN weights; clipping to norm 1.0 prevents it).
- **Gotchas:** off-by-one in loss target (predicting position t+1 from position t — must shift labels vs inputs by 1); forgetting the causal mask (model peeks ahead → trivial 100% train accuracy, 0% val); training in fp16 without GradScaler (underflow to zero); generating with model.train() still on (Dropout active → noisy output); loop from greedy decoding (temperature=0 → deterministic loop); tokenizer mismatch between training and inference.
- **Interview angle:** "How does a GPT train?" (next-token prediction with causal mask + teacher forcing → parallel across positions); "Explain teacher forcing" (during training, use the ground-truth prefix as input; only at inference do we feed the model's own outputs); "Why do LLMs use temperature/top-p sampling?" (deterministic greedy loops or produces bland text; sampling adds diversity + calibrates confidence); "What's the compute pattern in autoregressive generation?" (first token O(N²); each subsequent O(N) with KV cache; total O(N²) generating N tokens — same order as prefill, hence "compute matches" heuristic).
- **Env (2026-07):** PyTorch 2.7+ with `torch.compile`, `bf16` autocast on Ampere+ or Hopper GPUs; on CPU use fp32.
- **Tutorial to create:** `tutorials/ai_ml/curriculum/day_27_mini_gpt.md`

#### Day 28 — Month-1 exit gate
- **Task:** confirm all exit-gate criteria (see [Exit gates](#exit-gates--the-only-tests-that-matter) below):
  - [ ] GD hand-derivation cold
  - [ ] Backprop hand-derivation cold
  - [ ] Churn API live on AWS EC2
  - [ ] ≥20 applications sent
  - [ ] 2 easy + 1 medium DSA problems solved cold (drills track)
  - [ ] B-tree indexing + transaction isolation whiteboarded (Day 9)
  - [ ] Credit_Scorer LangGraph + MCP flow whiteboarded once (agent screens arrive before Week 12's curriculum)
- **If any miss:** slip Week 5 by a day. Do not proceed to Month 2 curriculum on a broken foundation.

---

## Month 2 — LLM Engineering + SAA Exam (Days 29–48)

Goal: fluency with modern LLM tooling — BERT for representation, PEFT/LoRA for fine-tuning, RAG basics, evaluation frameworks. AWS SAA passed.

### Week 5 · Aug 11–17 · BERT + evaluation

#### Day 29 — BERT architecture
- **Subtopics:** encoder-only transformer, MLM (masked language modeling) objective, NSP objective, `[CLS]` token, tokenizer differences.
- **From-scratch exercise:** load `bert-base-uncased` from Hugging Face. Extract `[CLS]` embeddings for 10 sentences. Compute pairwise cosine similarity. Visualize with UMAP.
- **Defensibility check:** why does BERT use `[CLS]` for classification tasks? Why is BERT bidirectional but GPT causal?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_29_bert.md`

#### Day 30 — Fine-tuning classification heads
- **Subtopics:** freezing encoder vs full fine-tune, adding classification head, learning-rate schedules for LLMs, gradient accumulation.
- **From-scratch exercise:** fine-tune BERT on SST-2 (sentiment). Compare full fine-tune vs frozen encoder + linear head. Target ≥85% dev accuracy.
- **Defensibility check:** why do LLMs benefit from tiny learning rates (`2e-5`) and warmup?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_30_bert_finetuning.md`

#### Day 31 — Generation strategies
- **Subtopics:** greedy decoding, beam search, temperature, top-k, top-p (nucleus), repetition penalty.
- **From-scratch exercise:** load a small GPT-2. For the same prompt, generate 5 completions with (greedy, beam=4, temp=0.7 top-p=0.9, temp=1.5). Compare qualitatively.
- **Defensibility check:** explain why greedy decoding produces repetitive output. Why does top-p often beat top-k?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_31_generation.md`

#### Day 32 — DSPy programming
- **Subtopics:** DSPy signatures + modules + optimizers, prompt as compiled code, bootstrap-few-shot, MIPRO.
- **From-scratch exercise:** build a DSPy `Signature` for JD → archetype classification. Compile with a small labeled set. Compare vs raw prompting.
- **Defensibility check:** explain the compiler analogy — how does DSPy differ from prompt engineering by hand?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_32_dspy.md`

#### Day 33 — Function calling / tool use / MCP
- **Subtopics:** Anthropic tool-use format, OpenAI function calling, JSON schema for tool params, parallel tool calls, tool result handling; MCP architecture (hosts / clients / servers; tools vs resources vs prompts) and how it differs from bare function calling — MCP is the de-facto agent-tool protocol per 07 §3.1.
- **From-scratch exercise:** build a tool-using agent with Claude API — 2 tools (calculator, weather-mock). Test with 5 prompts requiring tool composition.
- **Defensibility check:** when does the model choose to call a tool vs answer directly? What's the failure mode of malformed tool schemas? Whiteboard your Credit_Scorer MCP flow: how the planner's 3 MCP tools are declared, invoked, and bounded.
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_33_function_calling.md`

#### Day 34 — Eval frameworks
- **Subtopics:** RAGAS metrics (faithfulness, answer relevance, context precision/recall), DeepEval metrics (G-Eval, hallucination, task completion), LLM-as-judge patterns.
- **From-scratch exercise:** set up DeepEval on a 10-JD sample from AlloyNext. Run faithfulness + hallucination. Log baseline scores.
- **Defensibility check:** why is LLM-as-judge biased toward its own outputs? How does G-Eval mitigate this?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_34_eval_frameworks.md`

#### Day 35 — Sunday review
- **Task:** draft DeepEval 30-JD golden set (title, JD text, expected archetype). Weekly review per §Sunday Weekly Review.

---

### Week 6 · Aug 18–24 · PEFT + LoRA deep dive

#### Day 36 — PEFT overview
- **Subtopics:** parameter-efficient fine-tuning motivation, prefix tuning, prompt tuning, adapters, LoRA at a high level, why PEFT beats full fine-tune at small scale.
- **From-scratch exercise:** compare parameter counts across (full fine-tune, adapter, LoRA r=8, LoRA r=64) for `bert-base`. Estimate GPU memory savings.
- **Defensibility check:** what does PEFT trade off vs full fine-tune? When is full fine-tune still worth it?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_36_peft_overview.md`

#### Day 37 — LoRA math
- **Subtopics:** low-rank decomposition, `W + ΔW ≈ W + BA` where `B ∈ ℝ^(d×r)`, `A ∈ ℝ^(r×k)`, rank hyperparameter, alpha scaling, initialization (`B = 0`, `A ~ N`).
- **From-scratch exercise:** derive parameter count savings for `d=k=4096`, `r=8`. Implement LoRA layer in PyTorch (wrap `nn.Linear`). Verify forward pass equivalence at init.
- **Defensibility check:** derive why `B` is initialized to zero. What does `alpha/r` scaling do?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_37_lora_math.md`

#### Day 38 — QLoRA + quantization
- **Subtopics:** 4-bit NF4 quantization, double quantization, paged optimizers, 24GB → 7B model fit.
- **From-scratch exercise:** load a 7B model with `bitsandbytes` NF4. Verify memory ≤ 6GB. Compare inference-latency vs fp16.
- **Defensibility check:** what accuracy is lost by 4-bit quantization? Where does it hurt most (weights vs activations)?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_38_qlora.md`

#### Day 39 — Backend system design 🔧 (backend-interview patch, v1.3; RLHF → concepts inside Day 40)
- **Subtopics:** the junior backend design trio — URL shortener, rate limiter (token bucket vs sliding window), job scheduler/queue (at-least-once vs exactly-once, idempotency keys); capacity estimation; where Postgres vs Redis vs a queue fits.
- **From-scratch exercise:** whiteboard all three designs closed-laptop (30 min each): requirements → API → data model → scaling story. Then sketch your rate limiter as FastAPI middleware and compare with the whiteboard version.
- **Defensibility check:** design a rate limiter aloud in 15 minutes, including what breaks at 10× load. This is the 07 §4.3 system-design filter (URL shortener, rate-limiter, job scheduler).
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_39_backend_system_design.md`

#### Day 40 — DPO
- **Subtopics:** 30-min RLHF concepts preamble (reward models, PPO + KL constraint — concepts only per v1.3, hands-on cut); then Direct Preference Optimization derivation from the RLHF objective, log-ratio loss, no reward model needed, DPO vs IPO vs KTO.
- **From-scratch exercise:** implement DPO loss in PyTorch on a public preference dataset (e.g. an Anthropic HH subset). Train for 100 steps. Verify preferred completion probability increases.
- **Defensibility check:** derive DPO loss from the RLHF Bradley-Terry model on a whiteboard. Why doesn't DPO need a reward model?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_40_dpo.md`

#### Day 41 — MedGemma calibration
- **Task:** run the held-out 30-note MedGemma evaluation. Compute ROUGE-L, BERTScore, format-compliance rate. Log to a JSON file with commit SHA.
- **Defensibility check:** explain ROUGE-L vs BERTScore. Which is more forgiving of paraphrasing? Which better captures factuality?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_41_medgemma_eval.md` (working notes — the real deliverable is the JSON committed to the MedGemma repo)

#### Day 42 — Sunday review
- **Task:** if MedGemma numbers are worse than expected, log the failure mode. Weekly review.

---

### Week 7 · Aug 25–31 · RAG fundamentals

#### Day 43 — RAG basics
- **Subtopics:** retrieve → augment → generate flow, sparse vs dense retrieval, cosine vs BM25 scoring, when RAG > fine-tuning.
- **From-scratch exercise:** build a minimal RAG on a 100-document corpus with `sentence-transformers` + FAISS + Claude. Answer 5 questions. Log retrieved chunks.
- **Defensibility check:** when should you fine-tune instead of RAG? When should you RAG instead of fine-tune?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_43_rag_basics.md`

#### Day 44 — Chunking + embeddings
- **Subtopics:** fixed-size vs semantic vs recursive chunking, chunk-overlap trade-off, dense embedding models (BGE, Nomic), embedding model choice matters. Plus 30-min concepts block: CLIP + late-interaction retrieval (ColBERT/ColPali) — concepts only, implementation cut per v1.3.
- **From-scratch exercise:** on the same 100-doc corpus, sweep (fixed-512, fixed-1024, recursive-512) chunkings. Score with RAGAS `context_precision` and `context_recall` over 20 questions.
- **Defensibility check:** why does chunk size correlate with RAG performance? What's the trade-off?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_44_chunking.md`

#### Day 45 — CIFAR-10 mini-project (moved from Day 20; ColPali → concepts inside Day 44)
- **Subtopics:** conv layers (kernel, stride, padding), pooling, dropout, batch norm, why CNN > MLP for images.
- **From-scratch exercise:** small CNN on CIFAR-10 in PyTorch. Target ≥65% test accuracy in ≤10 epochs. Scope-cap: no data augmentation, no learning-rate schedules — just a clean baseline.
- **Defensibility check:** compute the output shape of a `Conv2d(in=3, out=16, kernel=3, stride=1, padding=1)` on a 32×32×3 input. What's the parameter count?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_20_cifar_cnn.md` (kept under its original name for the checklist)

---

### Week 8 · Sep 1–7 · Production RAG + SAA exam

#### Day 46 — Reranking + hybrid retrieval
- **Subtopics:** dense-then-rerank pipeline, cross-encoder rerankers (`bge-reranker`), reciprocal rank fusion (RRF), hybrid dense + BM25.
- **From-scratch exercise:** add a reranker to the Day 43 RAG. Measure improvement in `context_precision@3`. Then add BM25 fusion.
- **Defensibility check:** why is a cross-encoder more accurate but slower than a bi-encoder? When does hybrid retrieval hurt?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_46_reranking.md`

#### Day 47 — Production RAG patterns
- **Subtopics:** query rewriting, query decomposition, self-consistency, guardrails (input + output), citation-first prompting, hallucination detection.
- **From-scratch exercise:** add citation-first prompting to the Day 46 pipeline. Measure faithfulness improvement with RAGAS.
- **Defensibility check:** why does forcing the model to cite sources reduce hallucination? What are its failure modes?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_47_production_rag.md`

#### Day 48 — AlloyNext GraphRAG walkthrough
- **Task:** read `src/api/context_service.py` and `src/ingestion/pubmed_ingestor.py` in the AlloyNext repo end-to-end. Whiteboard how a query flows through the graph. Log gaps in `_log.md`.
- **Defensibility check:** whiteboard the AlloyNext ingestion pipeline closed-laptop. Critical — this is where Interview Rule #1 bites hardest.
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_48_alloynext_walkthrough.md`

#### SAA EXAM — book only at 80%+ on two consecutive practice runs
Slip 1 week if not ready. Do not force a fail.

---

## Month 3 — GraphRAG Flagship + Agents (Days 49–60.5)

Goal: ship the flagship GraphRAG project with measured metrics vs baseline. Ship the AlloyNext LangGraph rename. Draft the technical blog post.

### Week 9 · Sep 8–14 · Knowledge graphs

#### Day 49 — Neo4j property graphs
- **Subtopics:** nodes, relationships, properties, labels, indexes, `MERGE` vs `CREATE`, when a graph beats a table.
- **From-scratch exercise:** in Neo4j Desktop, model a small compliance domain (Regulation → Article → Requirement → Firm). Load 20 nodes + 30 relationships.
- **Defensibility check:** explain when a graph outperforms a relational DB (multi-hop traversal, variable-depth relationships).
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_49_neo4j.md`

#### Day 50 — Cypher + KG from text
- **Subtopics:** Cypher `MATCH`, path patterns, aggregations, subqueries, LLM extraction of entities + relations from unstructured text.
- **From-scratch exercise:** write 5 Cypher queries against the Day 49 graph including one variable-length path (`-[*1..3]-`). Then use Claude to extract entities from 3 regulation paragraphs and populate the graph.
- **Defensibility check:** write a variable-length Cypher on the whiteboard for "find all Regulations impacting Firm X within 3 hops".
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_50_cypher_kg_extract.md`

---

### Week 10 · Sep 15–21 · GraphRAG methodology

#### Day 51 — GraphRAG local vs global
- **Subtopics:** community detection (Leiden), summarization at community level, local-query mode (specific entities) vs global-query mode (thematic).
- **From-scratch exercise:** run Microsoft GraphRAG (or LlamaIndex GraphRAG) on a 30-doc corpus. Compare answers to (local, global) query modes for 5 questions.
- **Defensibility check:** why does global mode work for thematic questions where vector RAG fails?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_51_graphrag_methodology.md`

#### Day 52 — LlamaIndex + Neo4j integration
- **Subtopics:** `PropertyGraphIndex`, `Neo4jGraphStore`, LLM-based extractors, retriever composition.
- **From-scratch exercise:** stand up LlamaIndex + Neo4j on a 20-doc subset of the flagship domain. Query end-to-end.
- **Defensibility check:** explain the layers: extractor → graph store → retriever → LLM. Where does each fail?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_52_llamaindex_neo4j.md`

---

### Week 11 · Sep 22–28 · Flagship build sprint

#### Day 53 — Entity + relation extraction
- **Subtopics:** structured output from LLMs (Pydantic + tool use), schema-first extraction, confidence scoring, dedup + entity resolution.
- **From-scratch exercise:** define a Pydantic schema for the flagship domain (5 entity types, 8 relation types). Extract from a 50-doc batch with Claude structured output. Log precision on a manually-labeled 10-doc gold set.
- **Defensibility check:** what's the trade-off between LLM extraction and rule-based (regex/spaCy)? When does each win?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_53_extraction.md`

#### Day 54 — Graph population at scale
- **Subtopics:** batch Cypher writes, transaction batching, avoiding lock contention, embedding property values.
- **From-scratch exercise:** populate the full flagship corpus (200+ docs) into Neo4j. Add embedding vectors on key nodes. Verify traversal speed on a 3-hop query.
- **Defensibility check:** why batch transactions? What breaks at 100k+ node scale?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_54_graph_population.md`

#### Day 55 — Multi-hop traversal + RAGAS comparison
- **Subtopics:** graph retriever (Cypher-first + LLM expansion), fusion of graph + vector retrieval, RAGAS end-to-end evaluation.
- **From-scratch exercise:** on 30 questions, compare (vector-only RAG, graph-only, graph+vector fusion). Log RAGAS faithfulness + answer_relevance + context_precision to a JSON table. Commit to the flagship repo.
- **Defensibility check:** on which question types does graph beat vector? Why?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_55_ragas_comparison.md`

---

### Week 12 · Sep 29–Oct 5 · ReAct + LangGraph

#### Day 56 — ReAct pattern
- **Subtopics:** reasoning + acting interleaved, Thought → Action → Observation loop, agent scratchpad, when to stop.
- **From-scratch exercise:** implement a simple ReAct agent with 3 tools (search, calculator, code-exec). Solve 5 multi-step problems. Log the thought traces.
- **Defensibility check:** why does ReAct outperform chain-of-thought alone on tool-using tasks?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_56_react.md`

#### Day 57 — LangGraph nodes + state + edges
- **Subtopics:** typed state (`TypedDict` / Pydantic), conditional edges, `interrupt` for human-in-the-loop, checkpointing.
- **From-scratch exercise:** rewrite the Day 56 ReAct agent as a LangGraph with typed state. Add a human-in-the-loop interrupt on `code_exec`. Test.
- **Defensibility check:** why is typed state safer than raw prompt chaining? What does `interrupt` unlock?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_57_langgraph.md`

#### AlloyNext LangGraph rename ships this week
Block A–G typed state, MCP scaffold done, PR merged.

---

### Week 13 · Oct 6–12 · Observability + blog

#### Day 58 — LangSmith tracing setup
- **Subtopics:** trace tree structure, spans, metadata tagging, dataset creation from traces, evaluation runs; map LangSmith concepts onto Langfuse / Phoenix / OpenTelemetry naming — JDs name those (07 §3.1).
- **From-scratch exercise:** instrument the AlloyNext LangGraph run with LangSmith. Trace 10 real queries. Verify latency + token counts per node visible in the UI.
- **Defensibility check:** why is tracing more useful than logs for LLM systems?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_58_langsmith.md`

#### Day 59 — Subgraph visualization
- **Subtopics:** graph visualization for retrieved subgraphs, `neovis.js` or `react-force-graph`, showing what was retrieved to the user.
- **From-scratch exercise:** in the flagship UI, add a subgraph viz component for the RAG answer — show which nodes/edges informed the answer.
- **Defensibility check:** why does visible retrieval increase user trust? When can it backfire?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_59_subgraph_viz.md`

#### Day 60 — Cost + latency monitoring
- **Subtopics:** cost per token / cost per query, p50 / p95 / p99 latency, alerting thresholds, budget breakers.
- **From-scratch exercise:** add a `/metrics` endpoint to the flagship API. Log cost + latency per request. Set a hard budget breaker at $X/hour.
- **Defensibility check:** why report p99 not just p50? What's the LLM-app equivalent of a stampeding herd?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_60_cost_monitoring.md`

#### Day 60.5 — Blog post draft
- **Task:** draft 1,500 words on the flagship. Structure: problem → naïve baseline → graph approach → measured comparison → what surprised me. Fresh commit citations. Push a Markdown draft to the flagship repo.

---

## Month 4 — Production + Interview Sprint (Days 61–63.5)

Goal: production polish, portfolio ready, then hard-target interview sprint through Nov 9.

### Week 14 · Oct 13–19 · Production polish

#### Day 61 — Docker multi-stage + CI/CD
- **Subtopics:** multi-stage builds (build + runtime), image size optimization, GitHub Actions workflow, secrets management, staged rollout. Plus 30-min concepts block: vLLM paged attention (virtual-memory analogy) + continuous batching — concepts only per v1.3, hands-on cut.
- **From-scratch exercise:** convert the flagship Dockerfile to multi-stage. Add a GitHub Actions workflow: test → build → push to registry. Get image size below 500 MB.
- **Defensibility check:** why does multi-stage reduce attack surface? What are the trade-offs of distroless base images?
- **Tutorial file:** `tutorials/cloud/day_61_docker_ci.md`

#### Day 62 — Live code review + debugging drill 🔧 (backend-interview patch, v1.3; vLLM → concepts inside Day 61)
- **Subtopics:** the debug-walkthrough interview format: reproduce → hypothesize → bisect → fix → explain; reading unfamiliar code aloud; narrating uncertainty without stalling.
- **From-scratch exercise:** have Claude generate 3 small broken FastAPI/Python services (one async bug, one N+1/DB bug, one logic bug). Fix each in ≤25 min while narrating aloud, no AI assist. Record yourself once and review.
- **Defensibility check:** in the recording, do you state hypotheses before touching code? 07 §4.3 lists "live code review + debug walk-through" as a standard backend round; 07 §3.4 says novel debugging problems are the anti-cheat format.
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_62_debug_drill.md`

#### Day 63 — Injection defense + PII redaction
- **Subtopics:** prompt injection classes (direct, indirect, jailbreak), input filtering, output sanitization, PII regex + NER, differential-privacy basics.
- **From-scratch exercise:** add an injection filter to the AlloyNext /apply endpoint. Test against 10 known injection strings. Add PII redaction with Presidio on outputs.
- **Defensibility check:** why can't injection be solved by prompt engineering alone? What's the layered defense?
- **Tutorial file:** `tutorials/ai_ml/curriculum/day_63_security.md`

#### Day 63.5 — DeepEval in CI + dashboards live
- **Task:** wire DeepEval into the AlloyNext GitHub Actions on every PR. Publish the Grafana/cost dashboard for the flagship. Publish the blog post.

---

### Week 15 · Oct 20–26 · Portfolio polish

No new curriculum. Every project passes:
- [ ] README with 3-sentence problem statement + measured metrics + arch diagram + demo link
- [ ] Loom walkthrough (≤ 3 min)
- [ ] Metrics front-loaded (RAGAS scores, latency, cost)

### Week 16 · Oct 27–Nov 2 · Interview sprint 1

Daily whiteboard drills, alternating days: ML set (GD, backprop, attention formula, GraphRAG architecture) ↔ backend set (rate-limiter design, Postgres indexing decisions, async pitfalls, live debugging). Resume A/B analysis by reply rate. LinkedIn posts of flagship + blog.

### Week 17 · Nov 3–9 · Interview sprint 2 + Job-ready checkpoint

Every project passes the 90-min whiteboard test. System-design bank rehearsed (RAG, agents, ML serving at scale). Pipeline review — real interviews on the calendar.

---

## Cloud track — SAA-C03 preparation (Weeks 1–8)

Parallel Block B track to the Month 1–2 AI/ML curriculum. **Exam: AWS Certified Solutions Architect Associate (SAA-C03).** Cost: ~$150 / ~£120 (Pearson VUE). Format: 65 questions, 130 min, ~72% pass line, four domains. This section is the concrete answer to "how do I pass this without preparation" — you don't; you follow the eight-week ladder below.

> **Do not book the exam until:** two consecutive TutorialsDojo practice exams score ≥80%. Then book for a date within 5 days so recall stays hot.

### Source materials (pick one course + practice exams)

- **Course (pick one):** Stephane Maarek's *Ultimate AWS Solutions Architect Associate SAA-C03* (Udemy, ~28 hr, most efficient) OR Adrian Cantrill's *AWS Solutions Architect Associate* course (deeper, ~50 hr, better for retention). Maarek is the default unless you're weak on networking.
- **Practice exams:** [TutorialsDojo SAA-C03 exam packs](https://portal.tutorialsdojo.com/) — six full-length practice exams. This is the gold standard; every question is calibrated to real-exam difficulty. Non-negotiable.
- **Domain deep-dives:** AWS whitepapers — *Well-Architected Framework* (six pillars), *Overview of Amazon Web Services*. Skim, don't read cover-to-cover.
- **Reference during study:** [AWS SAA-C03 official exam guide](https://d1.awsstatic.com/training-and-certification/docs-sa-assoc/AWS-Certified-Solutions-Architect-Associate_Exam-Guide.pdf) (PDF, 15 pages). Print it. Tick services as you cover them.

### Weekly rhythm

Roughly **6 hours/week** on cloud through Weeks 1–8. That's within the 27-hour capacity floor and matches [`lib/tracks.ts`](../dashboard/lib/tracks.ts). Distributes as ~1 hr/day on 5 working days, with hands-on labs consolidated on Sundays if needed.

### Week 1 · Jul 14–20 · AWS account + IAM + first EC2/S3

**Hands-on (do these by hand, not via Terraform yet):**
- Create AWS free-tier account with a strong root password.
- Enable MFA on the root user. Never use root again except for billing.
- Create an admin IAM user with programmatic + console access. Add MFA.
- Create your first IAM role + policy. Attach to an EC2 (below).
- Launch a `t2.micro` (or `t3.micro`) EC2. SSH in. Install nginx. Host a hello-world.
- Create an S3 bucket. Enable versioning + block-public-access. Upload/download a file via the CLI.

**Key services:** IAM, EC2, S3, VPC (default), CloudShell.

**Concepts to internalize:** shared responsibility model, IAM users vs roles vs groups vs policies, the four IAM policy types (identity-based, resource-based, permission boundary, SCP), EC2 instance families (T/M/C/R/G), S3 storage classes.

**Exam-question patterns:** IAM policy JSON reading — read every policy carefully; a single missing `Deny` or `Resource: "*"` changes the answer.

**Session log entries:** `- cloud · X min · drill · IAM policy walk-through`

### Week 2 · Jul 21–27 · VPC by hand + churn API deploy

**Hands-on:**
- Build a VPC from scratch: 1 VPC (`10.0.0.0/16`), 2 public subnets (across 2 AZs), 2 private subnets, 1 IGW, 1 NAT Gateway, route tables.
- Create security groups: web SG (80/443 open), app SG (only from web SG), DB SG (only from app SG).
- Deploy the Week 2 curriculum churn-prediction FastAPI to an EC2 in the public subnet behind the web SG. `curl` it from your laptop.
- Bonus: put an ALB in front of the EC2. See the traffic distribute.

**Key services:** VPC, subnets, route tables, IGW, NAT Gateway, SG, NACL, ALB.

**Concepts to internalize:** difference between SG (stateful) and NACL (stateless), why NAT Gateways cost money, when to use public vs private subnets, /16 vs /24 CIDR math.

**Exam-question patterns:** "Given this VPC layout, which subnet should the RDS go in?" — always private, always across 2+ AZs.

### Week 3 · Jul 28–Aug 3 · SAA Domain 1 — Secure Architectures (30% of exam)

**Course modules:** IAM deep dive, KMS + envelope encryption, Secrets Manager vs Parameter Store, ACM, WAF + Shield, GuardDuty, Inspector, Macie, Security Hub, CloudTrail vs CloudWatch.

**Hands-on:**
- Encrypt an S3 bucket with SSE-KMS. Rotate the key.
- Store an API key in Secrets Manager. Retrieve via the CLI.
- Create a KMS-encrypted RDS instance in your Week 2 VPC.
- Enable CloudTrail for the account. Find your own recent API calls.

**Key services:** IAM, KMS, Secrets Manager, ACM, WAF, CloudTrail, GuardDuty, Macie, VPC endpoints.

**Concepts to internalize:** envelope encryption (data key encrypted by master key), CMK vs data key, symmetric vs asymmetric KMS, which services support SSE-KMS vs SSE-S3, VPC gateway endpoint vs interface endpoint.

**Exam-question patterns:** "Application in private subnet needs to access S3 without going over internet" → **VPC gateway endpoint for S3**. Memorize this.

**Practice quiz target:** ≥70% on 30 domain-1 questions.

### Week 4 · Aug 4–10 · SAA Domain 2 — Resilient Architectures (26%)

**Course modules:** high availability, fault tolerance, Multi-AZ vs Multi-Region, ELB variants (ALB vs NLB vs GWLB vs CLB), Auto Scaling policies, RDS Multi-AZ vs Read Replicas, Aurora, DynamoDB global tables, SQS + SNS + EventBridge, S3 replication.

**Hands-on:**
- Convert your Week 2 EC2 to an Auto Scaling Group behind an ALB. Kill an instance manually. Watch ASG replace it.
- Enable Multi-AZ on an RDS. Force failover. Observe DNS propagation delay.
- Set up an SQS queue. Send + receive messages via CLI.
- SNS topic with two SQS subscribers (fan-out pattern).

**Key services:** EC2 ASG, ALB/NLB, RDS Multi-AZ, Aurora, DynamoDB, SQS, SNS, EventBridge, Route 53 (health checks, failover routing).

**Concepts to internalize:** ALB (Layer 7, HTTP-aware, path/host routing) vs NLB (Layer 4, TCP/UDP, static IP, ultra-low latency), when to use SQS vs SNS vs EventBridge, RDS Multi-AZ (failover, sync replication) vs Read Replicas (scale reads, async).

**Exam-question patterns:** "Decouple producer from consumer" → SQS. "Fan-out to multiple subscribers" → SNS. "Filter events based on content" → EventBridge.

**Practice quiz target:** ≥70% on 30 domain-2 questions.

**End of Month 1 (Aug 10):** you should have Domains 1+2 covered, VPC+ASG+ELB running, and be ~55% ready for exam.

### Week 5 · Aug 11–17 · SAA Domain 3 — High-Performance Architectures (24%)

**Course modules:** EBS volume types (gp3, io1/2, st1, sc1), Instance Store, EFS, FSx (Windows/Lustre), S3 performance (multipart, transfer accel, prefixing), ElastiCache (Redis vs Memcached), CloudFront + edge caching, Global Accelerator, DAX for DynamoDB.

**Hands-on:**
- Attach a gp3 EBS to an EC2. Benchmark IOPS with `fio`.
- Set up a CloudFront distribution in front of your S3 bucket. Test cache behaviour.
- Create an ElastiCache Redis instance. Connect from EC2. `SET`/`GET` a key.

**Key services:** EBS, EFS, FSx, ElastiCache, CloudFront, Global Accelerator, DAX, Kinesis (Data Streams vs Firehose vs Analytics), MSK.

**Concepts to internalize:** EBS type selection (gp3 default, io1/2 for high-IOPS DBs, st1 for big-data throughput), when EFS beats EBS (multi-attach + NFS), Redis vs Memcached (persistence, pub/sub, transactions), CloudFront + S3 origin vs custom origin.

**Exam-question patterns:** "Need shared storage for multiple EC2s" → EFS. "Need block storage for one EC2 with high IOPS" → io2. "Reduce read latency to DynamoDB" → DAX.

**Practice quiz target:** ≥70% on 30 domain-3 questions.

### Week 6 · Aug 18–24 · SAA Domain 4 — Cost-Optimized Architectures (20%)

**Course modules:** EC2 pricing models (on-demand, reserved, savings plans, spot), S3 storage classes + Intelligent-Tiering + Glacier, EBS snapshot lifecycle, Cost Explorer + Budgets + Cost Anomaly Detection, AWS Compute Optimizer, right-sizing.

**Hands-on (study against MedGemma's real cost ledger — this is the free MedGemma calibration synergy):**
- Look at MedGemma's actual Cloud Run cost log from the calibration. Categorize by service.
- Set up a Cost Budget with a $10 monthly threshold + email alert.
- Compute the cost of a hypothetical 1-year workload on (on-demand vs 1-yr no-upfront reserved vs 3-yr all-upfront reserved vs spot). Pick the cheapest.

**Key services:** Compute Optimizer, Cost Explorer, Budgets, Cost Anomaly Detection, S3 lifecycle, EBS lifecycle.

**Concepts to internalize:** spot interruption behaviour + spot fleet, S3 lifecycle transition costs (small objects don't transition well), when Reserved > Savings Plans > Spot, Glacier retrieval tiers (Expedited/Standard/Bulk).

**Exam-question patterns:** "Batch job that can tolerate interruption" → Spot. "Steady workload for 1+ years" → Reserved or Savings Plan. "Rare access, minutes-to-hours retrieval acceptable" → Glacier Flexible Retrieval.

**Practice quiz target:** ≥75% on 30 domain-4 questions.

### Week 7 · Aug 25–31 · Practice exams 1 + 2 + weak-area review

**Structure:**
- **Monday–Tuesday:** TutorialsDojo Practice Exam 1 (untimed). Grade. Read explanations for EVERY question, including ones you got right. Log topic areas where you're weak.
- **Wednesday–Thursday:** revisit weak areas from your Practice Exam 1 log. Re-watch course modules if needed.
- **Friday:** TutorialsDojo Practice Exam 2 (timed, 130 min, like the real thing). Grade.
- **Saturday–Sunday:** weak-area drill.

**Booking rule:** if Friday's exam is <80%, do NOT book. Slip 1 week. Take Practice Exam 3 next Friday.

**Practice quiz target:** ≥80% on Practice Exam 2 timed.

### Week 8 · Sep 1–7 · SAA EXAM

**If Week 7 Exam 2 scored ≥80%:**
- Monday: TutorialsDojo Practice Exam 3 (timed). If ≥80% → book the exam for Wednesday-Friday of this week.
- Tuesday: light review of the top 3 weak areas from Exam 3. Do NOT cram.
- **Wednesday/Thursday/Friday: EXAM.**
- Weekend: rest. Log the score in `_log.md` and celebrate.

**If Week 7 Exam 2 scored <80%:**
- Slip to Week 9. This costs 1 week and preserves the AI/ML curriculum. Absolutely do not force a fail — a failed SAA on your record is worse than a slipped week.
- During Week 8, do 30-min/day cloud reviews. Take Practice Exam 3 mid-week.

**Exam day tactics:**
- Flag hard questions and come back. Aim to reach question 65 with 30 min remaining.
- Read the LAST sentence of the question first ("Which action is MOST cost-effective?" vs "Which action is MOST secure?") — the answer changes.
- If two answers look correct, one is trap. Look for red-flag words: "always", "never", "immediately".
- Trust your first instinct on 70%+ of questions. Only change on rereading if you can articulate WHY you're changing.

### After the exam

- Log the score in `_sessions.md`: `- cloud · 130 min · real_interview · SAA-C03 passed · score XXX/1000`.
- Update your LinkedIn + CV with the credential.
- The AWS SAA badge → immediate credibility boost for Backend / Cloud roles you apply to from Week 9 onwards.

### If you fail

- One retake is $75. Cooldown period is 14 days.
- Log every question topic you flagged during the exam (from memory, immediately after — write for 20 min).
- Return to weak-area drill during the Month 3 GraphRAG weeks; you can afford ~3 hr/week without stealing from the flagship.
- Do NOT tell anyone. AWS lets you rewrite as many times as you want; only the pass gets recorded.

---

## Drills track — DSA + SQL + backend katas (Weeks 1–17)

The 4 hr/week coding-drills stream from [`08_FOUR_MONTH_BLENDED_PLAN.md`](08_FOUR_MONTH_BLENDED_PLAN.md) §4, defined (v1.3). This stream exists because HackerRank/Codility-style screens are the **first gate** at most Tier-1/2 backend targets, and the curriculum's NumPy from-scratch work — excellent for ML interviews — does not prepare for them. Backend carries ~50% of application volume with the fastest loops, so this stream starts Week 1, not Week 14.

**Weekly rhythm:** 2 hr DSA + 1 hr SQL + 1 hr backend kata. Log as `coding` in `_sessions.md`.

### DSA ladder (2 hr/week)

Source: NeetCode 150, easy/medium only — junior screens rarely exceed this; skip hards.

| Weeks | Topic |
|---|---|
| 1–2 | Arrays + hashing |
| 3–4 | Two pointers + sliding window |
| 5–6 | Stacks + linked lists |
| 7–8 | Binary search + sorting |
| 9–10 | Trees + BFS/DFS |
| 11–12 | Heaps + intervals |
| 13–17 | Mixed timed sets — 2 problems in 60 min, Codility/HackerRank format |

### SQL (1 hr/week)

Joins → aggregations → window functions (`ROW_NUMBER`, `LAG`, running totals) → subqueries/CTEs. Source: LeetCode SQL50 or StrataScratch. **Target: any window-function question cold by Week 8** — serves Backend screens, the DS fallback, and FDE data plumbing at once.

### Backend kata (1 hr/week, rotating)

- Write pytest coverage for one AlloyNext endpoint
- Convert one sync path to async (asyncpg) and measure the difference
- Add one index to a real query and show the `EXPLAIN ANALYZE` delta
- Re-implement one small utility from memory — the 90-min defensibility rule applied to your own code

### Exit bars

- Week 4: 2 easy + 1 medium cold (feeds the Month-1 gate)
- Week 8: window functions cold; one 30-min timed pair passed
- Week 13: full 60-min timed set at pass level

---

## Exit gates — the only tests that matter

Every month has a gate. Miss any box and you slip a week rather than proceed on a broken foundation.

### Month 1 (Day 28)
- [ ] Derive gradient descent by hand — closed laptop, whiteboard
- [ ] Derive backprop for a 2-layer NN by hand — closed laptop, whiteboard
- [ ] Churn API live on AWS EC2 with a public URL
- [ ] ≥20 applications sent
- [ ] 2 easy + 1 medium DSA problems solved cold (drills track)
- [ ] B-tree indexing + transaction isolation levels whiteboarded (Day 9)
- [ ] Credit_Scorer LangGraph + MCP flow whiteboarded once

### Month 2 (Day 48)
- [ ] AWS SAA passed (or booked ≤ 1 week out)
- [ ] MedGemma calibration eval JSON committed
- [ ] RAGAS metrics explainable cold
- [ ] ≥40 cumulative applications
- [ ] One backend system-design rehearsal done (rate limiter or job scheduler — Day 39)
- [ ] SQL window functions cold (drills track Week-8 bar)

### Month 3 (Day 60.5)
- [ ] Flagship GraphRAG live with measured graph-vs-vector RAGAS comparison
- [ ] Blog post drafted (published in Week 14)
- [ ] ≥80 cumulative applications
- [ ] Real screens happening

### Month 4 (Nov 9 — Job-Ready Checkpoint)
- [ ] Can derive GD, backprop, and attention by hand
- [ ] AWS SAA-C03 passed
- [ ] Flagship live + evaluated + blogged
- [ ] Credit_Scorer + MedGemma + AlloyNext each pass the 90-min defensibility test
- [ ] ≥120 cumulative applications, real interviews in the calendar
- [ ] Every top-3 project has README + Loom + metrics front-loaded
- [ ] Backend whiteboard set (rate limiter, Postgres indexing, async pitfalls, debug walkthrough) drilled alongside the ML set

---

## How to use this doc

1. **Every morning:** open [`_sessions.md`](../_sessions.md) via the dashboard's Today tab quick-log widget. When you finish Block A, log the minutes and note. This drives the Learning tab's per-track balance view.
2. **After finishing a day's exercise:** create the suggested tutorial file under `tutorials/ai_ml/curriculum/`. Add your notes, highlight key derivations, tag with `defensible` when you can whiteboard it cold. The tutorials viewer's checklist auto-ticks progress.
3. **Every Sunday:** run the weekly review per [`02_DAILY_TEMPLATE.md`](02_DAILY_TEMPLATE.md). Look at the Learning tab heatmap — any track burning too hot or too cold?
4. **On defensibility miss:** log it in `_log.md` under the "Defensibility check" field. Revisit that concept during the next buffer day. Never carry a broken foundation forward.

Rigour beats velocity. If a day's exercise takes two days, take two days.
