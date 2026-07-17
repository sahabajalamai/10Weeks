# Tutorial #06: Dictionaries — AIML-Focused Practice Guide

**Tutorial Series**: #06 of 32 | **Category**: Fundamentals

---

## 0. Introduction

A **dictionary** maps **keys** to **values**. Where a list finds things by position (`data[0]`), a dictionary finds them by a meaningful label (`config["learning_rate"]`). That shift — from "the third item" to "the item named `learning_rate`" — is what makes dictionaries the backbone of configuration, lookups, and counting in real code. A set of hyperparameters, a mapping from word to token-ID, a tally of how often each label appears, the parsed contents of a JSON file: all dictionaries.

Dictionaries connect directly to what you just learned. Their keys must be **hashable**, which is exactly the immutability rule from Tutorial #05 (Gotcha 6) — strings, numbers, and tuples can be keys; lists cannot. Iterating a dictionary's `.items()` hands you a `(key, value)` tuple each step, the same unpacking from Tutorial #05, Problem 7. And the values are often lists (Tutorial #04), so a dict-of-lists is one of the most common data shapes you'll build.

**Prerequisites**: Tutorial #02 (types, hashability), Tutorial #04 (lists — dict values are often lists), and Tutorial #05 (tuples as keys, hashability).

**Time estimate**: 3–4 hours for the essentials, 5–6 with the `Counter`/`defaultdict` and from-scratch sections.

**After this tutorial you'll be able to**: create, access, update, and delete dict entries safely; choose between `d[key]` and `d.get(key)` deliberately; iterate keys, values, and items; build a dict up inside a loop (the counting/grouping pattern); and use tuple keys for coordinate-style lookups. Tutorial #07 (Sets) is the close cousin built on the same hashing idea, and Tutorial #30 (JSON & YAML) is essentially dictionaries on disk.

---

## 1. Practice Problems

Type each in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — Create and access *(~10 min)*
Make `config = {"lr": 0.01, "epochs": 100, "model": "resnet"}`. Print the learning rate with `config["lr"]`. Then print all the keys, all the values, and all the items.

### ⭐ Problem 2 — `get` vs `[]` *(~15 min)*
Using the same `config`, try `config["dropout"]` and observe the `KeyError`. Then use `config.get("dropout")` (returns `None`) and `config.get("dropout", 0.5)` (returns the default `0.5`). Explain when you'd pick each.

### ⭐ Problem 3 — Add and update *(~10 min)*
Add a new entry `config["batch_size"] = 32`. Update `config["lr"] = 0.001`. Then merge in several at once with `config.update({"seed": 42, "epochs": 200})`. Print the result.

### ⭐ Problem 4 — Remove entries *(~15 min)*
From `config`, `del config["seed"]`. Then use `config.pop("dropout", None)` to remove a key safely whether or not it exists (note `pop` returns the value, or the default). Explain why `pop` with a default is safer than `del` for uncertain keys.

### ⭐ Problem 5 — Membership and iteration *(~15 min)*
Check whether `"lr"` is `in config` (membership tests *keys*, from Tutorial #02). Then loop three ways: over `config` (keys), over `config.values()`, and over `config.items()` unpacking `for key, value in ...`.

### ⭐ Problem 6 — Build a dict in a loop: word counts *(~20 min)*
Given `words = ["the", "cat", "the", "mat", "the", "cat"]`, build a dictionary mapping each word to its count. Use `counts[word] = counts.get(word, 0) + 1` so missing words start at zero. This counting idiom is everywhere — class distributions, token frequencies, error tallies.

### ⭐ Problem 7 — Items unpacking *(~10 min)*
Given `scores = {"alice": 0.91, "bob": 0.78, "carol": 0.95}`, loop over `.items()` and print `"alice: 0.91"` style lines. Then find the name with the highest score by iterating items and tracking the best.

### ⭐ Problem 8 — Tuple keys *(~15 min)*
This is the payoff from Tutorial #05. Build `grid = {(0, 0): "start", (2, 3): "goal"}` keyed by coordinate tuples. Look up `grid[(2, 3)]`. Then confirm that trying to use a list `[0, 0]` as a key raises `TypeError`, and say why (hashability).

### ○ Problem 9 — Grouping with `setdefault` or `defaultdict` *(~25 min)*
Given pairs `[("fruit", "apple"), ("veg", "carrot"), ("fruit", "pear")]`, build a dict mapping each category to a *list* of its items: `{"fruit": ["apple", "pear"], "veg": ["carrot"]}`. Do it once with `setdefault(category, []).append(item)`, then again with `collections.defaultdict(list)`. Compare.

### ○ Problem 10 — `Counter` for frequencies *(~15 min)*
Redo Problem 6 using `collections.Counter(words)`. Then call `.most_common(2)` to get the two most frequent words. Note how much shorter this is than the manual loop.

### ○ Problem 11 — Merging dicts *(~15 min)*
Given `defaults = {"lr": 0.01, "epochs": 100}` and `overrides = {"lr": 0.001}`, produce a merged dict where overrides win, using the `|` operator (`defaults | overrides`, Python 3.9+). Confirm `defaults` is unchanged. This is the config-override pattern you'll use constantly.

### ○ Problem 12 — Nested dictionaries *(~20 min)*
Build a nested config: `{"model": {"name": "resnet", "layers": 50}, "train": {"lr": 0.01}}`. Access `cfg["model"]["layers"]`. Then safely read a possibly-missing nested value with chained `.get(...)`.

### ○ Problem 13 — From scratch: vocabulary builder *(~30 min)*
Close your other files. From blank, write `build_vocab(tokens: list[str]) -> dict[str, int]` that maps each *unique* token to a unique integer ID (0, 1, 2, …) in first-seen order, skipping duplicates. Handle an empty list (return `{}`). This is the literal first step of turning text into model input.

---

## 2. Quick Reference

### Creating and accessing

```python
empty = {}
config = {"lr": 0.01, "epochs": 100}
from_pairs = dict([("a", 1), ("b", 2)])     # from (key, value) pairs

config["lr"]            # 0.01  -> KeyError if key absent
config.get("lr")        # 0.01  -> None if absent
config.get("lr", 0.5)   # 0.01  -> 0.5 if absent (your default)
```

### Adding, updating, removing

```python
config["batch"] = 32                  # add or overwrite
config.update({"seed": 42})           # merge several in
del config["seed"]                    # remove (KeyError if absent)
config.pop("seed", None)              # remove and return (safe with default)
config.clear()                        # empty it
```

### Iterating

```python
for key in config: ...                # keys (default)
for value in config.values(): ...
for key, value in config.items(): ... # (key, value) tuples — unpack them
"lr" in config                        # membership tests KEYS
len(config)                           # number of entries
```

### Keys must be hashable

Valid keys: `str`, `int`, `float`, `bool`, `tuple` (of immutables). **Invalid**: `list`, `dict`, `set` — they're mutable, so unhashable (Tutorial #05, Gotcha 6).

### Handy tools from `collections`

```python
from collections import Counter, defaultdict

Counter(["a", "b", "a"])              # Counter({'a': 2, 'b': 1})
Counter(words).most_common(3)         # top 3 (key, count) pairs

groups = defaultdict(list)            # missing key auto-creates an empty list
groups["x"].append(1)                 # no KeyError, no setdefault needed
```

### Merging (Python 3.9+)

```python
merged = defaults | overrides         # new dict; right side wins on conflicts
defaults |= overrides                 # in-place merge
```

> **Looking ahead:** building `{k: f(k) for k in keys}` is a *dict comprehension* (Tutorial #17). For now, the explicit loop is clear and fine.

---

### Progressive examples

**Example A — minimal: a config lookup with a safe default**

```python
def get_lr(config: dict[str, float]) -> float:
    """Read learning rate, falling back to a sensible default
    if it's not in the config — no KeyError."""
    return config.get("lr", 0.01)


print(get_lr({"lr": 0.005}))   # 0.005
print(get_lr({}))              # 0.01
```

**Example B — adds the build-in-a-loop counting pattern**

```python
def count_labels(labels: list[str]) -> dict[str, int]:
    """Tally how many times each label appears.
    .get(label, 0) lets a new label start at zero cleanly."""
    counts: dict[str, int] = {}
    for label in labels:
        counts[label] = counts.get(label, 0) + 1
    return counts


print(count_labels(["cat", "dog", "cat", "cat"]))   # {'cat': 3, 'dog': 1}
```

**Example C — adds grouping with defaultdict**

```python
from collections import defaultdict


def group_by_first_letter(words: list[str]) -> dict[str, list[str]]:
    """Group words by their first letter. defaultdict(list) means
    a missing key auto-creates an empty list to append to."""
    groups: dict[str, list[str]] = defaultdict(list)
    for word in words:
        if word:                       # skip empty strings (Tutorial #02 truthiness)
            groups[word[0]].append(word)
    return dict(groups)                # convert back to a plain dict for the caller


print(group_by_first_letter(["apple", "ant", "bear"]))
# {'a': ['apple', 'ant'], 'b': ['bear']}
```

**Example D — production-ish: merge config with defaults and validate**

```python
def build_config(overrides: dict | None = None) -> dict:
    """Start from defaults, apply user overrides, validate.
    overrides defaults to None (NOT {}) — see Tutorial #08 on why
    a mutable default argument would be a bug."""
    defaults = {"lr": 0.01, "epochs": 100, "batch_size": 32}
    config = defaults | (overrides or {})   # right side wins; None -> {}

    if config["lr"] <= 0:
        raise ValueError("lr must be positive.")
    if config["epochs"] < 1:
        raise ValueError("epochs must be at least 1.")
    return config


print(build_config({"lr": 0.001}))
# {'lr': 0.001, 'epochs': 100, 'batch_size': 32}
```

---

## 3. Why It Matters

- **Configuration is dictionaries.** Hyperparameters, model settings, and run options are almost always passed around as dicts, and the defaults-plus-overrides pattern in Example D is how nearly every training script decides its settings. Reading and merging configs safely is daily work.

- **Counting and grouping are dictionaries.** Class distributions ("how many of each label?"), token frequencies, error tallies — all the build-in-a-loop counting pattern from Example B, or its one-liner cousin `Counter`. When you check whether a dataset is imbalanced, you're building a count dict.

- **Lookups and mappings are dictionaries.** Turning text into model input means mapping each token to an integer ID (Problem 13) — a dict. Mapping class indices back to human-readable label names is a dict. These vocab/label maps are everywhere in NLP and classification.

- **`get` vs `[]` is a correctness decision.** `d[key]` says "this key must exist — crash loudly if not." `d.get(key, default)` says "it might be missing, here's the fallback." Choosing the wrong one gives you either crashes on optional fields or silent `None`s that propagate into your math (Gotcha 4).

- **JSON is dictionaries.** API responses, model metadata, and config files in JSON parse into nested dicts and lists. Tutorial #30 makes that explicit, but the navigation skill — `data["results"][0]["score"]`, safely — is the nested-dict work from Problem 12.

You won't force ML framing onto `{"a": 1}` — sometimes it's just a tiny map. But configs, counts, and vocabularies are genuine, constant uses where the dictionary is the natural and correct tool.

---

## 4. Gotchas

### Gotcha 1 — `d[missing]` raises `KeyError`

```python
# WRONG: assuming a key is present
config = {"lr": 0.01}
dropout = config["dropout"]      # KeyError: 'dropout'
```
```python
# RIGHT: use get() with a default, or check membership first
dropout = config.get("dropout", 0.0)     # 0.0 if absent
if "dropout" in config:
    dropout = config["dropout"]
```
**Why**: Subscripting with a key that doesn't exist raises immediately. That's correct when the key *must* exist, but a crash when it's optional.
**Takeaway**: Required key → `d[key]`; optional key → `d.get(key, default)` or an `in` check.

### Gotcha 2 — Keys must be hashable; lists can't be keys

```python
# WRONG: a list key
positions = {}
positions[[0, 1]] = "start"      # TypeError: unhashable type: 'list'
```
```python
# RIGHT: use an immutable tuple
positions[(0, 1)] = "start"      # works — tuples are hashable
```
**Why**: Dict keys must be hashable, which requires immutability (Tutorial #05, Gotcha 6). Lists, dicts, and sets are mutable and therefore unusable as keys.
**Takeaway**: For composite keys (coordinates, ID pairs), use a tuple of immutable values.

### Gotcha 3 — Don't change a dict's size while iterating it

```python
# WRONG: deleting during iteration
counts = {"a": 0, "b": 3, "c": 0}
for key in counts:
    if counts[key] == 0:
        del counts[key]          # RuntimeError: dictionary changed size during iteration
```
```python
# RIGHT: iterate over a snapshot of the keys
for key in list(counts):         # list() takes a copy of the keys first
    if counts[key] == 0:
        del counts[key]
```
**Why**: Modifying the dict's structure mid-loop invalidates the iterator and raises `RuntimeError` (the dict-and-set version of Tutorial #03, Gotcha 1).
**Takeaway**: Iterate over `list(d)` or `list(d.items())` when you'll add or remove keys inside the loop.

### Gotcha 4 — `get` returns `None` silently when there's no default

```python
# WRONG: a missing key silently becomes None and breaks math later
config = {"lr": 0.01}
epochs = config.get("epochs")    # None — no error here...
total = epochs * 2               # TypeError much later, far from the cause
```
```python
# RIGHT: supply a default that makes sense
epochs = config.get("epochs", 100)
```
**Why**: `get` without a default returns `None` rather than raising, so the failure surfaces later, somewhere confusing. Also note the default is always evaluated — `d.get(k, expensive())` calls `expensive()` even when `k` is present.
**Takeaway**: Give `get` a real default whenever the value will be used downstream.

### Gotcha 5 — `keys()`, `values()`, `items()` are live views, not lists

```python
# WRONG: treating a view like a list
config = {"lr": 0.01, "epochs": 100}
keys = config.keys()
first = keys[0]                  # TypeError: not subscriptable
```
```python
# RIGHT: materialize a list if you need indexing
keys = list(config.keys())
first = keys[0]                  # 'lr'
```
**Why**: These return dynamic *views* that reflect later changes to the dict and can't be indexed. They're great for iterating and membership, not for positional access.
**Takeaway**: Wrap a view in `list(...)` when you need to index it or freeze it.

### Gotcha 6 — `d.get(k, []).append(x)` doesn't persist

```python
# WRONG: the appended-to list is thrown away
groups = {}
groups.get("fruit", []).append("apple")   # appends to a throwaway list
print(groups)                              # {} — nothing was stored!
```
```python
# RIGHT: setdefault stores the list, or use defaultdict
groups.setdefault("fruit", []).append("apple")   # stores AND returns the list
print(groups)                                     # {'fruit': ['apple']}
```
**Why**: `get` returns a temporary default that isn't placed into the dict, so mutating it has no lasting effect. `setdefault` inserts the default *and* returns the stored object.
**Takeaway**: To accumulate into dict values, use `setdefault` or `defaultdict(list)` — never `get`.

---

## 5. Learning Path

**Suggested pacing**: Problems 1–8 are the essential core and a solid first session. The must-haves are `get` vs `[]` (Problem 2), the build-in-a-loop counting pattern (Problem 6), items unpacking (Problem 7), and tuple keys (Problem 8). Then pick up `defaultdict`/`Counter` (9–10) — they make the manual patterns dramatically shorter — and finish with the vocabulary builder (Problem 13).

**Self-check before continuing** — without notes, can you:
- Read a key with a safe default, and say when you'd use `d[key]` instead?
- Build a word-count dict from a list using the `.get(word, 0) + 1` idiom?
- Loop over a dict three ways (keys, values, items) and unpack `.items()`?
- Explain why a tuple can be a key but a list can't?
- Fix a "dictionary changed size during iteration" error?

If any are shaky, redo that problem — blank-file recall is the bar, not recognition.

**What's next**: Tutorial #07 (Sets) is dictionaries' close cousin — built on the same hashing machinery, but storing only unique keys with no values. It's the right tool for deduplication and fast membership tests (and it finally explains the "membership is fast" claim from Tutorial #01). Later, Tutorial #30 (JSON & YAML) shows these same dicts living in files and travelling over networks.
