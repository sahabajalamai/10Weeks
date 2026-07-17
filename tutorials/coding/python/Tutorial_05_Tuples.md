# Tutorial #05: Tuples — AIML-Focused Practice Guide

**Tutorial Series**: #05 of 32 | **Category**: Fundamentals

---

## 0. Introduction

A **tuple** is an ordered collection of items that **cannot be changed after it's created**. If a list (Tutorial #04) is a whiteboard you keep editing, a tuple is something written in ink. That single difference — immutability — is the whole point of tuples, and it's easiest to understand by holding them up against the list you just learned: same indexing, same slicing, but no `append`, no `sort`, no changing an element in place.

Why would you ever *want* a collection you can't change? Because immutability communicates intent and prevents accidents. A tuple says "these values belong together and shouldn't be modified" — a fixed record like `(latitude, longitude)`, the multiple values a function hands back, or the shape of an array. In fact `array.shape` in NumPy is a tuple precisely because the dimensions of your data aren't something you should be casually editing. Tuples also do two things lists can't: they can serve as dictionary keys (Tutorial #06), and they make Python's clean multiple-assignment and multiple-return syntax work under the hood.

**Prerequisites**: Tutorial #02 (mutability vs. immutability) and Tutorial #04 (Lists — you'll constantly contrast the two). Tutorial #01's operators and #03's loops show up throughout.

**Time estimate**: 2–3 hours for the essentials, 3–4 with the named-tuple and from-scratch sections.

**After this tutorial you'll be able to**: create tuples correctly (including the single-element trap), explain when immutability helps and when it gets in the way, pack and unpack tuples fluently, return and receive multiple values from functions, and recognize tuples in the places they hide — `enumerate`, `zip`, `dict.items()`, and array shapes. Tutorial #06 (Dictionaries) relies on tuples being usable as keys, and Tutorial #08 (Functions) builds on the multiple-return idiom you'll practice here.

---

## 1. Practice Problems

Type each in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — Create tuples and the comma rule *(~15 min)*
Create `point = (3, 4)` and `colors = ("red", "green", "blue")`. Then create a *single-element* tuple `solo = (5,)` — note the trailing comma — and compare `type((5,))` with `type((5))`. Explain in a comment what actually makes something a tuple (hint: it's the comma, not the parentheses).

### ⭐ Problem 2 — Immutability, demonstrated *(~15 min)*
Make `coords = (1, 2, 3)`. Try `coords[0] = 99` and observe the `TypeError`. Then do the same operation on the *list* `[1, 2, 3]` and watch it succeed. Write one comment contrasting the two — this is the defining difference from Tutorial #04.

### ⭐ Problem 3 — Indexing and slicing *(~10 min)*
With `t = (10, 20, 30, 40, 50)`, print the first item, the last item (`[-1]`), a slice of the middle three, and a reversed copy with `[::-1]`. Notice this is identical to list slicing — tuples are just frozen.

### ⭐ Problem 4 — Packing and unpacking *(~15 min)*
"Pack" three values into a tuple: `record = 101, "alice", 0.91` (parentheses optional!). Then "unpack" them into three names in one line: `user_id, name, score = record`. Print each. Confirm that unpacking too few or too many names raises an error (you'll fix that in Problem 8).

### ⭐ Problem 5 — The swap is a tuple *(~10 min)*
Recall `a, b = b, a` from Tutorial #02. Set `a, b = 1, 2`, swap them, and print. Then add a comment explaining that the right-hand side packs into a tuple `(b, a)` which is then unpacked — there's no temporary variable because the tuple holds both values at once.

### ⭐ Problem 6 — Returning multiple values *(~20 min)*
Write `min_max(values: list[float]) -> tuple[float, float]` that returns the smallest and largest values as a tuple. Call it and unpack the result: `lo, hi = min_max([...])`. This is the everyday reason tuples exist — functions returning more than one thing (full treatment in Tutorial #08).

### ⭐ Problem 7 — Tuples hiding in loops *(~20 min)*
Loop over `["cat", "dog", "fish"]` with `enumerate` and unpack each pair as `for index, name in enumerate(items):`. Then loop over two lists with `zip` unpacking `for label, pred in zip(labels, preds):`. Each iteration hands you a *tuple* that you unpack — confirm by looping without unpacking and printing the raw pair.

### ○ Problem 8 — Starred unpacking *(~15 min)*
Given `row = (101, "alice", 0.91, 0.88, 0.95)`, unpack as `user_id, name, *metrics = row` so `metrics` captures the rest as a *list*. Then try `first, *middle, last = row`. Print each part.

### ○ Problem 9 — Tuples as dictionary keys *(~15 min)*
Build a dict keyed by coordinate tuples: `grid = {(0, 0): "start", (1, 2): "goal"}`. Look up `grid[(1, 2)]`. Then try to use a *list* `[1, 2]` as a key and observe the `TypeError` — this previews why immutability matters for Tutorial #06.

### ○ Problem 10 — Named tuples for readability *(~20 min)*
Import `namedtuple` from `collections` and define `Point = namedtuple("Point", ["x", "y"])`. Create `p = Point(3, 4)` and access `p.x` and `p.y` by name instead of `p[0]`/`p[1]`. Note when this beats a plain tuple. *(For richer records, modern code often uses dataclasses — that's a later topic; named tuples are the lightweight, immutable option.)*

### ○ Problem 11 — Shapes are tuples *(~15 min, optional NumPy)*
A grayscale image of height 28 and width 28 has shape `(28, 28)`; a color image adds channels: `(28, 28, 3)`. Store a shape as a tuple, unpack it as `height, width = shape`, and compute the pixel count `height * width`. If you have NumPy, create an array and print `array.shape` to see it really is a tuple.

### ○ Problem 12 — From scratch: a summary function *(~25 min)*
Close your other files. From blank, write `summarize(values: list[float]) -> tuple[float, float, float]` returning `(minimum, maximum, mean)` as a tuple, handling the empty-list case by raising a clear `ValueError`. Then call it and unpack: `lo, hi, avg = summarize([...])`. This is the multiple-return pattern you'll use constantly.

---

## 2. Quick Reference

### Creating tuples

```python
empty = ()
single = (5,)              # the trailing comma is REQUIRED (see Gotcha 1)
pair = (3, 4)
packed = 3, 4, 5           # parentheses are optional — the COMMA makes the tuple
from_iter = tuple([1, 2])  # convert another iterable
```

### Accessing (identical to lists)

```python
t[0]       # first item
t[-1]      # last item
t[1:3]     # slice -> new tuple
t[::-1]    # reversed copy
x in t     # membership
len(t)
```

### What tuples **cannot** do (because they're immutable)

```python
t[0] = 9      # TypeError
t.append(9)   # AttributeError — no such method
t.sort()      # AttributeError — sort a list, or use sorted(t) -> returns a list
```
Only two methods exist: `t.count(x)` and `t.index(x)`. To "change" a tuple, build a new one: `t = t + (9,)`.

### Packing and unpacking

```python
record = 101, "alice", 0.91          # pack
user_id, name, score = record        # unpack (counts must match)
first, *rest = (1, 2, 3, 4)          # starred: first=1, rest=[2, 3, 4]
a, b = b, a                          # swap via pack/unpack
```

### Multiple return values

```python
def stats(xs: list[float]) -> tuple[float, float]:
    return min(xs), max(xs)          # returns a tuple

low, high = stats([3.0, 1.0, 2.0])   # caller unpacks it
```

### Tuples you meet without noticing

```python
for i, x in enumerate(items): ...    # each step yields a (index, item) tuple
for a, b in zip(la, lb): ...         # each step yields a pair tuple
for k, v in d.items(): ...           # each step yields a (key, value) tuple
array.shape                          # e.g. (1000, 28, 28) — a tuple
```

### Named tuples (readable, still immutable)

```python
from collections import namedtuple
Point = namedtuple("Point", ["x", "y"])
p = Point(3, 4)
p.x, p.y          # access by name instead of p[0], p[1]
```

---

### Progressive examples

**Example A — minimal: pack and unpack**

```python
def divide(a: int, b: int) -> tuple[int, int]:
    """Return quotient and remainder together as a tuple."""
    return a // b, a % b      # the comma packs them into a tuple


quotient, remainder = divide(17, 5)   # caller unpacks
print(quotient, remainder)            # 3 2
```

**Example B — adds a fixed, self-documenting record**

```python
def make_split(n: int, train_frac: float) -> tuple[int, int]:
    """Compute (n_train, n_test) sizes. A tuple signals these two
    numbers belong together and shouldn't be edited piecemeal."""
    n_train = int(n * train_frac)
    n_test = n - n_train
    return n_train, n_test


sizes = make_split(1000, 0.8)
print(sizes)                  # (800, 200)
print(f"train={sizes[0]}, test={sizes[1]}")
```

**Example C — adds tuples as dictionary keys**

```python
def build_grid() -> dict[tuple[int, int], str]:
    """Coordinate -> label. Tuples can be dict keys because they're
    immutable (hashable); a list here would raise TypeError."""
    return {
        (0, 0): "origin",
        (1, 0): "east",
        (0, 1): "north",
    }


grid = build_grid()
print(grid[(1, 0)])           # east
```

**Example D — production-ish: named tuple as a clear return type**

```python
from collections import namedtuple

EvalResult = namedtuple("EvalResult", ["accuracy", "loss", "n_samples"])


def evaluate(correct: int, total: int, total_loss: float) -> EvalResult:
    """Return several related metrics as one immutable, named bundle.
    Callers read result.accuracy instead of guessing result[0]."""
    if total == 0:
        raise ValueError("Cannot evaluate on zero samples.")
    return EvalResult(
        accuracy=correct / total,
        loss=total_loss / total,
        n_samples=total,
    )


result = evaluate(correct=920, total=1000, total_loss=350.0)
print(f"acc={result.accuracy:.2%}, loss={result.loss:.3f}, n={result.n_samples}")
# acc=92.00%, loss=0.350, n=1000
```

---

## 3. Why It Matters

- **Multiple return values *are* tuples.** Whenever a function returns more than one thing — `return loss, accuracy` — Python packs them into a tuple, and the caller unpacks with `loss, acc = ...`. This is one of the most common patterns in the entire language, and it's exactly Example A. You'll use it in nearly every nontrivial function from Tutorial #08 onward.

- **Array shapes are tuples.** `X.shape` returning `(1000, 28, 28)` is a tuple, and it's immutable on purpose — the dimensions of your data are a fact about it, not something you edit in place. Unpacking `n_samples, height, width = X.shape` is a daily NumPy/PyTorch move, and it's the same unpacking from Problem 7.

- **Immutability prevents a class of bugs.** A tuple passed into a function *cannot* be modified by it — unlike a list, which can be mutated out from under you (Tutorial #04, Gotcha 3). When a group of values should stay fixed — coordinates, RGB triples, a configuration record — a tuple enforces that at the language level.

- **Tuples can be dictionary keys; lists can't.** Because a tuple of immutable values is hashable, you can key a dict by `(row, col)` or `(user_id, item_id)` — common for grids, sparse matrices, and lookup tables. A list raises `TypeError` if you try. This is the bridge into Tutorial #06.

- **`enumerate`, `zip`, and `.items()` all hand you tuples.** Every time you write `for i, x in enumerate(...)` or `for k, v in d.items()`, you're unpacking a tuple per iteration. Recognizing that demystifies a lot of everyday Python.

You don't need to force ML framing onto `(1, 2)` — sometimes a pair is just a pair. But shapes, coordinate keys, and multiple-return are genuine, constant uses where the tuple is doing real, honest work.

---

## 4. Gotchas

### Gotcha 1 — A one-element tuple needs a trailing comma

```python
# WRONG: parentheses alone don't make a tuple
solo = (5)
print(type(solo))     # <class 'int'> — it's just 5 in parentheses!
```
```python
# RIGHT: the comma is what creates the tuple
solo = (5,)
print(type(solo))     # <class 'tuple'>
```
**Why**: Parentheses are only grouping; the *comma* is what builds a tuple. `(5)` is the number five with redundant parentheses.
**Takeaway**: For a single-element tuple, always include the trailing comma: `(x,)`.

### Gotcha 2 — A stray trailing comma creates a tuple by accident

```python
# WRONG: an accidental comma turns a value into a tuple
score = 0.95,          # note the trailing comma
print(score)           # (0.95,) — now it's a tuple, not a float
print(score * 2)       # (0.95, 0.95) — repetition, not multiplication!
```
```python
# RIGHT
score = 0.95
print(score * 2)       # 1.9
```
**Why**: Since the comma (not the parentheses) makes a tuple, a trailing comma you didn't mean to type silently wraps your value in a tuple — and then arithmetic does something surprising.
**Takeaway**: Watch for stray trailing commas; if a number suddenly behaves like a collection, that's the cause.

### Gotcha 3 — Immutability is shallow

```python
# Surprising: a tuple containing a list is still mutable inside
record = (1, [2, 3])
record[1].append(4)       # the LIST inside can still change
print(record)             # (1, [2, 3, 4]) — the tuple "changed"
```
```python
# The tuple itself is fixed (its slots can't be reassigned)...
record[1] = [9]           # TypeError — can't replace the slot
# ...but a mutable object stored in a slot can mutate itself.
```
**Why**: A tuple freezes *which objects* its slots point to, not the internal state of those objects. A list inside a tuple is still a list.
**Takeaway**: A tuple is only as immutable as its contents — keep mutable objects out if you need true immutability (and it's why such a tuple can't be a dict key — see Gotcha 6).

### Gotcha 4 — Unpacking must match the number of names

```python
# WRONG: counts don't line up
point = (1, 2, 3)
x, y = point          # ValueError: too many values to unpack
```
```python
# RIGHT: match exactly, or absorb the rest with a star
x, y, z = point               # exact match
x, *rest = point              # x=1, rest=[2, 3]
```
**Why**: Plain unpacking requires the number of names to equal the number of items. A mismatch raises `ValueError` at runtime.
**Takeaway**: Match the arity exactly, or use a starred name (`*rest`) to soak up the variable part.

### Gotcha 5 — You can't change a tuple — you build a new one

```python
# WRONG: expecting list-style mutation
path = (0, 0)
path.append((1, 0))   # AttributeError — tuples have no append
path[0] = 5           # TypeError — can't assign to an element
```
```python
# RIGHT: create a new tuple (or use a list if you need to mutate)
path = path + ((1, 0),)       # concatenation makes a NEW tuple
# If you genuinely need to keep changing it, a list is the right tool.
```
**Why**: Tuples have no mutating methods by design. "Modifying" one means constructing a new tuple, which is wasteful in a loop.
**Takeaway**: If you'll be repeatedly changing the contents, use a list (Tutorial #04); reach for a tuple when the data is fixed.

### Gotcha 6 — A tuple is hashable only if everything inside is

```python
# WRONG: a tuple containing a list can't be a dict key
key = (1, [2, 3])
d = {key: "value"}    # TypeError: unhashable type: 'list'
```
```python
# RIGHT: keep tuple keys made of immutable items
key = (1, (2, 3))     # tuple of immutables -> hashable
d = {key: "value"}    # works
```
**Why**: To be a dict key (or set member), an object must be hashable, which requires it to be immutable *all the way down*. A list inside breaks that.
**Takeaway**: Tuple keys are fine — as long as every element is itself immutable.

---

## 5. Learning Path

**Suggested pacing**: Problems 1–7 are the essential core and a good single session. The must-internalize ones are the comma rule (Problems 1–2), packing/unpacking (4, 5, 8), and multiple return values (6) — the last is the one you'll use in almost every function you write from Tutorial #08 on. Then do the supplemental problems and finish with the summary-function challenge (Problem 12).

**Self-check before continuing** — without notes, can you:
- Create a correct single-element tuple and explain why `(5)` isn't one?
- State the defining difference between a tuple and a list, and show the `TypeError` from trying to mutate a tuple?
- Write a function that returns two values and a caller that unpacks them?
- Explain why `enumerate`, `zip`, and `.items()` give you tuples?
- Say why a tuple can be a dict key but a list can't — and when that breaks?

If any are shaky, redo that problem — the test that counts is writing it from a blank file.

**What's next**: Tutorial #06 (Dictionaries) is where tuple keys come into their own — you'll map keys to values and lean on the hashability rules from Gotcha 6. After the upcoming Sets (#07) and Functions (#08), the multiple-return idiom you practiced here becomes a constant companion. And when you reach NumPy (#25), `array.shape` will look like an old friend: just a tuple you unpack.
