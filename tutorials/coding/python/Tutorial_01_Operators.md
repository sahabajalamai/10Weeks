# Tutorial #01: Python Operators — AIML-Focused Practice Guide

**Tutorial Series**: #01 of 32 | **Category**: Fundamentals

---

## 0. Introduction

An **operator** is a symbol that performs an action on one or more values. When you write `3 + 4`, the `+` is the operator and `3` and `4` are its *operands*. That's the whole idea — operators are the verbs of Python, the things that actually *do* something to your data.

You'll use operators in literally every program you write, so this is the right place to start. Most of them are intuitive (`+`, `-`, `*`), but a handful have sharp edges that trip up even experienced engineers: the difference between `/` and `//`, why `0.1 + 0.2` isn't `0.3`, when to use `is` versus `==`, and what Python's `@` symbol does (spoiler: it's matrix multiplication, the single most-used operation in machine learning). Getting these right now saves you from subtle bugs later.

**Prerequisites**: None — this is the first tutorial. You only need a way to run Python (a REPL, a `.py` file, or a notebook) and Python 3.10 or newer. A couple of the later examples use NumPy (`pip install numpy`); they're marked optional.

**Time estimate**: 2–3 hours for the essential problems, 4–5 hours if you do everything including the from-scratch challenges.

**After this tutorial you'll be able to**: choose the correct operator for arithmetic, comparison, and logic without hesitation; explain why `is` and `==` are not interchangeable; predict the result of an expression by applying precedence rules; and recognize where these operators reappear in NumPy and pandas. Tutorial #03 (Control Flow) leans heavily on the comparison and logical operators you'll practice here, so this is the foundation for that one.

---

## 1. Practice Problems

Work these in order. Open a blank file and type each solution yourself — don't just read along. The point is to reach the end of this list able to write any of these unaided.

**Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — Warm-up arithmetic *(~5 min)*
Given `a = 17` and `b = 5`, print their sum, difference, product, and quotient. Predict each result before you run it.

### ⭐ Problem 2 — True division vs. floor division *(~10 min)*
Using the same `a = 17`, `b = 5`, print `a / b`, `a // b`, and `a % b`. Explain in a comment what `//` and `%` each return and confirm that `(a // b) * b + (a % b) == a`.

### ⭐ Problem 3 — Powers and roots *(~10 min)*
Compute `2 ** 10` (a power) and `144 ** 0.5` (a square root via fractional exponent). Then compute `2 ** -1` and explain the result.

### ⭐ Problem 4 — Comparisons return booleans *(~10 min)*
For `x = 8`, evaluate and print `x > 5`, `x == 8`, `x != 10`, and `x <= 7`. Note that each one is a `bool` — you'll feed these straight into `if` statements in Tutorial #03.

### ⭐ Problem 5 — Combining conditions with `and` / `or` / `not` *(~15 min)*
Write three expressions that check whether a number `score` (try it with `score = 75`) is: (a) between 60 and 90 inclusive, (b) either below 50 or above 95, (c) *not* equal to 100. Use chained comparison for (a) — Python lets you write `60 <= score <= 90`.

### ⭐ Problem 6 — Membership testing *(~10 min)*
Given `vocab = ["cat", "dog", "fish"]` and `config = {"lr": 0.01, "epochs": 10}`, check whether `"dog"` is in `vocab` and whether `"lr"` is in `config` (membership on a dict checks its *keys*). Then check that `"bird"` is `not in vocab`.

### ⭐ Problem 7 — The accumulator pattern *(~15 min)*
Start with `total = 0`. Using a loop over `[4, 8, 15, 16, 23, 42]`, add each number to `total` with the `+=` operator. Then compute the average. This `+=` pattern is how you sum a column, accumulate a loss, or count occurrences — you'll reach for it constantly.

### ○ Problem 8 — Precedence puzzle *(~10 min)*
Without running it, predict the value of `2 + 3 * 4 ** 2 - 1`. Then predict `not 5 > 3 and 2 < 1`. Run both to check, then rewrite each with parentheses so the grouping is explicit.

### ⭐ Problem 9 — `is` vs. `==` *(~15 min)*
Create `a = [1, 2, 3]` and `b = [1, 2, 3]`. Print `a == b` and `a is b` and explain why they differ. Then set `c = a` and show that `c is a` is `True`. Finally, write the correct way to check whether a variable `result` is `None`.

### ⭐ Problem 10 — Modulo for cycling and scheduling *(~15 min)*
You're training a model and want to print a checkpoint message every 5th step. Loop `step` from 0 to 19 and use `step % 5 == 0` to decide when to print. This "every Nth iteration" idiom is everywhere in training loops and logging.

### ○ Problem 11 — Floor division for batch counts *(~15 min)*
You have `n_samples = 1000` and `batch_size = 32`. Compute how many *full* batches you get with `//`, how many leftover samples with `%`, and the total number of batches needed (full batches plus a partial one) using `-(-n_samples // batch_size)` (the ceiling-division trick) — then explain why that trick works.

### ○ Problem 12 — The `@` matrix-multiply operator *(~20 min, needs NumPy)*
Create two small NumPy arrays, a `(2, 3)` matrix and a `(3, 2)` matrix, and multiply them with the `@` operator. Print the result and its shape. Confirm that `A @ B` is *not* the same as element-wise `A * B` (and that `A * B` even fails here due to shape mismatch). This single operator is the workhorse of every neural network.

### ○ Problem 13 — From scratch: a validation gate *(~25 min)*
Close everything you've written. From a blank file, write a function `is_valid_input(value, low, high)` that returns `True` only when `value` is a number (not `None`), is greater than or equal to `low`, **and** is less than or equal to `high`. Use logical operators and rely on short-circuit evaluation so that the `None` check happens before the comparisons. Test it with a value, a too-high value, and `None`.

---

## 2. Quick Reference

### Arithmetic operators

| Operator | Name | Example | Result |
|---|---|---|---|
| `+` | Addition | `7 + 2` | `9` |
| `-` | Subtraction | `7 - 2` | `5` |
| `*` | Multiplication | `7 * 2` | `14` |
| `/` | True division (always `float`) | `7 / 2` | `3.5` |
| `//` | Floor division (rounds *down*) | `7 // 2` | `3` |
| `%` | Modulo (remainder) | `7 % 2` | `1` |
| `**` | Exponentiation | `7 ** 2` | `49` |
| `@` | Matrix multiplication | `A @ B` | (array) |

### Comparison operators — each returns a `bool`

| Operator | Meaning | Example |
|---|---|---|
| `==` | Equal *in value* | `3 == 3.0` → `True` |
| `!=` | Not equal | `3 != 4` → `True` |
| `>` `<` | Greater / less than | `3 < 4` → `True` |
| `>=` `<=` | Greater/less or equal | `3 <= 3` → `True` |

### Logical operators

| Operator | Meaning | Note |
|---|---|---|
| `and` | True if **both** sides are truthy | Short-circuits: stops at first falsy |
| `or` | True if **either** side is truthy | Short-circuits: stops at first truthy |
| `not` | Inverts the boolean | `not True` → `False` |

### Identity & membership

| Operator | Meaning |
|---|---|
| `is` / `is not` | Same object in memory (use for `None`) |
| `in` / `not in` | Membership in a sequence, set, or dict's keys |

### Augmented assignment

`x += 1` is shorthand for `x = x + 1`. Every arithmetic operator has one: `-=`, `*=`, `/=`, `//=`, `%=`, `**=`, and `@=`.

### Operator precedence (high → low, the parts you'll actually hit)

`**`  →  unary `-`  →  `*` `/` `//` `%` `@`  →  `+` `-`  →  comparisons (`<`, `==`, `is`, `in`, …)  →  `not`  →  `and`  →  `or`

When in doubt, **add parentheses**. They cost nothing and make intent obvious.

---

### Progressive examples

Each example adds one capability over the previous one.

**Example A — minimal: a single computation**

```python
def rectangle_area(width: float, height: float) -> float:
    """Multiply two sides. The simplest possible use of an operator."""
    return width * height


print(rectangle_area(4, 5))  # 20
```

**Example B — adds comparison + logical for a guard clause**

```python
def rectangle_area(width: float, height: float) -> float:
    """Same calculation, but reject nonsense input first."""
    # `or` short-circuits: if width <= 0 is True, height is never checked.
    if width <= 0 or height <= 0:
        raise ValueError("Sides must be positive.")
    return width * height


print(rectangle_area(4, 5))   # 20
# print(rectangle_area(-1, 5))  # raises ValueError
```

**Example C — adds the accumulator pattern with `+=`**

```python
def mean(numbers: list[float]) -> float:
    """Sum with += then divide. The accumulate-then-reduce shape
    shows up everywhere: totals, running losses, counts."""
    if not numbers:          # empty list -> avoid dividing by zero
        raise ValueError("Cannot take the mean of an empty list.")

    total = 0.0
    for value in numbers:
        total += value       # augmented assignment
    return total / len(numbers)  # true division -> float


print(mean([4, 8, 15, 16, 23, 42]))  # 18.0
```

**Example D — production-ish: batching math with `//`, `%`, and `**`**

```python
def training_plan(n_samples: int, batch_size: int, base_lr: float) -> dict:
    """Compute a small training schedule from operator arithmetic.

    Combines floor division (full batches), modulo (leftover samples),
    ceiling division (total batches incl. a partial one), and
    exponentiation (a simple decayed learning rate).
    """
    if n_samples <= 0 or batch_size <= 0:
        raise ValueError("n_samples and batch_size must be positive.")

    full_batches = n_samples // batch_size          # whole batches
    leftover = n_samples % batch_size               # samples in last partial batch
    total_batches = -(-n_samples // batch_size)     # ceiling division
    # Decay the LR: halve it once per "decade" of batches. ** does the power.
    decayed_lr = base_lr * (0.5 ** (total_batches // 10))

    return {
        "full_batches": full_batches,
        "leftover_samples": leftover,
        "total_batches": total_batches,
        "effective_lr": decayed_lr,
    }


print(training_plan(n_samples=1000, batch_size=32, base_lr=0.01))
# {'full_batches': 31, 'leftover_samples': 8, 'total_batches': 32, 'effective_lr': 0.005}
```

---

## 3. Why It Matters

Operators look elementary, but the ones you practiced map directly onto the daily reality of ML and backend work:

- **`@` is the core of deep learning.** A neural network layer is, at heart, `inputs @ weights + bias`. Both NumPy and PyTorch overload `@` to mean matrix multiplication, so the operator you used in Problem 12 is the exact operation running billions of times inside a training job. `np.matmul(A, B)`, `torch.matmul(a, b)`, and `A @ B` are the same thing.

- **Comparison operators become boolean masking.** When you write `df[df["age"] > 30]` in pandas or `array[array > 0]` in NumPy, the `> 0` produces a boolean array that selects elements. The comparison you practiced on a single number scales up to filtering millions of rows with identical syntax. The ReLU activation — clipping negatives to zero — is essentially `x * (x > 0)`.

- **`//` and `%` run your training loops.** Splitting a dataset into batches is floor division; deciding "log every 100 steps" or "save a checkpoint every epoch" is modulo (`step % log_interval == 0`); cycling an index back to the start of a buffer is `index % capacity`.

- **`is None` is the correct null check.** Functions across the ecosystem use `None` as a sentinel for "not provided." The idiomatic, reliable test is `if x is None:` — identity, not equality — for reasons the gotchas below make concrete.

- **`in` powers lookups and config.** Checking whether a token is in a vocabulary, a key is in a config dict, or a feature is in an allowed set is all the membership operator. On sets and dicts it's also fast (roughly constant time), which matters at scale — you'll see why in Tutorial #07 (Sets).

You don't need to force machine learning into every line of arithmetic — `2 + 2` is just `2 + 2`. But the moment you move from plain numbers to arrays, these same operators are doing the heavy lifting, and recognizing them there is most of the battle.

---

## 4. Gotchas

Each is a wrong/right pair with the reason and a one-line takeaway.

### Gotcha 1 — `is` is not `==`

```python
# WRONG: using `is` to compare values
a = [1, 2, 3]
b = [1, 2, 3]
if a is b:        # False! Two separate lists, even with equal contents.
    print("equal")
```
```python
# RIGHT: == checks value, is checks identity (same object)
if a == b:        # True — contents match
    print("equal")
```
**Why**: `==` asks "do these have the same value?"; `is` asks "are these the exact same object in memory?" They coincide for `None` (there's only one `None`) but not for most values.
**Takeaway**: Use `==` for values; reserve `is`/`is not` for `None`, `True`, and `False`.

### Gotcha 2 — `is` *sometimes* works on numbers, which lures you into a trap

```python
# WRONG: relying on `is` for integers
x = 256
y = 256
print(x is y)     # True ... but only by accident
x = 257
y = 257
print(x is y)     # Often False!
```
```python
# RIGHT
print(x == y)     # True, reliably
```
**Why**: CPython caches small integers (−5 to 256), so `is` *appears* to work for them. Outside that range the objects are distinct. It's an implementation detail, not a rule.
**Takeaway**: Never use `is` to compare numbers — the cache will fool you.

### Gotcha 3 — Floating-point equality lies

```python
# WRONG
print(0.1 + 0.2 == 0.3)        # False!
```
```python
# RIGHT: compare with a tolerance
import math
print(math.isclose(0.1 + 0.2, 0.3))   # True
```
**Why**: `0.1`, `0.2`, and `0.3` can't be represented exactly in binary floating point, so the sum is `0.30000000000000004`. This bites hard when comparing computed metrics, losses, or coordinates.
**Takeaway**: Never test floats with `==`; use `math.isclose` (or `np.isclose` for arrays).

### Gotcha 4 — `/` always gives a float, even for clean divisions

```python
# WRONG: expecting an int index
mid = len(data) / 2        # 2.5 or even 3.0 — a float
row = data[mid]            # TypeError: list indices must be integers
```
```python
# RIGHT
mid = len(data) // 2       # integer
row = data[mid]
```
**Why**: In Python 3, `/` is *true division* and always returns a `float`, even `4 / 2` → `2.0`. Indices and counts must be `int`, so use `//`.
**Takeaway**: Use `//` whenever you need a whole-number result (indices, counts, batches).

### Gotcha 5 — Precedence: `not` binds looser than comparison

```python
# WRONG: this isn't what it looks like
if not x == y:     # parsed as: not (x == y)
    ...
# and a classic arithmetic surprise:
print(2 + 3 * 4)   # 14, not 20 — * runs before +
```
```python
# RIGHT: say what you mean, with parentheses or the right operator
if x != y:         # clearer than `not (x == y)`
    ...
print((2 + 3) * 4) # 20, if that's what you intended
```
**Why**: `**` and `*`/`/` run before `+`/`-`, comparisons run before `not`, and `and` runs before `or`. Mis-grouping changes results silently — no error, just a wrong answer.
**Takeaway**: When an expression mixes operator types, parenthesize for clarity even when you don't strictly need to.

### Gotcha 6 — `and` / `or` return an *operand*, not always a `bool`

```python
# WRONG: assuming the result is True/False
name = user_input or "default"
# If user_input is "Alice", name is "Alice". If it's "" (empty/falsy), name is "default".
# Useful! But surprising if you expected a boolean:
flag = 0 or 5
print(flag)        # 5, not True
```
```python
# RIGHT: know what you're getting
is_present = bool(user_input)      # force a real boolean if that's what you need
name = user_input or "default"      # use the idiom deliberately for fallbacks
```
**Why**: `or` returns the first truthy operand (or the last one); `and` returns the first falsy operand (or the last one). They short-circuit, which is what makes the `value or default` fallback idiom work — but the return value is the operand, not necessarily `True`/`False`.
**Takeaway**: The `x or default` fallback is great *on purpose*; just don't assume `and`/`or` hand you a clean boolean.

---

## 5. Learning Path

**Suggested pacing**: Do Problems 1–7 and 9–10 in your first session (the essentials), then come back for 8, 11, 12, and the from-scratch gate in Problem 13 once those feel automatic. Don't move on until you can write a guard clause and the accumulator pattern from a blank file without looking.

**Self-check before continuing** — can you, without notes:
- Explain the difference between `/`, `//`, and `%`, and predict all three for `17` and `5`?
- State when to use `is` versus `==`, and write the correct `None` check?
- Predict `2 + 3 * 4 ** 2` using precedence rules?
- Write `is_valid_input` (Problem 13) from scratch, relying on short-circuit evaluation?
- Say what `@` does and where it appears in ML?

If any of those is shaky, redo the relevant problem before moving on — recognition isn't the same as recall, and the next tutorials assume you can produce these, not just recognize them.

**What's next**: Tutorial #02 (Variables & Data Types) gives the operators here something to operate *on* — and explains *why* `3 == 3.0` is `True` but `3 is 3.0` is not. Then Tutorial #03 (Control Flow) puts your comparison and logical operators to work inside `if` statements and loops, which is where they really earn their keep.
