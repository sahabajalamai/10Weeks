# The Ultimate 10-Week ML/AI/LLM Job-Ready Curriculum & Tracker

**Version**: 3.0 (2026 Enhanced)
**Last Updated**: January 2026
**Philosophy**: Depth over Breadth, Code over Theory, Portfolio-Driven, Evaluation-First.

---

## 📋 Curriculum Overview

**Total Duration:** 10.5 weeks (285-340 hours)
**Daily Time Commitment:** 4-6 hours/day, 6-7 days/week
**Target Roles:** ML Engineer, AI Engineer, LLM Engineer
**Specialization:** GraphRAG & Advanced Retrieval Systems

**Key Differentiators:**
- ✅ **Strategic Deep Dives**: Gradient Descent, Backpropagation, and Transformers built *from scratch*.
- ✅ **GraphRAG Specialization**: A massive competitive advantage in 2026.
- ✅ **8+ Portfolio Projects**: 3 deployed to production.
- ✅ **Integrated MLOps**: Docker, FastAPI, and Experiment Tracking from Week 1.

### 🆕 2026 Enhancement Modules (Integrated)
| Module | Week | Time Added | Salary Impact |
|--------|------|------------|---------------|
| **Evaluation Frameworks** (DeepEval, RAGAS) | 5 | +6 hours | +$15K |
| **DSPy & Programmatic Prompts** | 5 | +4 hours | +$10K |
| **Multimodal RAG** (ColPali) | 7 | Replaces Day 45 | +$12K |
| **Observability & Tracing** (LangSmith) | 9 | +4 hours | +$12K |
| **Inference Optimization** (vLLM) | 10 | +3.5 hours | +$8K |
| **Responsible AI & Security** | 10 | +3.5 hours | +$10K |

---

## 📚 Pre-Requisites & Setup

### Essential Prerequisites
- **Python:** Intermediate (Functions, OOP, NumPy, Pandas)
- **SQL:** Basic queries, JOINs
- **Math:** Basic calculus awareness (derivatives)

### Week 0: Environment Setup
```bash
# Core Libraries
pip install numpy pandas scikit-learn matplotlib seaborn
pip install torch torchvision transformers datasets
pip install langchain openai pinecone-client chromadb
pip install fastapi uvicorn mlflow wandb
```

### 🆕 2026 Enhancement Setup (Required for Weeks 5, 7, 9, 10)

**Hardware Requirements:**
- GPU: 8GB+ VRAM for ColPali/vLLM (or use Google Colab Pro $10/month)
- RAM: 16GB+ for local model inference
- Storage: 20GB+ for model weights

**Account Setup (Free Tiers Sufficient):**
- [ ] **LangSmith**: https://smith.langchain.com (for observability)
- [ ] **HuggingFace**: https://huggingface.co (for model access)
- [ ] **OpenAI**: API key for GPT-4o evaluations (~$50-100 for exercises)

**Install Enhancement Dependencies:**
```bash
# Evaluation & DSPy (Week 5)
pip install deepeval ragas dspy-ai langsmith

# Multimodal RAG (Week 7)
pip install colpali-engine pdf2image Pillow

# Observability (Week 9)
pip install opentelemetry-sdk opentelemetry-instrumentation
pip install prometheus-client grafana-api redis

# Inference Optimization (Week 10)
pip install vllm bitsandbytes accelerate

# Responsible AI (Week 10)
pip install guardrails-ai presidio-analyzer presidio-anonymizer
```

**Troubleshooting:**
```bash
# If vLLM fails to install (Windows)
pip install vllm --extra-index-url https://download.pytorch.org/whl/cu118

# If ColPali fails
pip install colpali-engine --no-deps
pip install transformers>=4.40.0

# DSPy installation
pip install dspy-ai[all]
```

---

# 🗓️ PHASE 1: ML FOUNDATIONS & PRODUCTION BASICS.

## 📊 WEEK 1: CLASSICAL ML + GRADIENT DESCENT MASTERY
**Goals**: Master fundamental ML algorithms, derive Gradient Descent from scratch, pass technical screens.
**Enhancement**: This week includes a "Deep Dive" into Gradient Descent (Day 4).

### Day 1: ML Fundamentals & Linear Regression
**Time**: 4-5 hours
**Focus**: Supervised Learning, Cost Functions, Linear Algebra

- [ ] **Morning: Landscape & Concepts**
  - [ ] ML Workflow: Data → Features → Model → Eval → Deploy
  - [ ] Regression vs Classification distinction
  - [ ] Bias-Variance Tradeoff (Overfitting vs Underfitting)
- [ ] **Afternoon: Linear Regression**
  - [ ] Mathematical Intuition: $y = mx + b$ to $y = Wx + b$
  - [ ] Loss Function: Mean Squared Error (MSE) derivation
  - [ ] Implement Simple Linear Regression from scratch (NumPy)
  - [ ] Compare with `sklearn.linear_model.LinearRegression`
- [ ] **Exercise**: Gradient Descent for Linear Regression
  - [ ] Dataset: Boston or California Housing
  - [ ] Task: Implement gradient descent loop manually
  - [ ] Metric: Achieve $R^2 > 0.7$

### Day 2: Logistic Regression & Classification
**Time**: 5-6 hours
**Focus**: Probability, Classification, Cross-Entropy

- [ ] **Morning: Logistic Regression**
  - [ ] Sigmoid Function: $\sigma(z) = \frac{1}{1+e^{-z}}$
  - [ ] Probability interpretation
  - [ ] Binary Cross-Entropy Loss (Log Loss) intuition
- [ ] **Afternoon: Gradient Descent Variants**
  - [ ] Batch vs Stochastic (SGD) vs Mini-batch
  - [ ] Learning Rate effects (convergence vs divergence)
  - [ ] Visualization of decision boundaries
- [ ] **Exercise**: Spam Classifier
  - [ ] Dataset: SMS Spam Collection
  - [ ] Implement Logistic Regression from scratch
  - [ ] Compare with `sklearn` implementation

### Day 3: Decision Trees & Random Forests
**Time**: 5-6 hours
**Focus**: Non-linear models, Ensembling

- [ ] **Morning: Decision Trees**
  - [ ] Entropy & Information Gain (for ID3/C4.5)
  - [ ] Gini Impurity (for CART)
  - [ ] Pruning strategies (pre vs post)
- [ ] **Afternoon: Random Forests**
  - [ ] Bagging (Bootstrap Aggregating) concept
  - [ ] Feature Randomness
  - [ ] Out-of-Bag (OOB) Error
- [ ] **Exercise**: Titanic Survival Prediction
  - [ ] Train Single Tree vs Random Forest
  - [ ] Analyze Feature Importance
  - [ ] visualize tree structure (`graphviz`)

### 🔥 Day 4: GRADIENT DESCENT DEEP DIVE (Strategic Enhancement)
**Time**: 8-9 hours (The "Math Day")
**Goal**: Understand the engine of modern AI.

#### Morning: Mathematical Foundations
- [ ] **Read**: Calculus refresher (Chain rule, partial derivatives).
- [ ] **Hand Calculation**:
  - Function: $f(x) = x^2 - 4x + 5$
  - Derivative: $f'(x) = 2x - 4$
  - Start at $x_0 = 0, \alpha = 0.1$
  - [ ] **Perform 10 iterations on paper**.
  - [ ] Verify $x$ converges to 2.

#### Afternoon: Implementation & Verification
- [ ] **NumPy Implementation**:
  ```python
  def gradient_descent(grad_fn, start_x, lr, n_iter):
      x = start_x
      history = []
      for _ in range(n_iter):
          grad = grad_fn(x)
          x = x - lr * grad
          history.append(x)
      return x, history
  ```
- [ ] **Visualization**:
  - Plot the function curve.
  - Plot the "ball" rolling down the hill (the history points).
  - Experiment with large learning rates (observe oscillation/divergence).

### Day 5: XGBoost & Gradient Boosting
**Time**: 6-7 hours
**Focus**: The "King of Tabular Data".

- [ ] **Morning: Boosting Intuition**
  - [ ] Boosting vs Bagging (Sequential vs Parallel)
  - [ ] Residual Fitting: Model 2 corrects Model 1's errors
  - [ ] "Gradient" Boosting: Fitting negatives gradients
- [ ] **Afternoon: XGBoost Usage**
  - [ ] Hyperparameters: `max_depth`, `learning_rate`, `subsample`
  - [ ] Early Stopping to prevent overfitting
  - [ ] Feature Importance analysis
- [ ] **Exercise**: Fraud Detection (Part 1)
  - [ ] Dataset: Kaggle Credit Card Fraud
  - [ ] Implement XGBoost pipeline
  - [ ] Use `GridSearchCV` for tuning

### Day 6: Model Evaluation & Metrics
**Time**: 5-6 hours
**Focus**: Measuring success correctly.

- [ ] **Morning: Classification Metrics**
  - [ ] Confusion Matrix
  - [ ] Precision, Recall, F1-Score (Critical for imbalanced data)
  - [ ] ROC-AUC Curve
- [ ] **Afternoon: Evaluation Strategy**
  - [ ] K-Fold Cross-Validation
  - [ ] Stratified K-Fold (for imbalanced classes)
  - [ ] Time-series split (prevent lookahead bias)

### 🎯 Day 7: PROJECT - Fraud Detection System
**Time**: 8-10 hours
**Project**: **End-to-End Fraud Detection**

- [ ] **Data Pipeline**:
  - Load Kaggle Credit Card Fraud data.
  - Handle Class Imbalance (SMOTE or Class Weights).
  - Feature Engineering (Time of day, scaled Amount).
- [ ] **Model**:
  - Train tuned XGBoost model.
  - Track experiments with **MLflow** (Intro).
- [ ] **Evaluation**:
  - Achieve > 90% Recall (catch the fraud!).
  - Plot Confusion Matrix and ROC Curve.
- [ ] **Deliverable**: GitHub Repo with Notebook and README.

---

## 🛠️ WEEK 2: PRODUCTION ML & FEATURE ENGINEERING
**Goals**: MLOps basics, deploy first model (FastAPI + Docker), advanced Feature Engineering.

### Day 8: Data Preprocessing Deep Dive
- [ ] Missing Data: MCAR/MAR/MNAR types, Imputation (KNN, MICE).
- [ ] Scaling: Standard vs MinMax vs RobustScaler.
- [ ] Transformations: Log, Box-Cox, Yeo-Johnson for skewed data.

### Day 9: Feature Engineering Essentials
- [ ] Numerical: Binning, Polynomial features, Interaction terms.
- [ ] Categorical: One-Hot, Label, **Target Encoding** (watch for leakage!).
- [ ] Time-based: Cyclical encoding (sin/cos for hour/month).
- [ ] **Exercise**: Ames Housing Price prediction (Top 20% leaderboard goal).

### Day 10: Unsupervised Learning (Clustering & PCA)
- [ ] K-Means Clustering (Elbow method).
- [ ] DBSCAN (Density-based, handles noise).
- [ ] PCA (Dimensionality Reduction & Visualization).
- [ ] **Exercise**: Customer Segmentation analysis.

### Day 11: MLflow & Experiment Tracking ⭐
- [ ] Setup MLflow local server.
- [ ] Logging parameters, metrics, and artifacts.
- [ ] Model Registry ideas (Staging vs Production).
- [ ] **Task**: Refactor Week 1 Fraud project to log all runs to MLflow.

### Day 12: FastAPI & Model Serving
- [ ] **FastAPI Basics**: Routes, Pydantic models, Auto-docs (Swagger).
- [ ] **Inference Pattern**: Load model on startup (`lifespan`), predict endpoint.
- [ ] **Exercise**: Create an API for the Housing or Fraud model.
  - `POST /predict`: Accepts JSON, returns prediction.

### 🎯 Day 13-14: PROJECT - Deployed Churn Prediction
**Project**: **Telco Customer Churn Prediction (Production)**

- [ ] **Day 13: ML Pipeline**
  - Train XGBoost model on Telco Churn dataset.
  - Engineer 10+ features.
  - Log best model to MLflow.
- [ ] **Day 14: Deployment**
  - Create FastAPI wrapper.
  - **Dockerize** the application (`Dockerfile`).
  - Deploy to cloud (Render / Railway / HuggingFace Spaces).
  - **Deliverable**: Live API URL and public GitHub repo.

---

# 🧠 PHASE 2: DEEP LEARNING & NEURAL NETWORKS

## 🧬 WEEK 3: NEURAL NETWORKS + BACKPROP MASTERY
**Enhancement**: Massive deep dive into Backpropagation (Day 16).

### Day 15 (Mon): Neural Network Foundations
- [ ] Perceptrons & Logic Gates (XOR problem).
- [ ] Activation Functions: Sigmoid, Tanh, ReLU, LeakyReLU (Why non-linearity?).
- [ ] Architecture: Input, Hidden, Output layers.
- [ ] Universal Approximation Theorem intuition.

### 🔥 Day 16 (Tue): BACKPROPAGATION MASTERY (Strategic Enhancement)
**Time**: 12-13 hours (The "Physics of AI" Day)

#### Part 1: Hand Derivation
- [ ] **Chain Rule Refresher**: $\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}$
- [ ] **Network**: 2 Inputs, 2 Hidden (Sigmoid), 1 Output (Sigmoid).
- [ ] **Derive Gradients**:
  - `dL/d(Output)`
  - `dL/d(Weights_2)`
  - `dL/d(Hidden)`
  - `dL/d(Weights_1)`
- [ ] **Calculate**: Perform one full backward pass with pen and paper using specific numbers.

#### Part 2: Implementation
- [ ] **NumPy From Scratch**:
  ```python
  class NeuralNet:
      def backward(self, X, y, output):
          # Implement the derived formulas here
          pass
  ```
- [ ] **Gradient Checking**: Implement numerical gradient checking $(f(x+\epsilon) - f(x-\epsilon))/2\epsilon$ to verify your analytical gradients. **Crucial Step**.

### Day 17 (Wed): PyTorch Deep Dive
- [ ] Tensors vs NumPy arrays (GPU support).
- [ ] **Autograd**: How PyTorch does what you did yesterday automatically.
- [ ] `nn.Module`, `nn.Linear`, `optim.Adam`.
- [ ] **Exercise**: Re-implement the XOR network using PyTorch.

### Day 18 (Thu): CNNs & Computer Vision
- [ ] Convolution intuition (Filters, Kernels, Stride, Padding).
- [ ] Max Pooling & Average Pooling.
- [ ] Flattening & Fully Connected layers.
- [ ] **Exercise**: MNIST Digit Classifier (>98% accuracy).

### Day 19 (Fri): Regularization & Debugging
- [ ] Dropout (concept & implementation).
- [ ] Batch Normalization (stabilizing training).
- [ ] Debugging: Vanishing/Exploding gradients, Dead ReLUs.
- [ ] Learning Rate Scheduling.

### 🎯 Day 20-21 (Sat-Sun): PROJECT - CIFAR-10 Classifier
**Project**: **Image Classification with CNNs**

- [ ] Data Augmentation (RandomCrop, Flip, Rotation).
- [ ] Architecture: Build a VGG-style or ResNet-lite block.
- [ ] Training: Implement Early Stopping & Checkpointing.
- [ ] Evaluation: Confusion Matrix per class.
- [ ] **Deliverable**: Trained model with >80% Test Accuracy.

---

## 🤖 WEEK 4: TRANSFORMERS & ARCHITECTURE MASTERY
**Enhancement**: Build a GPT-style Transformer from scratch (Day 25).

### Day 22 (Mon): Attention Mechanism
- [ ] **Query, Key, Value** intuition.
- [ ] Scaled Dot-Product Attention formula: $softmax(\frac{QK^T}{\sqrt{d_k}})V$
- [ ] Implementation: Write the `attention()` function in PyTorch.

### Day 23 (Tue): Multi-Head Attention
- [ ] Why Multi-head? (Attending to different parts/subspaces).
- [ ] Concat & Linear projection.
- [ ] Positional Encodings (Sinusoidal vs Learned).

### Day 24 (Wed): Transformer Block & Normalization
- [ ] LayerNorm vs BatchNorm.
- [ ] Feed-Forward Networks (Pointwise).
- [ ] Residual Connections (The highway for gradients).
- [ ] Encoder vs Decoder architectures (BERT vs GPT).

### 🔥 Day 25 (Thu): TRANSFORMER FROM SCRATCH (Strategic Enhancement)
**Time**: 14-15 hours
**Goal**: Build the architecture that changed the world.

- [ ] **Build Components**:
  - `class ScaledDotProductAttention`
  - `class MultiHeadAttention`
  - `class PositionwiseFeedForward`
  - `class EncoderLayer`
  - `class DecoderLayer`
- [ ] **Assembly**:
  - Combine into full `Transformer` class.
- [ ] **Verify**:
  - Pass random tensors through to check shapes.
  - Overfit on a tiny dataset (e.g., copy task) to prove it learns.

### Day 26 (Fri): Tokenization
- [ ] BPE (Byte-Pair Encoding) algorithm walkthrough.
- [ ] WordPiece vs SentencePiece.
- [ ] HuggingFace `tokenizers` library.
- [ ] Special tokens: `[CLS]`, `[SEP]`, `[PAD]`, `[MASK]`.

### 🎯 Day 27-28 (Sat-Sun): PROJECT - "Mini-GPT" (Character Level)
**Project**: **Generative Language Model**

- [ ] **Data**: Shakespeare text or Paul Graham essays.
- [ ] **Model**: Decoder-only Transformer (built from scratch or PyTorch).
- [ ] **Training**: Next-character prediction objective.
- [ ] **Generation**: Implement `generate` loop with Temperature sampling.
- [ ] **Deliverable**: Model that generates pseudo-Shakespearean text.

---

# 🚀 PHASE 3: MODERN LLMs & FINE-TUNING

## WEEK 5: BERT, GPT & HUGGINGFACE ECOSYSTEM

### Day 29: BERT & Masked Language Modeling (MLM)
- [ ] BERT Architecture (Bidirectional Encoder).
- [ ] Pre-training tasks: MLM + Next Sentence Prediction.
- [ ] **Exercise**: Feature extraction from `bert-base-uncased`.

### Day 30: Fine-Tuning BERT
- [ ] `HuggingFace Trainer` API.
- [ ] Adding a Classification Head.
- [ ] **Exercise**: Fine-tune for Sentiment Analysis (IMDB/SST-2).

### Day 31: GPT & Text Generation Strategies
- [ ] Beam Search vs Greedy.
- [ ] Top-k and Top-p (Nucleus) Sampling.
- [ ] **Exercise**: Compare generation outputs with different parameters.

### Day 32: Advanced Prompting & Flow Engineering (DSPy)
- [ ] Zero-shot / Few-shot / Chain of Thought (CoT).
- [ ] **Structured Output**: Ensuring JSON reliability (Pydantic/Instructor).
- [ ] **DSPy Introduction**: Moving from "hand-written prompts" to "compiled prompts".
- [ ] **Exercise**: Build a DSPy module that optimizes its own instructions.

### Day 33: Function Calling
- [ ] OpenAI Tools/Functions API.
- [ ] Designing JSON schemas for tools.
- [ ] **Exercise**: Build a "Chat with Calculator" bot.

### 🎯 Day 34-35: PROJECT - Domain-Specific BERT Classifier + Evaluation Frameworks ⭐ ENHANCED
**Project**: **Production Text Classifier with Systematic Evaluation**

#### Day 34: Model Development
- [ ] **Data**: Legal text, Medical abstracts, or Customer Support tickets.
- [ ] **Fine-tuning**: Fine-tune a distilbert or roberta model.
- [ ] **Deployment**: Deploy via FastAPI + Docker.

#### Day 35: Evaluation Frameworks (NEW - 6 hours) 🆕
**Goal**: Build systematic evaluation that proves quality.

- [ ] **Morning: Evaluation Fundamentals**
  - [ ] The Testing Pyramid for LLMs (Exact Match → Semantic → LLM-as-Judge)
  - [ ] RAGAS Metrics: Faithfulness, Answer Relevance, Context Precision, Context Recall
  - [ ] Install: `pip install deepeval langsmith ragas`

- [ ] **Afternoon: Golden Dataset Creation**
  - [ ] The 20-Question Rule (40% Core, 30% Edge Cases, 20% Known Failures, 10% Pain Points)
  - [ ] Create golden dataset for your classifier (20+ test cases)
  - [ ] Implement baseline measurement

- [ ] **Key Implementation Pattern** (5 lines):
  ```python
  from deepeval import evaluate
  from deepeval.metrics import FaithfulnessMetric
  results = evaluate(test_cases, [FaithfulnessMetric(threshold=0.85)])
  ```
  📎 **Full code**: See `2026_AI_Engineering_Curriculum_Enhancement_Guide.md` Module 1

- [ ] **CI/CD Integration**:
  - [ ] Set up GitHub Action to run evals on every PR
  - [ ] Fail PR if any metric drops >5% from baseline

- [ ] **Deliverable**: HuggingFace Space demo + Evaluation Dashboard

---

## WEEK 6: PEFT & LoRA (FINE-TUNING LLMs)

### Day 36: PEFT Concepts
- [ ] Full Fine-tuning vs Parameter Efficient.
- [ ] Adapters, Prefix Tuning.
- [ ] **LoRA** (Low-Rank Adaptation) math intuition.

### Day 37-38: LoRA & QLoRA Deep Dive
- [ ] Quantization (4-bit/8-bit).
- [ ] `bitsandbytes` + `peft` libraries.
- [ ] **Exercise**: Fine-tune LLaMA-2/3 or Mistral 7B on a small instruction dataset (Alpaca format).

### Day 39: RLHF Overview
- [ ] Supervised Fine-Tuning (SFT) vs RLHF.
- [ ] Reward Models & PPO (Conceptual).
- [ ] DPO (Direct Preference Optimization) - The modern alternative.

### 🎯 Day 40-42: PROJECT - Fine-Tune Open Source LLM
**Project**: **Custom Instruction-Tuned Model**
- [ ] **Dataset**: Curate a custom dataset (e.g., Python code to SQL).
- [ ] **Training**: SFTTrainer (HuggingFace TRL).
- [ ] **Optimization**: Use QLoRA to fit on free colab GPU (T4).
- [ ] **Inference**: Merge adapters and run inference.
- [ ] **Deliverable**: Upload model to HuggingFace Hub.

---

# 🔍 PHASE 4: RAG & GRAPHRAG (THE SPECIALIZATION)

## WEEK 7: TRADITIONAL RAG & VECTOR DBs

### Day 43: RAG Fundamentals
- [ ] Retrieve-Augment-Generate flow.
- [ ] Embeddings: `sentence-transformers` (all-MiniLM, BGE).
- [ ] Vector Stores: ChromaDB vs Pinecone vs FAISS.

### Day 44: Document Processing & Chunking
- [ ] PDF Parsing (`unstructured`, `pypdf`).
- [ ] **Chunking Strategies**: Fixed size, Recursive Character, Semantic Chunking.
- [ ] **Exercise**: Compare retrieval quality of different chunk sizes.

### Day 45: Multimodal RAG Deep Dive ⭐ ENHANCED (Replaces "Advanced RAG")
**Time**: 7-8 hours
**Goal**: Handle real-world documents with charts, tables, images.

- [ ] **Morning: The Multimodal Problem**
  - [ ] Why text-only RAG fails (73% of financial info is in charts/tables)
  - [ ] OCR limitations (loses structure, relationships, visual patterns)
  - [ ] Cross-modal embedding intuition (CLIP shared embedding space)

- [ ] **Afternoon: ColPali Implementation**
  - [ ] Install: `pip install colpali-engine pdf2image`
  - [ ] Document-native retrieval (embed PDF pages as images)
  - [ ] MaxSim scoring formula: `score = Σᵢ max_j sim(qᵢ, dⱼ)`
  - [ ] **Exercise**: Build ColPali RAG for a financial report

- [ ] **Two-Index Strategy (Alternative)**:
  - [ ] Separate indices for text and images
  - [ ] GPT-4o-vision for image captioning
  - [ ] Combine context at retrieval time

- [ ] **Comparison Table**:
  | Approach | Text | Images | Tables | Complexity |
  |----------|------|--------|--------|------------|
  | Text-only RAG | ✅ | ❌ | ⚠️ | Low |
  | OCR + RAG | ✅ | ⚠️ | ⚠️ | Medium |
  | ColPali | ✅ | ✅ | ✅ | Medium-High |

- [ ] **Evaluation (REQUIRED)**:
  - [ ] Create 10 questions that REQUIRE visual understanding
  - [ ] Compare text-only vs multimodal accuracy
  - [ ] Target: Multimodal should beat text-only by >15%

### 🎯 Day 46-48: PROJECT - Production RAG System
**Project**: **"Chat with your PDF" (Advanced + Multimodal)**
- [ ] **Ingestion**: Upload PDF, chunk, embed, store in ChromaDB.
- [ ] **Retrieval**: Hybrid Search + Re-ranking + ColPali for images.
- [ ] **Generation**: GPT-4 or Local LLM answer generation.
- [ ] **Evaluation**: RAGAS pipeline with golden dataset (20+ questions).
- [ ] **UI**: Streamlit interface with confidence scores.
- [ ] **Deliverable**: Functional RAG app with citations and eval dashboard.

---

## 🌟 WEEK 8: GRAPHRAG & ADVANCED RETRIEVAL (FLAGSHIP)
**Goal**: Master the technology that differentiates you.

### Day 49: Graph Database Fundamentals (Neo4j)
- [ ] Property Graph Model (Nodes, Relationships, Properties).
- [ ] **Cypher Query Language** basics (`MATCH`, `RETURN`).
- [ ] **Exercise**: Model a movie database.

### Day 50: Knowledge Graphs from Text
- [ ] Entity Extraction (NER) using LLMs/Spacy.
- [ ] Relationship Extraction.
- [ ] Building a KG pipeline (`Text -> (Subject, Predicate, Object)`).

### Day 51: GraphRAG Concepts
- [ ] Vector Search limitations (Loss of structure/context).
- [ ] Microsoft GraphRAG methodology (Local vs Global communities).
- [ ] Hybrid Retrieval (Traversing the graph + Vector similarity).

### Day 52: LlamaIndex + Neo4j
- [ ] `KnowledgeGraphIndex` in LlamaIndex.
- [ ] `PropertyGraphIndex`.
- [ ] Integrating Neo4j as the Graph Store.

### 🎯 Day 53-55: PROJECT - GraphRAG System (Your Magnum Opus)
**Project**: **Complex Domain GraphRAG (e.g., Legal, Medical, Research)**
- [ ] **Pipeline**:
  - Ingest complex docs (e.g., 50 arXiv papers).
  - Extract Entities/Relations using GPT-4o-mini.
  - Store in Neo4j.
- [ ] **Query Engine**:
  - Implement "Graph Traversal" retrieval (Multi-hop).
  - Compare results vs Standard Vector RAG.
- [ ] **Viz**: Visualize the subgraph used for answering via `yfiles` or `pyvis`.
- [ ] **Deliverable**: Technical Blog Post Case Study (Critical portfolio piece).

---

# 🤖 PHASE 5: AGENTS & MLOPS

## WEEK 9: AGENTS & ORCHESTRATION

### Day 56: Agent Fundamentals (ReAct)
- [ ] Reason + Act loop.
- [ ] Tool use (Search, Calculator, API).
- [ ] **Exercise**: Build a raw ReAct loop in Python without libraries.

### Day 57: LangGraph & Orchestration
- [ ] **LangGraph**: Nodes, Edges, State Schemas.
- [ ] **Control Flow**: Conditional edges, loops.
- [ ] **Human-in-the-Loop**: Implementing checkpoints and "interrupt_before" for approval.
- [ ] **Exercise**: Build a workflow that pauses for user input before executing a tool.

### 🎯 Day 58-60: PROJECT - AI Research Agent
**Project**: **Autonomous Deep Research Agent**
- [ ] **Tools**: Tavily (Search), Scraper, Summarizer.
- [ ] **Workflow**: Plan -> Research -> Critique -> Refine.
- [ ] **Stack**: LangGraph + GPT-4o.
- [ ] **Deliverable**: Agent that produces markdown reports.

### Day 60.5: Observability & Tracing 🆕 (4 hours) ⭐ CRITICAL MODULE
**Goal**: Deep tracing for production LLM systems. Worth +$12K salary premium.

#### Part 1: LangSmith Setup (1 hour)
- [ ] Sign up at https://smith.langchain.com
- [ ] Create project and get API key
- [ ] Set environment variables: `LANGCHAIN_TRACING_V2`, `LANGCHAIN_API_KEY`
- [ ] Instrument RAG with `@traceable` decorator
- [ ] View traces: latency breakdown, token usage, failure points

#### Part 2: OpenTelemetry for LLMs (1.5 hours)
- [ ] Understand span hierarchy: Request → Retrieval → LLM Call → Response
- [ ] Implement nested spans with `tracer.start_as_current_span()`
- [ ] Add custom attributes:
  | Attribute | Purpose |
  |-----------|---------|
  | `input_tokens` | Cost tracking |
  | `model_version` | Debugging regressions |
  | `faithfulness_score` | Quality monitoring |

📎 **Full implementation**: See Enhancement Guide Module 4

#### Part 3: Drift Detection & Alerts (1 hour)
- [ ] Set up Prometheus metrics (faithfulness gauge, latency gauge)
- [ ] Implement weekly average tracking
- [ ] Create alert when weekly avg drops >5% from baseline
- [ ] Trigger automatic re-evaluation on golden dataset

#### Part 4: Grafana Dashboard (30 min)
- [ ] Create 4-panel dashboard:
  - Faithfulness Score (7-day rolling)
  - P99 Latency
  - Token Usage (Daily)
  - Error Rate

- [ ] **Exercise (REQUIRED)**:
  1. Add tracing to your Week 7 RAG project
  2. Run 50 queries and view traces in LangSmith
  3. Identify: Which component is slowest?
  4. Create Grafana dashboard
  5. Simulate drift and verify alert triggers

- [ ] **Interview Prep**:
  - Q: "How do you debug a slow RAG system?" → Instrument with spans, identify bottleneck
  - Q: "How do you detect model drift?" → Track faithfulness weekly, alert on >5% drop

---

## WEEK 10: PRODUCTION MLOPS & SYSTEM DESIGN

### Day 61: Docker & Containerization (Review)
- [ ] Multi-stage builds.
- [ ] Optimizing layers for ML models.

### Day 62: CI/CD for ML
- [ ] GitHub Actions.
- [ ] Formatting (`black`), Linting (`ruff`), Testing (`pytest`).

### Day 62.5: Inference Optimization 🆕 (3.5 hours)
**Goal**: Reduce costs from $37K/month to $3K/month.

- [ ] **Cost Analysis**:
  - [ ] Calculate current API costs (tokens × price)
  - [ ] Identify optimization opportunities

- [ ] **Quantization**:
  - [ ] 8-bit vs 4-bit trade-offs
  - [ ] AWQ vs GPTQ vs GGUF formats
  - [ ] **Exercise**: Quantize Llama-3-8B to 4-bit

- [ ] **vLLM Deployment** (illustrative):
  ```python
  from vllm import LLM, SamplingParams
  llm = LLM(model="meta-llama/Llama-3-8B-Instruct", quantization="awq")
  ```

- [ ] **Caching Strategy**:
  - [ ] Redis for exact match caching (hash query → cached response)
  - [ ] Semantic caching (embed query → find similar cached queries)
  - [ ] Cache invalidation: TTL-based, event-based, manual
  - [ ] Expected impact: ~57% latency reduction on blended traffic
  
  📎 **Full RAGCache implementation**: See Enhancement Guide Module 4

### Day 63: Monitoring & Observability
- [ ] Drift Detection (Evidently AI).
- [ ] Prometheus + Grafana metrics (Latency, Throughput).

### Day 63.5: Responsible AI & Security 🆕 (3.5 hours)
**Goal**: Prevent the $2M fine and Twitter disaster.

- [ ] **Prompt Injection Defense**:
  - [ ] Red flags: "ignore previous", "system prompt", "forget"
  - [ ] Input validation layer
  - [ ] Indirect injection via documents (RAG vulnerability)

- [ ] **PII Detection & Redaction**:
  ```python
  from presidio_analyzer import AnalyzerEngine
  from presidio_anonymizer import AnonymizerEngine
  
  analyzer = AnalyzerEngine()
  results = analyzer.analyze(
      text="My SSN is 123-45-6789",
      entities=["US_SSN", "EMAIL_ADDRESS", "PHONE_NUMBER"]
  )
  # Redact before processing
  ```

- [ ] **Guardrails Implementation**:
  - [ ] Install: `pip install guardrails-ai`
  - [ ] Toxic language detection
  - [ ] Output validation (no legal/medical advice)

- [ ] **Compliance Basics**:
  - [ ] GDPR: Data minimization, right to erasure
  - [ ] AI Act: Risk classification, documentation requirements

### 🎯 Day 64-66: PORTFOLIO POLISH & FINAL LAUNCH
- [ ] **Readme Overhaul**: Ensure every project has a killer README.
- [ ] **Demo Videos**: Record 1-2 min Looms for your top 3 projects.
- [ ] **Metrics Highlight**: Add RAGAS scores, latency numbers, cost savings.
- [ ] **Resume Update**: Highlight "GraphRAG", "Evaluation-First", "Production-Deployed".
- [ ] **Applications**: Start applying!

---

## 🎓 SUCCESS METRICS (2026 Enhanced)

### Technical Competency
- [ ] Can implement Backprop and Transformers from scratch on a whiteboard.
- [ ] Can explain RAGAS metrics and when to use each.
- [ ] Can design a cost-optimized inference system.
- [ ] Can defend against prompt injection attacks.

### Portfolio Quality
- [ ] 3 Deployed Apps with live URLs
- [ ] 1 GraphRAG Case Study (your flagship)
- [ ] Evaluation dashboards for each project
- [ ] Cost/latency analysis documentation

### Interview Readiness
- [ ] System Design: "Design a RAG system for 1M users" (with cost breakdown)
- [ ] Behavioral: STAR format responses prepared
- [ ] Live Coding: LangGraph state machines, evaluation pipelines

**Job Ready Status**: You are not just an "API wrapper" dev; you are an **Engineer who ships production-grade, cost-optimized, evaluated, and secure AI systems**.

---

## 📚 2026 Enhancement Resources

### Official Documentation
- **DeepEval:** https://docs.confident-ai.com/
- **DSPy:** https://github.com/stanfordnlp/dspy
- **ColPali:** https://github.com/illuin-tech/colpali
- **vLLM:** https://docs.vllm.ai/
- **Guardrails AI:** https://docs.guardrailsai.com/
- **LangSmith:** https://docs.smith.langchain.com/

### Installation Command (All Enhancements)
```bash
pip install deepeval langsmith ragas colpali-engine vllm guardrails-ai presidio-analyzer presidio-anonymizer
```