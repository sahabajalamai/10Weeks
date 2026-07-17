# Tutorial #08: Functions — AIML-Focused Practice Guide

**Tutorial Series**: #08 of 32 | **Category**: Fundamentals

---

## 0. Introduction

A **function** is a named, reusable block of code that takes inputs (**parameters**), does something, and usually hands back a result (**return value**). Functions are how you stop repeating yourself and start building: every preprocessing step, every metric calculation, every training routine you write will live inside a function. They're also the unit of *thought* — a well-named function lets you reason about "load the data" without re-reading how it's done each time.

This is the capstone of the Fundamentals block, and it pulls the previous seven tutorials together. A function's parameters hold the types from Tutorial #02; it returns multiple values as a tuple (Tutorial #05, finally cashed in); it takes lists and dicts as arguments (Tutorials #04, #06) and must be careful not to mutate them (Tutorial #04's aliasing lessons); and its body is the control flow from Tutorial #03, often with an early-return guard clause. It also surfaces the single most infamous Python trap — the **mutable default argument** — which several earlier examples quietly avoided and which you'll now meet head-on.

**Prerequisites**: Tutorials #01–07. In particular #02 (types, `None`), #03 (control flow), #04 (list mutability), #05 (tuples and multiple return), and #06 (dicts as arguments).

**Time estimate**: 3–4 hours for the essentials, 5–6 with the scope, side-effects, and from-scratch sections.

**After this tutorial you'll be able to**: define functions with positional, keyword, and default parameters; return one or several values and unpack them; write docstrings and type-hinted signatures; use guard clauses for input validation; reason about local vs. global scope; and avoid the mutable-default-argument bug and accidental side effects. Tutorial #09 (Lambda) introduces small anonymous functions, Tutorial #13 (Args & Kwargs) expands the `*args`/`**kwargs` you'll glimpse here, and Tutorial #18 (Decorators) builds on functions being first-class objects.

---

## 1. Practice Problems

Type each in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — Define and call *(~10 min)*
Write `greet(name)` that returns the string `"Hello, <name>!"`. Call it with `"Alice"` and print the result. Note the difference between the function *returning* the string and *printing* it (see Gotcha 3).

### ⭐ Problem 2 — Multiple parameters *(~10 min)*
Write `rectangle_area(width, height)` that returns their product. Call it with positional arguments `rectangle_area(4, 5)`.

### ⭐ Problem 3 — Default parameter values *(~15 min)*
Write `power(base, exponent=2)` that returns `base ** exponent`. Call it with one argument (uses the default, squaring) and with two. Defaults let a function have sensible behavior without forcing every caller to specify everything.

### ⭐ Problem 4 — Keyword arguments *(~15 min)*
Write `train(model, lr=0.01, epochs=100)`. Call it passing `lr` and `epochs` *by name* in a different order than they're declared: `train("resnet", epochs=50, lr=0.001)`. Confirm keyword arguments make calls self-documenting and order-independent.

### ⭐ Problem 5 — Multiple return values *(~20 min)*
This is the payoff from Tutorial #05. Write `min_max_mean(values)` that returns three numbers — the minimum, maximum, and mean — as a tuple. Call it and unpack: `lo, hi, avg = min_max_mean([...])`. Print each.

### ⭐ Problem 6 — Docstring and type hints *(~15 min)*
Take your `min_max_mean` and add a one-line docstring describing what it does, plus type hints on the parameter and return (`values: list[float] -> tuple[float, float, float]`, from Tutorial #02). Access the docstring with `help(min_max_mean)` or `min_max_mean.__doc__`.

### ⭐ Problem 7 — Guard clause / early return *(~20 min)*
Write `safe_divide(a, b)` that returns `None` immediately if `b == 0` (the guard clause, using early `return` from Tutorial #03), otherwise returns `a / b`. Test it with a normal case and a divide-by-zero case. Early returns keep the main logic un-nested and readable.

### ⭐ Problem 8 — The mutable default argument trap *(~25 min)*
Write this buggy function and call it three times, appending one item each call:
```python
def add_item(item, basket=[]):   # buggy!
    basket.append(item)
    return basket
```
Observe that the basket keeps growing across calls. Then fix it using the `None` sentinel pattern (`basket=None` … `if basket is None: basket = []`). Explain *why* the bug happens. This is the most famous gotcha in Python.

### ○ Problem 9 — Local vs global scope *(~20 min)*
Create a module-level `count = 0`. Write a function that tries to do `count += 1` inside and observe the `UnboundLocalError`. Then fix it two ways: by passing `count` in and returning the new value (preferred), and by declaring `global count` (and note why the first way is usually better).

### ○ Problem 10 — Pure function vs side effect *(~25 min)*
Write `normalize_inplace(values)` that sorts the passed list in place (a side effect — the caller's list changes, per Tutorial #04). Then write `normalized(values)` that returns a *new* sorted list and leaves the input untouched (a pure function). Demonstrate the difference and say which you'd prefer for reproducible ML code.

### ○ Problem 11 — Functions are first-class objects *(~20 min)*
Write `apply(func, value)` that calls `func(value)` and returns the result. Pass it `abs` and `-5`, then a small function you define yourself. This previews Tutorial #09 (lambdas as arguments) and Tutorial #18 (decorators).

### ○ Problem 12 — `*args` (a taste) *(~15 min)*
Write `total(*numbers)` that sums any number of arguments and returns the sum. Call it with two, then five arguments. Full treatment is Tutorial #13 — here just see that `*args` collects extra positional arguments into a tuple.

### ○ Problem 13 — `**kwargs` (a taste) *(~15 min)*
Write `make_config(**options)` that returns the keyword arguments as a dict, merged over some defaults. Call it with `make_config(lr=0.01, epochs=50)`. Note `**kwargs` collects extra keyword arguments into a dict (Tutorial #06).

### ○ Problem 14 — From scratch: a preprocessing function *(~30 min)*
Close your other files. From blank, write `preprocess(values: list[float], clip_min: float = 0.0, clip_max: float = 1.0) -> tuple[list[float], dict]` that: validates the input isn't empty (raise `ValueError`); clips each value into `[clip_min, clip_max]` *without mutating the caller's list*; and returns the cleaned list plus a small stats dict (`{"n_clipped": ...}`). Unpack the result at the call site. This combines defaults, validation, no-side-effects, and multiple return — the full toolkit.

---

## 2. Quick Reference

### Defining and calling

```python
def function_name(param1: int, param2: str = "default") -> bool:
    """One-line summary of what the function does."""
    ...
    return True            # functions without a return give back None


result = function_name(5)              # positional
result = function_name(5, param2="x")  # keyword
```

### Parameters and arguments

```python
def f(a, b, c=10):         # a, b required; c has a default
    return a + b + c

f(1, 2)              # 13  (c defaults to 10)
f(1, 2, 3)           # 6   (positional)
f(1, c=3, b=2)       # 6   (keywords, any order after positionals)
```
**Rule**: positional arguments must come *before* keyword arguments in a call (Gotcha 5).

### Returning values

```python
def stats(xs: list[float]) -> tuple[float, float]:
    return min(xs), max(xs)       # multiple values -> a tuple (Tutorial #05)

lo, hi = stats([3.0, 1.0, 2.0])   # caller unpacks
```
No `return`, or a bare `return`, gives back `None`.

### The safe mutable-default pattern

```python
def append_to(item, target: list | None = None) -> list:
    if target is None:        # create a fresh list each call
        target = []
    target.append(item)
    return target
```

### Scope (LEGB, briefly)

Python looks up names **L**ocal → **E**nclosing → **G**lobal → **B**uilt-in. Assigning to a name inside a function makes it local unless you declare `global` (or `nonlocal`). Prefer passing values in and returning them out over reaching for `global`.

### `*args` / `**kwargs` (full detail in Tutorial #13)

```python
def f(*args, **kwargs):
    # args  -> tuple of extra positional arguments
    # kwargs -> dict of extra keyword arguments
    ...
```

---

### Progressive examples

**Example A — minimal: one input, one output**

```python
def to_celsius(fahrenheit: float) -> float:
    """Convert Fahrenheit to Celsius."""
    return (fahrenheit - 32) * 5 / 9


print(to_celsius(98.6))   # 37.0
```

**Example B — adds a guard clause and a default**

```python
def safe_divide(a: float, b: float, default: float = 0.0) -> float:
    """Divide a by b, returning `default` instead of crashing on b == 0."""
    if b == 0:
        return default        # early return keeps the happy path un-nested
    return a / b


print(safe_divide(10, 2))    # 5.0
print(safe_divide(10, 0))    # 0.0
```

**Example C — adds multiple return values**

```python
def summarize(values: list[float]) -> tuple[float, float, float]:
    """Return (min, max, mean) for a non-empty list of numbers."""
    if not values:                       # guard against empty input
        raise ValueError("Cannot summarize an empty list.")
    return min(values), max(values), sum(values) / len(values)


low, high, avg = summarize([0.4, 0.9, 0.2])   # unpack the tuple
print(f"min={low} max={high} mean={avg:.3f}")
```

**Example D — production-ish: pure preprocessing with validation**

```python
def preprocess(
    values: list[float],
    clip_min: float = 0.0,
    clip_max: float = 1.0,
) -> tuple[list[float], dict[str, int]]:
    """Clip values into [clip_min, clip_max] WITHOUT mutating the input.

    Returns the cleaned list and a small stats dict. Being a 'pure'
    function (no side effects on the caller's data) keeps results
    reproducible — important for ML pipelines.
    """
    if not values:
        raise ValueError("values must not be empty.")
    if clip_min > clip_max:
        raise ValueError("clip_min cannot exceed clip_max.")

    cleaned: list[float] = []
    n_clipped = 0
    for v in values:                     # build a NEW list (Tutorial #04)
        clipped = max(clip_min, min(v, clip_max))
        if clipped != v:
            n_clipped += 1
        cleaned.append(clipped)

    return cleaned, {"n_clipped": n_clipped}


result, stats = preprocess([-0.5, 0.3, 1.7, 0.8])
print(result)   # [0.0, 0.3, 1.0, 0.8]
print(stats)    # {'n_clipped': 2}
```

---

## 3. Why It Matters

- **Functions are the unit of reuse and reasoning.** Real ML code is functions all the way down — `load_data`, `preprocess`, `train`, `evaluate`, `save_checkpoint`. Each one names a step so you can compose them without re-reading the details. Example D is the literal shape of a preprocessing step you'd call inside a training pipeline.

- **Multiple return is how you report results.** `return loss, accuracy` and `lo, hi, avg = summarize(...)` are everywhere, because computations naturally produce several related numbers. The tuple-pack-and-unpack from Tutorial #05 is the mechanism, and you'll use it in almost every nontrivial function from here on.

- **Defaults and keyword arguments are how hyperparameters travel.** `def train(model, lr=0.01, epochs=100, ...)` lets a caller override just what they care about and rely on sensible defaults for the rest — exactly how training APIs are designed. Calling with keywords (`train(model, lr=0.001)`) is self-documenting.

- **The mutable-default bug is a real, recurring failure.** A `def f(history=[])` that accumulates state across calls is a genuine production bug that has bitten countless people (Problem 8). Internalizing the `None`-sentinel fix now means you'll never write it. It's also a favorite interview question because it tests whether you understand *when* default arguments are evaluated (once, at definition).

- **Pure functions make ML reproducible.** A function that mutates its input (Tutorial #04 side effects) can make a pipeline's behavior depend on call order — a nightmare for reproducibility. Preferring functions that take inputs and return new outputs, leaving arguments untouched, is a habit that pays off across the whole series.

You won't force ML framing onto `add(2, 3)` — sometimes a function just adds. But preprocessing, metrics, and training steps are real, constant uses where good function design is the difference between a maintainable pipeline and a fragile one.

---

## 4. Gotchas

### Gotcha 1 — The mutable default argument

```python
# WRONG: the default list is created ONCE and shared across all calls
def add_item(item, basket=[]):
    basket.append(item)
    return basket

print(add_item("a"))   # ['a']
print(add_item("b"))   # ['a', 'b']  — last call's data leaked in!
```
```python
# RIGHT: use None as a sentinel and build fresh each call
def add_item(item, basket: list | None = None) -> list:
    if basket is None:
        basket = []
    basket.append(item)
    return basket
```
**Why**: Default values are evaluated **once**, when the function is *defined*, not each time it's called. A mutable default (list, dict, set) is therefore the *same object* on every call, so mutations persist.
**Takeaway**: Never use a mutable default; use `None` and create the real default inside the body.

### Gotcha 2 — Forgetting `return` gives back `None`

```python
# WRONG: the function computes but never returns
def square(x):
    result = x * x       # computed... and discarded

value = square(5)
print(value)             # None
```
```python
# RIGHT
def square(x: float) -> float:
    return x * x         # hand the result back
```
**Why**: A function with no `return` statement returns `None`. The computation happens, but the caller gets nothing useful.
**Takeaway**: If a function is meant to produce a value, it must `return` it.

### Gotcha 3 — `print` shows; `return` gives back

```python
# WRONG: printing instead of returning, then trying to use the result
def add(a, b):
    print(a + b)         # displays to the screen only

total = add(2, 3)        # prints 5, but...
print(total * 2)         # TypeError — total is None, not 5
```
```python
# RIGHT: return the value; let the caller decide whether to print it
def add(a: float, b: float) -> float:
    return a + b

total = add(2, 3)        # 5
print(total * 2)         # 10
```
**Why**: `print` is a side effect for humans; `return` is what makes a value available to the rest of the program. Beginners often conflate them.
**Takeaway**: Return values you'll use; print only for display. They are not interchangeable.

### Gotcha 4 — Accidentally mutating a caller's argument

```python
# WRONG: a "sort" function quietly reorders the caller's data
def get_sorted(data):
    data.sort()          # mutates the original list in place!
    return data

original = [3, 1, 2]
result = get_sorted(original)
print(original)          # [1, 2, 3] — the caller's list was changed too
```
```python
# RIGHT: don't touch the input; return a new list
def get_sorted(data: list[int]) -> list[int]:
    return sorted(data)  # new list; original untouched (Tutorial #04)
```
**Why**: Lists, dicts, and sets are passed by reference (Tutorial #02 aliasing), so mutating them inside a function changes the caller's object — an invisible side effect.
**Takeaway**: Unless mutation is the explicit purpose, work on a copy or return a new object.

### Gotcha 5 — Positional arguments can't follow keyword arguments

```python
# WRONG: positional after keyword is a SyntaxError
def f(a, b, c):
    return a + b + c

f(1, b=2, 3)             # SyntaxError: positional argument follows keyword argument
```
```python
# RIGHT: all positionals first, then keywords
f(1, 2, c=3)             # fine
f(1, b=2, c=3)           # fine
```
**Why**: Once you start naming arguments, Python can no longer figure out where a later positional value belongs.
**Takeaway**: In a call, put every positional argument before any keyword argument.

### Gotcha 6 — `func` is the function; `func()` calls it

```python
# WRONG: referencing the function without calling it
def get_default_lr():
    return 0.01

lr = get_default_lr      # forgot the parentheses!
print(lr * 2)            # TypeError — lr is a function object, not 0.01
```
```python
# RIGHT: call it with parentheses
lr = get_default_lr()    # 0.01
print(lr * 2)            # 0.02
```
**Why**: A function's name without `()` is the function *object* itself (which is useful for passing it around — Problem 11). With `()`, you actually run it.
**Takeaway**: To use a function's result, call it with parentheses; the bare name is the function itself.

---

## 5. Learning Path

**Suggested pacing**: Problems 1–8 are the essential core and a focused session. The must-internalize ones are multiple return (Problem 5), the guard-clause pattern (Problem 7), and — above all — the mutable default argument (Problem 8); do not skip it, as it's both a real bug and a stock interview question. Then take scope, side effects, and first-class functions (9–11), glance at `*args`/`**kwargs` (12–13), and finish with the preprocessing challenge (Problem 14).

**Self-check before continuing** — without notes, can you:
- Write a function that returns three values and a caller that unpacks them?
- Write a guard clause that returns early on bad input?
- Reproduce the mutable-default bug *and* the `None`-sentinel fix, and explain *why* the bug happens?
- Explain the difference between `print` and `return`, and between a function that mutates its argument and one that returns a new value?
- Say what `func` (no parens) gives you versus `func()`?

If any are shaky, redo that problem — writing it from a blank file is the bar, not recognition.

**What's next**: You've finished the Fundamentals block (#01–08) — you can now write real, structured Python. Tutorial #09 (Lambda) introduces small anonymous functions, most useful as the `key=` arguments you've already met in sorting. Tutorial #13 (Args & Kwargs) expands the `*args`/`**kwargs` taste from Problems 12–13 into full flexibility, and Tutorial #18 (Decorators) builds directly on functions being first-class objects (Problem 11). The function is the container everything else in this series goes inside.
