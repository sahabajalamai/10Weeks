# Tutorial #07: Sets — AIML-Focused Practice Guide

**Tutorial Series**: #07 of 32 | **Category**: Fundamentals

---

## 0. Introduction

A **set** is an unordered collection of **unique** elements. Two properties define it: it never holds duplicates, and it can tell you whether something is a member almost instantly. If a list is "these items, in this order, duplicates and all," a set is "the distinct things, no order, no repeats." That makes sets the right tool for two extremely common jobs: removing duplicates, and checking "is this in here?" fast.

Sets are built on the same machinery as dictionary keys (Tutorial #06): elements must be **hashable**, which is the immutability rule from Tutorial #05 yet again. That shared foundation is also the answer to a question left open back in Tutorial #01 — why membership testing on a set or dict is roughly constant-time while on a list it's slow. A set stores its elements by their hash, so checking membership jumps more or less straight to the right spot instead of scanning every item. For a list of a million tokens, `x in big_list` may compare against all million; `x in big_set` does not.

**Prerequisites**: Tutorial #02 (hashability), Tutorial #04 (lists — you'll deduplicate them), and Tutorial #06 (dictionaries — same hashing kin).

**Time estimate**: 2–3 hours for the essentials, 3–4 with the set-algebra and from-scratch sections.

**After this tutorial you'll be able to**: create sets (and avoid the empty-set trap), deduplicate a list in one step, test membership efficiently, and combine sets with union, intersection, and difference to answer "what's shared / unique / missing" between two collections. Tutorial #08 (Functions) closes out the Fundamentals block, and the set operations here reappear whenever you compare predicted labels against actual ones.

---

## 1. Practice Problems

Type each in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — Create a set and deduplicate *(~10 min)*
Make `s = {1, 2, 3}` directly. Then take a list with repeats, `nums = [1, 2, 2, 3, 3, 3]`, and convert it to a set with `set(nums)` — observe the duplicates vanish. This one-liner is the most common reason to reach for a set.

### ⭐ Problem 2 — The empty-set trap *(~10 min)*
Try `empty = {}` and print its type — it's a `dict`, not a set! Create an actual empty set with `empty = set()`. Write a comment noting that `{}` always means an empty dictionary.

### ⭐ Problem 3 — `add`, `discard`, `remove` *(~15 min)*
Start with `tags = {"nlp", "vision"}`. `add` `"audio"`. `discard` `"vision"`. Try `remove("missing")` and observe the `KeyError`, then do `discard("missing")` and observe that it's silent. Note the difference.

### ⭐ Problem 4 — Membership, and why it's fast *(~15 min)*
Given `stop_words = {"the", "a", "an", "is"}`, check whether `"the"` and `"cat"` are in the set. Then write a comment explaining (from the intro) why `word in stop_words` is faster than the same check against a list — this answers the open question from Tutorial #01.

### ⭐ Problem 5 — Union and intersection *(~15 min)*
Given `model_a = {"cat", "dog", "bird"}` and `model_b = {"dog", "bird", "fish"}`: compute their union (`|`, all labels either model predicts) and intersection (`&`, labels both predict). Print both.

### ⭐ Problem 6 — Difference and symmetric difference *(~15 min)*
With the same two sets: compute `model_a - model_b` (in A but not B), `model_b - model_a` (in B but not A), and `model_a ^ model_b` (in exactly one of them). Describe in words what each result means.

### ⭐ Problem 7 — Build a vocabulary of unique tokens *(~20 min)*
Given `tokens = ["the", "cat", "sat", "the", "mat", "cat"]`, build the set of unique tokens and print how many there are (`len`). This is the "vocabulary size" of a text — a number you compute constantly in NLP. (Compare with Tutorial #06's vocab builder, which also assigns IDs; a set just gives you the distinct tokens.)

### ○ Problem 8 — Subset and superset *(~15 min)*
Given `required = {"name", "age"}` and `provided = {"name", "age", "email"}`, check whether all required fields are present using `required <= provided` (subset). Then check `provided >= required` (superset). This is a clean way to validate that a record has the fields you need.

### ○ Problem 9 — `frozenset` as a key or element *(~15 min)*
Create a `frozenset({"a", "b"})` and use it as a dictionary key (a regular set can't be a key — it's mutable). Confirm a normal set raises `TypeError` as a key but a `frozenset` works. Connect this to hashability (Tutorial #05).

### ○ Problem 10 — Compare predictions to ground truth *(~20 min)*
Given `actual = {"cat", "dog", "bird"}` (the true labels in an image) and `predicted = {"cat", "dog", "fish"}`, use set operations to find: correctly predicted labels (intersection), missed labels (in actual but not predicted), and false predictions (in predicted but not actual). This is the set-theory view of a multi-label evaluation.

### ○ Problem 11 — Elements must be hashable *(~10 min)*
Try to `add([1, 2])` (a list) to a set and observe the `TypeError`. Then add a tuple `(1, 2)` instead and watch it succeed. Explain why, tying back to dict keys (Tutorial #06).

### ○ Problem 12 — From scratch: dataset comparison *(~30 min)*
Close your other files. From blank, write `compare_features(train: list[str], test: list[str]) -> dict` that returns a dict with three keys: `"common"` (features in both, as a sorted list), `"train_only"`, and `"test_only"`. Convert the inputs to sets, do the set algebra, and sort the results for readable output. This is a real check before training: do my train and test sets share the features I expect?

---

## 2. Quick Reference

### Creating sets

```python
s = {1, 2, 3}            # set literal (needs at least one element)
empty = set()            # the ONLY way to make an empty set — {} is a dict!
from_list = set([1, 1, 2])   # {1, 2} — duplicates dropped
chars = set("hello")     # {'h', 'e', 'l', 'o'}
```

### Adding and removing

```python
s.add(x)                 # add one element (no-op if already present)
s.discard(x)             # remove if present — safe, no error if absent
s.remove(x)              # remove — KeyError if absent
s.pop()                  # remove and return an arbitrary element
s.clear()                # empty it
```

### Set operations (return a **new** set)

| Operation | Operator | Method | Meaning |
|---|---|---|---|
| Union | `a \| b` | `a.union(b)` | In either set |
| Intersection | `a & b` | `a.intersection(b)` | In both sets |
| Difference | `a - b` | `a.difference(b)` | In `a` but not `b` |
| Symmetric difference | `a ^ b` | `a.symmetric_difference(b)` | In exactly one |

### Comparisons

```python
a <= b      # is a a subset of b?
a >= b      # is a a superset of b?
x in s      # membership — roughly O(1), the set's superpower
len(s)      # number of unique elements
```

### Key facts

- Elements must be **hashable** (immutable): numbers, strings, tuples — *not* lists or dicts.
- Sets are **unordered**: no indexing (`s[0]` is a `TypeError`).
- `frozenset` is an immutable set — it *can* be a dict key or live inside another set.

> **Looking ahead:** `{x for x in data if cond}` is a *set comprehension* (Tutorial #17). For now, `set(...)` and a loop are clear and enough.

---

### Progressive examples

**Example A — minimal: deduplicate**

```python
def unique_tokens(tokens: list[str]) -> set[str]:
    """The classic one-liner: a set drops duplicates instantly."""
    return set(tokens)


print(unique_tokens(["a", "b", "a", "c", "b"]))   # {'a', 'b', 'c'}
```

**Example B — adds fast membership filtering**

```python
def remove_stop_words(tokens: list[str], stop_words: set[str]) -> list[str]:
    """Keep only tokens NOT in the stop-word set. Membership against a
    set stays fast even when stop_words is large."""
    return [t for t in tokens if t not in stop_words]


stops = {"the", "a", "is", "of"}
print(remove_stop_words(["the", "cat", "is", "fast"], stops))   # ['cat', 'fast']
```

**Example C — adds set algebra to compare collections**

```python
def label_report(actual: set[str], predicted: set[str]) -> dict[str, set[str]]:
    """Compare predicted labels to the truth using set operations."""
    return {
        "correct": actual & predicted,     # in both
        "missed": actual - predicted,      # should have predicted, didn't
        "false": predicted - actual,       # predicted, shouldn't have
    }


print(label_report({"cat", "dog", "bird"}, {"cat", "dog", "fish"}))
# {'correct': {'cat', 'dog'}, 'missed': {'bird'}, 'false': {'fish'}}
```

**Example D — production-ish: compare two datasets' features**

```python
def compare_features(train: list[str], test: list[str]) -> dict[str, list[str]]:
    """Surface feature mismatches between splits before training.
    Sorting makes the output deterministic and readable
    (sets themselves have no order)."""
    train_set, test_set = set(train), set(test)
    return {
        "common": sorted(train_set & test_set),
        "train_only": sorted(train_set - test_set),
        "test_only": sorted(test_set - train_set),
    }


report = compare_features(
    train=["age", "income", "score"],
    test=["age", "income", "region"],
)
print(report)
# {'common': ['age', 'income'], 'train_only': ['score'], 'test_only': ['region']}
```

---

## 3. Why It Matters

- **Deduplication is a one-liner.** Counting unique users, distinct tokens, or the number of classes in a dataset is `len(set(...))`. The vocabulary *size* of a corpus, the number of *distinct* labels — all sets. It replaces fiddly manual loops with a single, obviously-correct expression.

- **Fast membership scales.** Filtering against stop words, an allow-list of valid labels, or a set of already-seen IDs stays fast as the collection grows, because set membership is roughly constant-time (the intro's answer to Tutorial #01's open question). The same filter against a list gets linearly slower — a real performance cliff when "seen IDs" reaches millions.

- **Set algebra answers comparison questions directly.** "Which labels did we get right, miss, and hallucinate?" is intersection, difference, and difference (Example C) — the set-theory skeleton behind multi-label precision/recall. "Do train and test share the same features?" is Example D, a genuine pre-training sanity check that catches schema drift before it corrupts results.

- **Subset checks validate structure.** "Does this record contain all required fields?" is `required <= set(record)`. It's a compact, readable way to enforce that an input has what your code needs.

- **`frozenset` extends the reach.** When you need a set that can itself be a dictionary key or a member of another set — caching by a *combination* of features, for instance — `frozenset` provides an immutable, hashable version.

You won't force ML framing onto `{1, 2, 3}` — sometimes it's just three numbers. But dedup, fast lookups, and label/feature comparisons are honest, frequent uses where the set is exactly the right structure.

---

## 4. Gotchas

### Gotcha 1 — `{}` is an empty dict, not an empty set

```python
# WRONG: this is a dictionary
s = {}
s.add(1)            # AttributeError: 'dict' object has no attribute 'add'
```
```python
# RIGHT: use set() for an empty set
s = set()
s.add(1)            # {1}
```
**Why**: `{}` has meant "empty dict" since before sets had literal syntax, so it stays a dict. A non-empty `{1, 2}` is a set, but the empty braces are not.
**Takeaway**: Empty set → `set()`. The braces `{}` are always an empty dictionary.

### Gotcha 2 — Sets are unordered: no indexing

```python
# WRONG: sets have no positions
s = {"a", "b", "c"}
first = s[0]        # TypeError: 'set' object is not subscriptable
```
```python
# RIGHT: if you need order/position, use a list (or sort the set)
ordered = sorted(s)
first = ordered[0]
```
**Why**: A set stores elements by hash, not position, so there's no "first" element to index. Iteration order is not something to rely on either.
**Takeaway**: Need indexing or a stable order? Convert to a list (often `sorted(s)`).

### Gotcha 3 — `remove` errors on a missing element; `discard` doesn't

```python
# WRONG: remove() raises if the element isn't there
tags = {"nlp", "vision"}
tags.remove("audio")     # KeyError: 'audio'
```
```python
# RIGHT: discard() removes if present, silently does nothing otherwise
tags.discard("audio")    # no error
```
**Why**: `remove` insists the element exists; `discard` is the safe, idempotent version.
**Takeaway**: Use `discard` when you're not sure the element is present; reserve `remove` for when its absence should be an error.

### Gotcha 4 — Elements must be hashable; no lists inside

```python
# WRONG: lists are unhashable
seen = set()
seen.add([1, 2])         # TypeError: unhashable type: 'list'
```
```python
# RIGHT: store immutable items (tuples)
seen.add((1, 2))         # works
```
**Why**: Like dict keys (Tutorial #06), set elements must be hashable, which requires immutability. Lists, dicts, and other sets can't go in.
**Takeaway**: To put composite values in a set, use tuples (or `frozenset` for a set-of-sets).

### Gotcha 5 — Converting to a set discards order *and* counts

```python
# WRONG: using a set when you needed frequencies or order
ratings = [5, 5, 5, 1]
unique = set(ratings)        # {1, 5} — lost that 5 appeared three times
average = sum(unique) / len(unique)   # 3.0 — meaningless, not the real average
```
```python
# RIGHT: keep the list (or use Counter) when counts matter
average = sum(ratings) / len(ratings)        # 4.0 — correct
from collections import Counter
print(Counter(ratings))                      # Counter({5: 3, 1: 1})
```
**Why**: A set keeps only *which* values appear, not how many times or in what order. Deduplicating throws away exactly the information averages and frequencies need.
**Takeaway**: Use a set only when duplicates and order are genuinely irrelevant; otherwise keep the list or use `Counter` (Tutorial #06).

### Gotcha 6 — `add`/`update` return `None` (don't assign their result)

```python
# WRONG: capturing the return value
s = {1, 2}
s = s.add(3)         # add() returns None -> s is now None!
print(s)             # None
```
```python
# RIGHT: mutate in place, don't assign
s = {1, 2}
s.add(3)             # {1, 2, 3}
# For a NEW set instead, use an operator: s2 = s | {3}
```
**Why**: Like list `.append`/`.sort` (Tutorial #04, Gotcha 2), the mutating set methods change the set in place and return `None`.
**Takeaway**: `s.add(x)` (no assignment) to mutate; `s | {x}` to get a new set.

---

## 5. Learning Path

**Suggested pacing**: Problems 1–7 are the essential core and a comfortable single session. The must-haves are deduplication (Problem 1), the empty-set trap (Problem 2), fast membership (Problem 4), and the four set operations (Problems 5–6). Then do the comparison-oriented supplementals (8–11) and finish with the dataset-comparison challenge (Problem 12).

**Self-check before continuing** — without notes, can you:
- Deduplicate a list and count its unique elements in one expression?
- Explain why `{}` doesn't give you an empty set, and how to make one?
- Say *why* set membership is faster than list membership (Tutorial #01's open question)?
- Use `&`, `-`, and `^` to find shared, exclusive, and one-sided elements between two sets?
- Explain why a list can't go in a set, and what to use instead?

If any are shaky, redo that problem — recall from a blank file is the bar, not recognition.

**What's next**: Tutorial #08 (Functions) closes the Fundamentals block and pulls all seven prior topics together — you'll write functions that take lists and dicts, return tuples, and finally see the famous *mutable default argument* trap that several earlier examples quietly side-stepped. The set operations here will resurface naturally whenever you compare collections of labels or features.
