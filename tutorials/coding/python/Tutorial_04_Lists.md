# Tutorial #04: Lists — AIML-Focused Practice Guide

**Tutorial Series**: #04 of 32 | **Category**: Fundamentals

---

## 0. Introduction

A **list** is an ordered, changeable collection of items. It's the container you'll reach for most often in Python: a list of losses collected over training epochs, a batch of samples, a row of pixel values, the predictions coming out of a model. Lists keep their items in order, let you grab them by position, and — crucially — can be changed *in place* after they're created. That last property, **mutability**, is what makes lists powerful and also what makes them the source of the aliasing bugs you got a first taste of in Tutorial #02. This tutorial makes mutability a first-class skill: when does a list change under you, and how do you avoid it.

Everything you've learned so far converges here. You'll index lists using the operators from Tutorial #01, store mixed types in them from Tutorial #02, and build and consume them with the loops from Tutorial #03 — the "collect values in a loop" pattern from Problem 6 of that tutorial is, in practice, almost always collecting them into a list.

**Prerequisites**: Tutorial #01 (Operators — `in`, `+`), Tutorial #02 (mutability and aliasing — especially Problem 8), and Tutorial #03 (loops and iteration).

**Time estimate**: 3–4 hours for the essentials, 5–6 if you do the copy-semantics and from-scratch sections.

**After this tutorial you'll be able to**: create, index, and slice lists fluently; use the core mutating methods (`append`, `extend`, `insert`, `pop`, `remove`, `sort`) and know which return a value versus change the list in place; explain and avoid aliasing and shallow-copy traps; and build a list up inside a loop — the single most common list operation in data work. Tutorial #05 (Tuples) is the immutable counterpart, best understood by contrast with this one, and Tutorial #17 (Comprehensions) will later compress the simplest build-a-list loops into a single line.

---

## 1. Practice Problems

Type each in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — Create and index *(~10 min)*
Make a list `metrics = [0.91, 0.88, 0.95, 0.79]`. Print the first item (`[0]`), the last item two ways (`[3]` and `[-1]`), and the second-to-last (`[-2]`).

### ⭐ Problem 2 — Slicing *(~15 min)*
With `data = [10, 20, 30, 40, 50, 60]`, produce: the first three items, the last two, every second item, and a reversed copy using `[::-1]`. Confirm that slicing returns a *new* list and doesn't change `data`.

### ⭐ Problem 3 — `append` vs `extend` *(~15 min)*
Start with `losses = [0.9, 0.8]`. Use `append` to add the single value `0.7`. Then use `extend` to add `[0.6, 0.5]` all at once. Now `append` the list `[0.4, 0.3]` and print the result — observe how that differs from `extend` (see Gotcha 1).

### ⭐ Problem 4 — `insert`, `remove`, `pop` *(~15 min)*
Starting from `queue = ["a", "b", "d"]`: `insert` `"c"` at index 2; `remove` `"a"` by value; `pop` the last item and print what `pop` returned. Note that `pop` both removes *and* hands back the item.

### ⭐ Problem 5 — Build a list in a loop *(~15 min)*
Loop `epoch` from 1 to 5 and append `1.0 / epoch` to an initially empty list `loss_history`. Print the final list. This collect-into-a-list pattern is how you record metrics across training — it's the list version of Tutorial #03, Problem 6.

### ⭐ Problem 6 — Membership, `count`, `index` *(~10 min)*
Given `tokens = ["the", "cat", "sat", "the", "mat"]`: check whether `"cat"` is `in` the list, count how many times `"the"` appears, and find the `index` of the first `"sat"`.

### ⭐ Problem 7 — `sort` in place vs `sorted` *(~20 min)*
Given `scores = [0.4, 0.9, 0.1, 0.7]`: first use `sorted(scores)` and print both the result *and* the original (unchanged). Then call `scores.sort(reverse=True)` and print `scores` (now changed in place). Finally, sort `["bb", "a", "ccc"]` by length using `sorted(words, key=len)`.

### ⭐ Problem 8 — Aliasing and `.copy()` *(~20 min)*
This is the payoff from Tutorial #02, Problem 8. Create `original = [1, 2, 3]`, then `alias = original` and `clone = original.copy()`. Append `99` to `original`. Print all three and explain why `alias` changed but `clone` didn't.

### ○ Problem 9 — Shallow copy is only one level deep *(~25 min)*
Create `matrix = [[1, 2], [3, 4]]` and `shallow = matrix.copy()`. Mutate `shallow[0][0] = 99` and print `matrix`. Explain why the inner list changed despite the copy. Then fix it with `copy.deepcopy` and show the difference.

### ○ Problem 10 — Nested lists as a 2D grid *(~20 min)*
Represent a 3×3 grid as a list of lists. Print one full row, then one "column" (you'll need a loop or comprehension to gather `row[col_index]` from each row). This is the pure-Python precursor to a NumPy matrix (Tutorial #25).

### ○ Problem 11 — Unpacking and starred assignment *(~15 min)*
Given `record = [101, "alice", 0.91, 0.88]`, unpack it as `id_, name, *metrics = record` so that `metrics` captures the remaining values as a list. Print each piece.

### ○ Problem 12 — Sort by a computed key *(~20 min)*
Given `predictions = [("cat", 0.7), ("dog", 0.9), ("fish", 0.3)]`, sort them by confidence (the second element) in descending order using `sorted(..., key=..., reverse=True)`. (A `lambda` is the usual key here — full treatment in Tutorial #09; for now, `key=lambda pair: pair[1]`.)

### ○ Problem 13 — Aggregates *(~10 min)*
Given `losses = [0.4, 0.2, 0.9, 0.1]`, compute and print the `min`, `max`, `sum`, and the mean (`sum(losses) / len(losses)`).

### ○ Problem 14 — From scratch: top-k selection *(~30 min)*
Close your other files. From blank, write `top_k(scores: list[float], k: int) -> list[float]` that returns the `k` largest values in descending order, **without** modifying the caller's original list (copy first, then sort). Handle `k` larger than the list (return all of them) and an empty list (return `[]`). This combines copying, sorting, and slicing — the three skills that bite hardest when done carelessly.

---

## 2. Quick Reference

### Creating and accessing

```python
empty = []
nums = [1, 2, 3]
mixed = [1, "two", 3.0, None]      # lists can hold any types (Tutorial #02)
from_iter = list(range(5))         # [0, 1, 2, 3, 4]

nums[0]      # first item
nums[-1]     # last item
nums[1:3]    # slice: items 1 and 2 (stop excluded, like range)
nums[::-1]   # reversed copy
nums[::2]    # every second item
```

### Methods that change the list **in place** (return `None`)

| Method | Effect |
|---|---|
| `lst.append(x)` | Add one item to the end |
| `lst.extend(iterable)` | Add each item of an iterable |
| `lst.insert(i, x)` | Insert `x` at index `i` |
| `lst.remove(x)` | Remove first occurrence of `x` (errors if absent) |
| `lst.pop(i=-1)` | Remove **and return** item at `i` (default last) |
| `lst.sort(key=, reverse=)` | Sort in place |
| `lst.reverse()` | Reverse in place |
| `lst.clear()` | Remove everything |

### Operations that **return a new value**

```python
sorted(lst)            # new sorted list; original untouched
lst.copy()             # shallow copy (one level deep)
lst + other            # concatenation -> new list
lst * 3                # repetition -> new list (careful with nesting!)
len(lst), min(lst), max(lst), sum(lst)
x in lst, lst.count(x), lst.index(x)
```

### Copying

```python
shallow = lst.copy()          # or list(lst), or lst[:]
import copy
deep = copy.deepcopy(nested)  # needed when the list contains other lists/dicts
```

> **Looking ahead:** building a list from a loop — `out = []; for x in data: out.append(f(x))` — can be written as a *list comprehension* `[f(x) for x in data]`. That's Tutorial #17; for now, the explicit loop is fine and clear.

---

### Progressive examples

**Example A — minimal: build a list in a loop**

```python
def collect_squares(n: int) -> list[int]:
    """The fundamental pattern: start empty, append in a loop."""
    out: list[int] = []
    for i in range(1, n + 1):
        out.append(i * i)
    return out


print(collect_squares(5))   # [1, 4, 9, 16, 25]
```

**Example B — adds filtering with a condition**

```python
def keep_confident(scores: list[float], threshold: float) -> list[float]:
    """Append only the values that pass a check (Tutorial #03 if-in-loop)."""
    kept: list[float] = []
    for score in scores:
        if score >= threshold:
            kept.append(score)
    return kept


print(keep_confident([0.4, 0.9, 0.2, 0.8], threshold=0.5))   # [0.9, 0.8]
```

**Example C — adds safe sorting without touching the caller's list**

```python
def ranked(scores: list[float]) -> list[float]:
    """Return a sorted copy. Uses sorted() (new list), NOT .sort()
    (which would mutate the caller's data and return None)."""
    return sorted(scores, reverse=True)


original = [0.4, 0.9, 0.2]
print(ranked(original))   # [0.9, 0.4, 0.2]
print(original)           # [0.4, 0.9, 0.2] — untouched
```

**Example D — production-ish: a metrics tracker**

```python
class MetricsTracker:
    """Collect per-epoch losses and report a summary.
    Stores history in a list and copies it out so callers can't
    mutate the internal state by accident (Gotcha 3)."""

    def __init__(self) -> None:
        self.history: list[float] = []

    def record(self, loss: float) -> None:
        self.history.append(loss)

    def best(self) -> float | None:
        if not self.history:        # empty -> nothing to report (Tutorial #02 truthiness)
            return None
        return min(self.history)

    def recent(self, k: int) -> list[float]:
        # slice returns a NEW list, so the internal history stays private
        return self.history[-k:]


tracker = MetricsTracker()
for epoch in range(1, 6):
    tracker.record(1.0 / epoch)

print(tracker.best())        # 0.2
print(tracker.recent(3))     # [0.333..., 0.25, 0.2]
```

*(Classes are Tutorial #20 — here it's just a tidy home for a list; focus on the list handling.)*

---

## 3. Why It Matters

- **Lists are how you accumulate results.** Recording a loss or accuracy each epoch, gathering predictions across a batch, building up a dataset row by row — all of it is "start with `[]`, `append` in a loop." It's the most common thing you'll do with a list, and it's exactly Example A.

- **Slicing is selection.** `data[:800]` and `data[800:]` is the conceptual shape of a train/test split; `predictions[:5]` grabs the top few; `history[-10:]` looks at the last ten epochs. Because a slice returns a *new* list, you can take a window without disturbing the original — which matters when the original is your dataset.

- **Mutability is a double-edged sword.** A list you pass into a function can be changed by that function, and two names can point at the same list (Tutorial #02). This is how datasets get silently corrupted — someone "copies" with `b = a`, mutates `b`, and wonders why `a` changed. The fix (`.copy()`, and `deepcopy` for nested data) is muscle memory you build here.

- **`sort` vs `sorted` is a real bug source.** Writing `data = data.sort()` sets `data` to `None`, because `.sort()` sorts in place and returns nothing. Knowing which operations mutate-and-return-`None` versus return-a-new-value is the difference between working code and a confusing `NoneType` error.

- **Lists of lists are matrices in miniature.** A batch of feature vectors is naturally a list of lists, which is precisely the structure NumPy arrays generalize and accelerate. The 2D access in Problem 10 is the pure-Python version of what you'll do with `array[i, j]` in Tutorial #25.

You won't force ML framing onto `["a", "b", "c"]` — sometimes a list is just three letters. But the moment you process data, lists are the vessel carrying it, and the mutation and copy rules here decide whether your pipeline is correct.

---

## 4. Gotchas

### Gotcha 1 — `append` adds one item; `extend` adds each item

```python
# WRONG: append puts the whole list in as a single element
losses = [0.9, 0.8]
losses.append([0.7, 0.6])
print(losses)        # [0.9, 0.8, [0.7, 0.6]] — a nested list, probably not what you want
```
```python
# RIGHT: extend unpacks the iterable
losses = [0.9, 0.8]
losses.extend([0.7, 0.6])
print(losses)        # [0.9, 0.8, 0.7, 0.6]
```
**Why**: `append(x)` adds `x` as a *single* element, even if `x` is itself a list. `extend(iterable)` adds each item from the iterable.
**Takeaway**: One item → `append`; many items from an iterable → `extend`.

### Gotcha 2 — In-place methods return `None`

```python
# WRONG: capturing the return value of .sort()
scores = [3, 1, 2]
scores = scores.sort()       # .sort() returns None!
print(scores)                # None — your data is gone
```
```python
# RIGHT: either sort in place (no assignment) or use sorted()
scores = [3, 1, 2]
scores.sort()                # mutates in place; don't assign
# or:
ordered = sorted([3, 1, 2])  # returns a new list
```
**Why**: `sort`, `reverse`, `append`, `extend`, and friends mutate the list and return `None`. Assigning their result throws your list away.
**Takeaway**: Never write `x = x.sort()`; use `x.sort()` (in place) or `sorted(x)` (new list).

### Gotcha 3 — Assignment shares; `.copy()` is shallow

```python
# WRONG: shallow copy doesn't protect nested lists
matrix = [[1, 2], [3, 4]]
backup = matrix.copy()       # copies the OUTER list only
backup[0][0] = 99
print(matrix)                # [[99, 2], [3, 4]] — inner list was shared!
```
```python
# RIGHT: deep copy when the data is nested
import copy
backup = copy.deepcopy(matrix)
backup[0][0] = 99
print(matrix)                # [[1, 2], [3, 4]] — protected
```
**Why**: `.copy()` duplicates the outer list but the inner lists are still shared references (Tutorial #02 aliasing, one level down). Mutating an inner list shows up in both.
**Takeaway**: Flat list → `.copy()` is fine; nested data → `copy.deepcopy`.

### Gotcha 4 — `[[]] * n` repeats the *same* inner list

```python
# WRONG: all rows are the same object
grid = [[0]] * 3
grid[0].append(1)
print(grid)          # [[0, 1], [0, 1], [0, 1]] — one list, three views!
```
```python
# RIGHT: create independent inner lists
grid = [[0] for _ in range(3)]   # a comprehension makes 3 distinct lists
grid[0].append(1)
print(grid)          # [[0, 1], [0], [0]]
```
**Why**: `*` repetition copies *references*, not contents. With a mutable inner element you get `n` pointers to one object — change one, change all.
**Takeaway**: Never build a grid of mutable rows with `* n`; use a comprehension (Tutorial #17) or a loop.

### Gotcha 5 — `remove` deletes only the first match and errors if absent

```python
# WRONG: assuming remove clears all occurrences / is always safe
tokens = ["the", "cat", "the"]
tokens.remove("the")     # removes only the FIRST "the"
print(tokens)            # ["cat", "the"]
tokens.remove("dog")     # ValueError: list.remove(x): x not in list
```
```python
# RIGHT: check first, or filter to remove all
if "dog" in tokens:
    tokens.remove("dog")
tokens = [t for t in tokens if t != "the"]   # remove every "the"
```
**Why**: `remove(x)` deletes the first matching element only, and raises `ValueError` if `x` isn't present.
**Takeaway**: Guard `remove` with an `in` check; to drop all matches, build a filtered list.

### Gotcha 6 — Indexing can raise; slicing won't

```python
# WRONG: an out-of-range index crashes
data = [1, 2, 3]
print(data[5])       # IndexError: list index out of range
```
```python
# RIGHT: slicing clamps silently to what exists
print(data[:5])      # [1, 2, 3] — no error, just gives what's there
print(data[5:])      # [] — empty, also no error
```
**Why**: A single out-of-range *index* raises `IndexError`, but a *slice* quietly clamps to the available range. That silence is convenient but can hide off-by-one mistakes.
**Takeaway**: Validate an index before using it; remember slices fail soft (which is sometimes what you want, sometimes a hidden bug).

---

## 5. Learning Path

**Suggested pacing**: Problems 1–8 are the essential core and a good first session — the must-haves are slicing, the `append`/`extend` distinction, `sort` vs `sorted`, and the aliasing/`.copy()` payoff in Problem 8. Sit with Problem 9 (shallow vs deep copy) until it's intuitive; it's the thing most likely to bite you in real data code. Then do the rest and finish with the top-k challenge (Problem 14).

**Self-check before continuing** — without notes, can you:
- Slice the first three, last two, and a reversed copy of a list?
- Explain the difference between `append` and `extend`, and between `.sort()` and `sorted()`?
- Predict what `alias` and `clone` look like after mutating the original (Problem 8), and fix a nested-copy bug with `deepcopy`?
- Build a list inside a loop, then return a sorted copy without mutating the caller's list (Problem 14)?
- Say why `[[0]] * 3` is dangerous?

If any are shaky, redo that problem — recall from a blank file is the bar, not recognition.

**What's next**: Tutorial #05 (Tuples) is the immutable mirror of lists — same indexing and slicing, but you *can't* change them after creation, which turns out to be exactly what you want for fixed records, function return values, and (you'll see in Tutorial #25) array shapes. Reading the two side by side is the fastest way to understand when to pick which. Tutorial #17 (Comprehensions) later folds the build-a-list loops here into single expressions.
