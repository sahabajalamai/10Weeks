# Tutorial #03: Control Flow — AIML-Focused Practice Guide

**Tutorial Series**: #03 of 32 | **Category**: Fundamentals

---

## 0. Introduction

**Control flow** is how a program decides what to do next. Up to now your code has run top to bottom, every line once. Control flow breaks that: `if` statements choose *whether* a block runs, and loops choose *how many times* it runs. These two ideas — branching and repetition — are enough to express essentially any computation, which is why this tutorial is the hinge between "knowing Python's pieces" and "making Python do something."

This is also where the previous two tutorials pay off. Every `if` condition is a boolean — exactly the values comparison operators produce (Tutorial #01) — and Python evaluates those conditions by *truthiness* (Tutorial #02), so `if items:` and `if value is None:` are control flow built directly on what you already practiced. A machine-learning training loop is, stripped of its math, nothing more than a `for` loop with a few `if`s inside it: run an epoch, check whether to log, check whether to stop early. Learn the shapes here and that loop will look familiar later.

**Prerequisites**: Tutorial #01 (Operators — comparison and logical) and Tutorial #02 (Variables & Data Types — truthiness, `None`).

**Time estimate**: 3–4 hours for the essentials, 5–6 if you do the loop-companion and from-scratch sections.

**After this tutorial you'll be able to**: write `if`/`elif`/`else` chains and choose between them and independent `if`s; drive `for` and `while` loops with `range`, `enumerate`, and `zip`; use `break` and `continue` for early exit and skipping; and assemble these into a realistic loop with logging and a stopping condition. Tutorial #04 (Lists) builds directly on iteration, and Tutorial #17 (Comprehensions) will later compress many of these loops into one line — but you have to be fluent with the long form first.

---

## 1. Practice Problems

Type each in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — A single decision *(~10 min)*
Given `temperature = 38`, print `"fever"` if it's above `37.5`, otherwise print `"normal"`. Use `if`/`else`.

### ⭐ Problem 2 — Multi-way branching *(~15 min)*
Given a numeric `score` (try `score = 82`), print a letter grade with `if`/`elif`/`else`: `A` for 90+, `B` for 80–89, `C` for 70–79, else `F`. Note that the *order* of the branches matters — explain in a comment why putting `F` first would break it.

### ⭐ Problem 3 — Truthiness drives the branch *(~10 min)*
Given `predictions = []`, write `if predictions:` … `else:` … that prints `"got results"` or `"no predictions yet"`. Do **not** use `len()` — let the list's own truthiness (Tutorial #02) decide.

### ⭐ Problem 4 — Iterate a sequence *(~10 min)*
Loop over `["adam", "sgd", "rmsprop"]` and print each optimizer name in uppercase. This is the most common loop you'll ever write.

### ⭐ Problem 5 — `range` in three forms *(~15 min)*
Print: the numbers `0`–`4` with `range(5)`; the numbers `2`–`6` with `range(2, 7)`; and every second number `0, 2, 4, 6, 8` with `range(0, 10, 2)`. Confirm for yourself that `range` *excludes* the stop value.

### ⭐ Problem 6 — Count and accumulate with a condition *(~15 min)*
Given `losses = [0.9, 0.4, 0.7, 0.2, 0.6]`, loop through and count how many are below `0.5` and sum only those. Use the `+=` accumulator pattern from Tutorial #02 together with an `if` inside the loop.

### ⭐ Problem 7 — A `while` loop that converges *(~15 min)*
Start with `value = 100.0`. While `value > 1.0`, halve it each pass and print it. Make sure the loop *advances toward* its exit condition (you'll see in Gotcha 4 what happens when it doesn't).

### ⭐ Problem 8 — `break` and `continue` *(~20 min)*
Loop over `[3, -1, 5, 0, 8, -2, 4]`. Use `continue` to skip any negative number, and `break` to stop entirely the first time you hit a number greater than `7`. Print each number you actually process. Predict the output before running.

### ○ Problem 9 — `enumerate` for index + value *(~15 min)*
Loop over `["cat", "dog", "fish"]` with `enumerate` and print `0: cat`, `1: dog`, `2: fish`. Then start the index at `1` using `enumerate(items, start=1)`. This is how you track batch numbers in a training loop without a manual counter.

### ○ Problem 10 — `zip` to pair two lists *(~15 min)*
Given `labels = [1, 0, 1, 1]` and `preds = [1, 0, 0, 1]`, use `zip` to walk both together and count how many match. (This is literally how you'd compute accuracy by hand.)

### ○ Problem 11 — Nested loops *(~20 min)*
Print a small multiplication grid for rows `1`–`3` and columns `1`–`3` using a loop inside a loop. Then explain which loop `break` would exit if you added one (see Gotcha 5).

### ○ Problem 12 — `match`/`case` dispatch *(~20 min, Python 3.10+)*
Write a function `optimizer_label(name: str) -> str` that uses `match`/`case` to return a short description for `"adam"`, `"sgd"`, and a `case _:` default for anything else. Compare it mentally to the `if`/`elif` version — when is each clearer?

### ○ Problem 13 — `for`/`else` for search *(~15 min)*
Loop over `[4, 9, 16, 25]` looking for a number divisible by `7`. Use a `for`/`else` so the `else` block prints `"none found"` only when the loop finishes *without* a `break`. Confirm the `else` does **not** run if you do break.

### ○ Problem 14 — From scratch: a mini training loop *(~30 min)*
Close your other files. From blank, write a loop that simulates training: iterate `epoch` from `1` to `50`, compute a fake `loss = 1.0 / epoch`, print a log line **only every 10 epochs** (`epoch % 10 == 0`, from Tutorial #01), and **stop early** with `break` if the loss drops below `0.05`. Track and print the best (lowest) loss seen. This combines `for`, `if`, modulo, accumulation, and `break` — the real shape of a training loop.

---

## 2. Quick Reference

### Branching

```python
if condition:
    ...
elif other_condition:     # zero or more elifs
    ...
else:                     # optional
    ...
```
An `if`/`elif`/`else` chain runs **exactly one** branch — the first whose condition is truthy. Separate `if` statements are independent and can *each* run (see Gotcha 3).

**Conditional expression (ternary)** — a one-line `if`/`else` for values:
```python
status = "pass" if score >= 60 else "fail"
```

### Loops

```python
for item in iterable:     # lists, strings, ranges, dict keys, ...
    ...

while condition:          # repeats until condition is falsy
    ...
```

### `range(stop)` / `range(start, stop)` / `range(start, stop, step)`
Produces integers from `start` (default `0`) up to **but not including** `stop`, stepping by `step` (default `1`).

### Loop control

| Keyword | Effect |
|---|---|
| `break` | Exit the **innermost** loop immediately |
| `continue` | Skip to the next iteration of the innermost loop |
| `pass` | Do nothing (placeholder for an empty block) |
| `for ... else` | `else` runs only if the loop finished without `break` |

### Loop companions

```python
for i, item in enumerate(items, start=0):  # index + value
    ...
for a, b in zip(list_a, list_b):           # walk two iterables together
    ...
```

### `match` / `case` (Python 3.10+)

```python
match command:
    case "start":
        ...
    case "stop" | "halt":      # multiple patterns
        ...
    case _:                    # default (the wildcard)
        ...
```

---

### Progressive examples

**Example A — minimal: one branch**

```python
def classify(score: float) -> str:
    if score >= 0.5:
        return "positive"
    return "negative"


print(classify(0.8))   # positive
print(classify(0.3))   # negative
```

**Example B — adds a loop with conditional accumulation**

```python
def count_correct(labels: list[int], preds: list[int]) -> int:
    """Walk both lists together; count matches. The if-inside-a-loop
    with a running counter is the workhorse loop shape."""
    correct = 0
    for label, pred in zip(labels, preds):
        if label == pred:
            correct += 1
    return correct


print(count_correct([1, 0, 1, 1], [1, 0, 0, 1]))   # 3
```

**Example C — adds `continue` (skip) and `break` (early exit)**

```python
def first_big_positive(values: list[int], threshold: int) -> int | None:
    """Skip non-positive values; return the first value over the
    threshold; return None if none qualifies."""
    for value in values:
        if value <= 0:
            continue                 # skip and move on
        if value > threshold:
            return value             # early exit (return also breaks the loop)
    return None                      # fell through — nothing matched


print(first_big_positive([-1, 3, -5, 9, 12], threshold=8))   # 9
```

**Example D — production-ish: a training loop**

```python
def train(max_epochs: int, target_loss: float, patience: int) -> dict:
    """A realistic loop shape: epochs, periodic logging, early stopping.
    The 'loss' here is faked so the example runs without a real model."""
    best_loss = float("inf")     # nothing beaten yet
    epochs_without_improvement = 0

    for epoch in range(1, max_epochs + 1):
        loss = 1.0 / epoch       # stand-in for a real loss curve

        if loss < best_loss:
            best_loss = loss
            epochs_without_improvement = 0
        else:
            epochs_without_improvement += 1

        if epoch % 10 == 0:                       # log every 10th epoch
            print(f"epoch {epoch:3d} | loss={loss:.4f}")

        if loss <= target_loss:                   # success -> stop
            print(f"reached target at epoch {epoch}")
            break
        if epochs_without_improvement >= patience:  # stalled -> stop
            print(f"early stop at epoch {epoch}")
            break

    return {"best_loss": best_loss}


print(train(max_epochs=50, target_loss=0.05, patience=5))
```

---

## 3. Why It Matters

- **A training loop is control flow.** The headline example above is the literal skeleton of model training: a `for` loop over epochs (or batches), an `if epoch % n == 0` for logging, and a `break` for early stopping when the metric stops improving. Frameworks dress this up, but underneath it's exactly the constructs in this tutorial.

- **`continue` and `break` mirror real training decisions.** Skipping a corrupted or empty sample is a `continue`; stopping when validation loss plateaus is a `break`. Recognizing them in someone else's training code — or writing your own — is the same skill as Problem 8.

- **`enumerate` and `zip` are everywhere in data loops.** `enumerate` gives you the batch index for logging without a hand-rolled counter; `zip` pairs predictions with ground-truth labels so you can compare them element by element — the manual version of computing accuracy or building a confusion matrix.

- **Branch order is a correctness issue.** In an `if`/`elif` chain only the *first* matching branch runs, so a too-broad condition placed early shadows everything after it (Problem 2). This is a real bug in threshold logic and rule-based filtering, not a textbook curiosity.

- **`match`/`case` cleans up dispatch.** Selecting an optimizer, a model architecture, or a route from a config string reads more clearly as `match`/`case` than as a long `if`/`elif` ladder once there are several options — and you'll see structural pattern matching in modern codebases.

You don't need to force a model into a loop that's just counting to ten. But the moment you process data or train anything, these branching and looping shapes are the structure holding the whole thing together — and Tutorial #17 will show you how to compress the simplest ones into comprehensions once you can write them the long way.

---

## 4. Gotchas

### Gotcha 1 — Don't mutate a list while looping over it

```python
# WRONG: removing items mid-iteration skips elements
nums = [1, 2, 3, 4, 5, 6]
for n in nums:
    if n % 2 == 0:
        nums.remove(n)       # the loop's index drifts -> skips some
print(nums)                  # [1, 3, 5] here, but the logic is unreliable
```
```python
# RIGHT: iterate one thing, build another
nums = [1, 2, 3, 4, 5, 6]
nums = [n for n in nums if n % 2 != 0]   # or loop into a new list
print(nums)                  # [1, 3, 5] — reliably
```
**Why**: Removing or inserting items shifts the positions of the elements still to come, so the loop silently skips some. (Doing this to a `dict` or `set` raises `RuntimeError` outright.)
**Takeaway**: Never add to or remove from the collection you're iterating; build a new one instead.

### Gotcha 2 — `range` excludes the stop value

```python
# WRONG: expecting 1 through 5
for i in range(1, 5):
    print(i)                 # prints 1, 2, 3, 4 — no 5!
```
```python
# RIGHT
for i in range(1, 6):        # stop is one past the last value you want
    print(i)                 # 1, 2, 3, 4, 5
```
**Why**: `range(start, stop)` is half-open — it stops *before* `stop`. This off-by-one is the most common loop bug there is.
**Takeaway**: To include `N`, write `range(N + 1)`; the stop value is never produced.

### Gotcha 3 — Independent `if`s are not an `elif` chain

```python
# WRONG: a score of 95 matches several branches
score = 95
if score >= 60: grade = "pass"
if score >= 80: grade = "good"     # overwrites
if score >= 90: grade = "excellent"  # overwrites again
print(grade)                       # "excellent" — works here by luck of order
```
```python
# RIGHT: one decision, one branch
if score >= 90:
    grade = "excellent"
elif score >= 80:
    grade = "good"
else:
    grade = "pass"
```
**Why**: Separate `if`s each evaluate, so a value can trigger several and the last one wins — fragile and order-dependent. An `if`/`elif` chain stops at the first match.
**Takeaway**: Use `elif` when the cases are mutually exclusive; reserve separate `if`s for genuinely independent checks.

### Gotcha 4 — A `while` loop that never advances runs forever

```python
# WRONG: the condition can never become false
value = 10
while value > 0:
    print(value)             # prints 10 forever — value never changes
```
```python
# RIGHT: change the variable the condition depends on
value = 10
while value > 0:
    print(value)
    value -= 1               # advance toward the exit
```
**Why**: A `while` loop only exits when its condition becomes falsy. If nothing inside the loop moves toward that, it spins indefinitely.
**Takeaway**: Every `while` loop must contain something that changes its condition — verify that before you run it.

### Gotcha 5 — `break` and `continue` only affect the innermost loop

```python
# WRONG: expecting break to escape both loops
for i in range(3):
    for j in range(3):
        if j == 1:
            break            # exits the INNER loop only; outer keeps going
        print(i, j)
```
```python
# RIGHT: use a flag or a function to leave nested loops
def find_pair():
    for i in range(3):
        for j in range(3):
            if i + j == 3:
                return (i, j)   # return cleanly exits both loops
    return None
```
**Why**: `break`/`continue` act on the loop they're directly inside, not all enclosing loops. Beginners expect `break` to abandon the whole nest.
**Takeaway**: To leave nested loops, refactor into a function and `return`, or set a flag and check it in the outer loop.

### Gotcha 6 — `for`/`else`: the `else` runs when the loop did *not* break

```python
# Surprising but correct: 'else' is really 'no-break'
for item in [1, 2, 3]:
    if item == 99:
        print("found")
        break
else:
    print("not found")       # runs, because 99 was never found (no break)
```
```python
# The mental model that fixes it:
# loop-else == "the loop completed normally, without hitting a break"
```
**Why**: Python's loop `else` is named confusingly — it has nothing to do with the `if` inside. It runs only if the loop finished without `break`, which is perfect for "search, and report if nothing matched."
**Takeaway**: Read `for ... else` as "for ... *then-if-no-break*"; it's a search idiom, not an alternative branch.

---

## 5. Learning Path

**Suggested pacing**: Problems 1–8 are the essential core and a solid first session — don't continue until you can write an `if`/`elif` chain, a `for` loop with accumulation, and a `break`/`continue` loop without looking. Then take the companions (9–13) and finish with the from-scratch training loop (Problem 14), which is the one that proves it all came together.

**Self-check before continuing** — without notes, can you:
- Explain why branch *order* matters in an `if`/`elif` chain, and when to use separate `if`s instead?
- Write `range` calls that produce `0–9`, `1–10`, and the even numbers `0–8`?
- Use `break` to exit early and `continue` to skip, and predict the output of Problem 8?
- Pair two lists with `zip` and count matches?
- Say what makes a `while` loop terminate, and what `for`/`else` actually means?

If any are shaky, redo the relevant problem — the recall test (write it from a blank file) is the one that matters for interviews, not recognition.

**What's next**: Tutorial #04 (Lists) gives your loops something rich to iterate over and build up, and makes the "build a new list instead of mutating during iteration" fix from Gotcha 1 a first-class skill. Further out, Tutorial #17 (Comprehensions & Generators) shows how to fold the simplest of these loops into a single expressive line — but only once the long form is automatic.
