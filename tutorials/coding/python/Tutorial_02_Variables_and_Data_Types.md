# Tutorial #02: Variables and Data Types — AIML-Focused Practice Guide

**Tutorial Series**: #02 of 32 | **Category**: Fundamentals

---

## 0. Introduction

A **variable** is a name that refers to a value. A **data type** is what kind of value that is — a whole number, a decimal, a piece of text, a true/false flag. When you write `epochs = 10`, you're binding the name `epochs` to an integer value. That sounds obvious, but Python's model has one twist worth getting right from the start: a variable is a *label stuck onto an object*, not a *box that holds a value*. Two labels can point at the same object — and when that object can be changed in place, that's the source of a whole category of bugs you'll learn to avoid here.

Python is **dynamically typed**: you don't declare a variable's type, and you can rebind the same name to a different type later. That's flexible and fast to write, but it puts the responsibility on you to know what type you're actually holding — especially in data work, where everything arriving from a file or an API starts life as text and has to be converted before you can do math with it.

**Prerequisites**: Tutorial #01 (Operators). You'll use comparison and arithmetic operators throughout, and this tutorial finally explains *why* `3 == 3.0` is `True` while `3 is 3.0` is not.

**Time estimate**: 2–3 hours for the essentials, 4–5 if you do the type-hint and from-scratch sections.

**After this tutorial you'll be able to**: name and create every core Python type; convert between them deliberately (the skill behind every data-loading function); explain truthiness and use `None` correctly for missing values; predict when two variables share the same object versus hold independent copies; and read and write basic type hints. Tutorial #03 (Control Flow) depends directly on the truthiness rules you'll practice here, and Tutorials #04–07 build on the mutability ideas.

---

## 1. Practice Problems

Type each one yourself in a blank file. **Legend**: ⭐ = essential, ○ = optional/stretch.

### ⭐ Problem 1 — One of each type *(~10 min)*
Create a variable holding each of these and print both the value and its type with `type(x)`: an `int`, a `float`, a `str`, a `bool`, and `None`. Notice that `None`'s type is `NoneType`.

### ⭐ Problem 2 — Dynamic typing *(~10 min)*
Assign `value = 42`, print its type, then reassign `value = "forty-two"` and print its type again. Confirm the same name now refers to a different kind of object. Write a one-line comment explaining why this is legal in Python but would be a compile error in a statically typed language.

### ⭐ Problem 3 — Casting: the data-loading skill *(~15 min)*
You read a row from a CSV and every field is a string: `raw = ["3.14", "10", "true"]`. Convert the first to a `float`, the second to an `int`, and produce a `bool` from the third (think about why `bool("true")` and `bool("false")` both give `True` — and how you'd really parse it). Print each converted value with its type.

### ⭐ Problem 4 — What is falsy? *(~15 min)*
For each of these, predict `bool(x)` before running: `0`, `0.0`, `""`, `[]`, `{}`, `None`, `False`, `"0"`, `" "`, `42`. Then check. Make a short list of the values Python treats as falsy.

### ⭐ Problem 5 — Truthiness in practice *(~10 min)*
Given `items = []`, write a check that prints `"empty"` when the list is falsy and `"has data"` otherwise — using the list *directly* in the condition (`if items:`), not `len(items) == 0`. This idiom is everywhere in real Python.

### ⭐ Problem 6 — `None` as a sentinel *(~15 min)*
Create `result = None` to mean "no answer yet." Write the correct check for whether `result` is still unset (remember from Tutorial #01: use `is`, not `==`). Then set `result = 0` and confirm your check correctly reports it as *set* — even though `0` is falsy. This distinction (unset vs. zero) matters constantly in data work.

### ⭐ Problem 7 — Multiple assignment and the clean swap *(~10 min)*
Assign `a, b, c = 1, 2, 3` in one line. Then swap `a` and `b` using `a, b = b, a` (no temporary variable). Print before and after.

### ○ Problem 8 — Two labels, one object *(~20 min)*
Run this and explain the output:
```python
x = [1, 2, 3]
y = x
y.append(4)
print(x)   # what prints, and why?
```
Then do the same with integers (`p = 5; q = p; q += 1; print(p)`) and explain why the integer case behaves differently from the list case. This is the single most important idea in the tutorial.

### ⭐ Problem 9 — `isinstance` vs `type` *(~15 min)*
Check whether `3.0` is a `float` two ways: `type(3.0) == float` and `isinstance(3.0, float)`. Then check whether `True` is an `int`. You'll find `isinstance(True, int)` is `True` — investigate why (it's not a bug). Decide which check you'd use in real code and why.

### ○ Problem 10 — Type hints *(~20 min)*
Annotate a few variables (`learning_rate: float = 0.01`, `epochs: int = 100`, `model_name: str = "resnet"`). Then write a function `scale(value: float, factor: float) -> float` with hints on the parameters and return. Run it — confirm Python does *not* enforce the hints (passing a string still runs until the math fails), so understand what hints are actually for.

### ○ Problem 11 — Formatting output with f-strings *(~10 min)*
Given `lr = 0.001` and `acc = 0.9234`, print a status line like `lr=0.0010 | acc=92.34%` using an f-string with format specifiers (`f"{lr:.4f}"`, `f"{acc:.2%}"`). You'll use this for every training log you ever print.

### ○ Problem 12 — From scratch: type a raw record *(~25 min)*
Close your other files. From blank, write `parse_record(raw: dict) -> dict` that takes `{"age": "30", "score": "88.5", "active": "yes", "notes": ""}` and returns a dict with `age` as `int`, `score` as `float`, `active` as `bool` (true when the string is `"yes"`), and `notes` as `None` if the string is empty, else the string itself. Handle the empty-string-to-None conversion deliberately. This is a miniature of what every data-ingestion function does.

---

## 2. Quick Reference

### Core data types

| Type | Example | Notes |
|---|---|---|
| `int` | `42`, `-7`, `0` | Arbitrary precision — no overflow |
| `float` | `3.14`, `1e-3` | 64-bit; subject to rounding (see #01) |
| `bool` | `True`, `False` | A *subclass of* `int`: `True == 1` |
| `str` | `"hello"` | Immutable text (full detail in #14) |
| `NoneType` | `None` | The single "no value" object |
| `complex` | `2 + 3j` | Rarely needed in ML |
| `list` `dict` `set` `tuple` | `[...] {...}` | Containers — Tutorials #04–07 |

### Type conversion (casting)

```python
int("10")      # 10      (string -> int)
int(3.9)       # 3       truncates toward zero, does NOT round
float("3.14")  # 3.14
str(42)        # "42"
bool(0)        # False   (see truthiness)
list("abc")    # ['a', 'b', 'c']
```

### Truthiness — these are the **only** falsy values

`False`, `None`, `0`, `0.0`, `""` (empty string), `[]`, `{}`, `()`, `set()`, and `0`-length objects. **Everything else is truthy** — including `"0"`, `"False"`, `" "`, and `[0]`.

### Checking types

```python
type(x)                  # exact type object
isinstance(x, float)     # True for x and any subclass — usually what you want
isinstance(x, (int, float))  # accepts either
```

### Naming (PEP 8)

`snake_case` for variables and functions · `UPPER_CASE` for constants · descriptive names (`learning_rate`, not `lr2` or `x`) · names are case-sensitive and can't start with a digit.

### Type hints (modern Python 3.10+)

```python
count: int = 0
rate: float = 0.01
labels: list[str] = []
result: int | None = None        # "int or None"

def scale(value: float, factor: float) -> float:
    return value * factor
```
Hints document intent and power tools like editors and `mypy`. **Python does not enforce them at runtime** — they're for humans and tooling.

---

### Progressive examples

**Example A — minimal: typed variables**

```python
epochs: int = 10
learning_rate: float = 0.01
model_name: str = "baseline"
is_trained: bool = False

print(epochs, type(epochs))
print(learning_rate, type(learning_rate))
```

**Example B — adds conversion from raw text**

```python
def to_number(text: str) -> float:
    """Everything from a CSV or web form arrives as a string.
    Converting it correctly is step one of any data pipeline."""
    return float(text)   # raises ValueError on bad input like "abc"


print(to_number("3.14"))   # 3.14
print(to_number("10"))     # 10.0  (float, even though it looked like an int)
```

**Example C — adds truthiness and a None-aware default**

```python
def display_name(name: str | None) -> str:
    """Return a fallback when the name is missing OR empty.
    `not name` is True for both None and "" — exactly what we want here."""
    if not name:
        return "anonymous"
    return name


print(display_name("Alice"))   # Alice
print(display_name(""))        # anonymous
print(display_name(None))      # anonymous
```

**Example D — production-ish: type a mixed record with explicit None handling**

```python
def parse_record(raw: dict[str, str]) -> dict[str, object]:
    """Turn a row of raw strings into properly typed Python values.
    Distinguishes empty fields (-> None) from real zeros."""
    notes = raw["notes"].strip()
    return {
        "age": int(raw["age"]),
        "score": float(raw["score"]),
        "active": raw["active"].strip().lower() == "yes",
        # empty string means "missing", which is different from "" the value:
        "notes": notes if notes else None,
    }


row = {"age": "30", "score": "88.5", "active": "Yes", "notes": ""}
print(parse_record(row))
# {'age': 30, 'score': 88.5, 'active': True, 'notes': None}
```

---

## 3. Why It Matters

- **Data arrives as text; you do the typing.** CSV fields, JSON values pulled from a string, form inputs, and command-line arguments are all strings. The convert-and-validate work in Example D is the unglamorous core of every data-loading function. Get a conversion wrong — treat a string `"5"` as if it were the number `5` — and you get silent wrong answers, not crashes (see Gotcha 4).

- **`None` vs. `0` vs. empty is a real distinction.** "No measurement was taken" (`None`) is not the same as "the measurement was zero" (`0`). Collapsing them corrupts averages and counts. In pandas this surfaces as the difference between `NaN`/`None` and `0` — and missing-value handling is one of the most common real data tasks. (Note: pandas often represents missing numeric data as the float `NaN`, not Python's `None` — a subtlety worth remembering, though the *concept* of "missing vs. zero" is the same.)

- **Mutability explains a class of mysterious bugs.** When two names point at the same list, dict, or NumPy array, mutating through one changes what the other sees. This is exactly how people accidentally corrupt a dataset by "copying" it with `b = a`. Understanding name-binding now means you'll instinctively reach for `.copy()` later.

- **`float` carries the model.** Weights, gradients, learning rates, and losses are floats, which means floating-point rounding (Tutorial #01, Gotcha 3) is always lurking — compare them with tolerances, not `==`.

- **Type hints are a market skill.** Hints are everywhere in production Python and are the foundation for tools you'll meet later — editors that catch errors before you run, `mypy` for static checking, and libraries like Pydantic and FastAPI that turn hints into automatic validation. Reading a signature like `def predict(x: np.ndarray) -> np.ndarray` tells you what a function expects without running anything.

You don't need to wrap ML framing around `x = 5`. But the moment you load real data, the conversion, truthiness, missing-value, and mutability rules here are doing constant, load-bearing work.

---

## 4. Gotchas

### Gotcha 1 — Two names, one mutable object

```python
# WRONG: expecting `original` to stay unchanged
original = [1, 2, 3]
backup = original        # NOT a copy — same list, two labels
backup.append(99)
print(original)          # [1, 2, 3, 99]  — surprise!
```
```python
# RIGHT: make an actual copy
backup = original.copy()     # or list(original), or original[:]
backup.append(99)
print(original)              # [1, 2, 3] — untouched
```
**Why**: Assignment binds a name to an object; it never copies the object. For *mutable* objects (lists, dicts, sets, arrays), changes through one name are visible through every name pointing at it. (Integers and strings are immutable, so `q = p; q += 1` rebinds `q` to a new object and leaves `p` alone — which is why the integer case in Problem 8 looks different.)
**Takeaway**: Assignment shares; use `.copy()` when you need independence.

### Gotcha 2 — `int()` truncates toward zero, it doesn't round

```python
# WRONG: expecting rounding
score = int(2.9)         # 2, not 3
neg = int(-2.9)          # -2, not -3 (toward zero)
```
```python
# RIGHT: round explicitly when you mean to round
score = round(2.9)       # 3
```
**Why**: `int()` discards the fractional part. For positive numbers that's "round down," but it's really "toward zero," which differs for negatives.
**Takeaway**: Use `int()` to truncate, `round()` to round — they are not the same.

### Gotcha 3 — `bool` is a subclass of `int`

```python
# WRONG: assuming booleans aren't numbers
total = True + True + False
print(total)             # 2 — booleans count as 1 and 0!
print(isinstance(True, int))   # True
```
```python
# RIGHT: this is actually useful once you expect it
flags = [True, False, True, True]
print(sum(flags))        # 3 — counts the Trues, deliberately
```
**Why**: `True` is `1` and `False` is `0` under the hood, so they participate in arithmetic. Summing booleans to count matches is a common, legitimate trick — just don't be surprised by it.
**Takeaway**: Booleans *are* ints; `sum([...])` over a boolean list counts the `True`s.

### Gotcha 4 — A string number is not a number

```python
# WRONG: comparing across types
user_age = "30"          # came from a form, still a string
if user_age == 30:       # False! "30" is not 30
    print("adult")       # never runs
```
```python
# RIGHT: convert first
user_age = int("30")
if user_age == 30:       # True
    print("adult")
```
**Why**: Python compares value *and* type for cross-type cases; `"30" == 30` is `False`, and it does so silently — no error. This is the most common data-cleaning bug there is.
**Takeaway**: Convert raw input to the right type *before* comparing or computing.

### Gotcha 5 — `type(x) == int` lies about subclasses; use `isinstance`

```python
# WRONG: misses subclasses, including bool
def is_int(x) -> bool:
    return type(x) == int
print(is_int(True))      # False — but True really is an int

# also fragile across NumPy types: type(np.int64(5)) == int is False
```
```python
# RIGHT
def is_int(x) -> bool:
    return isinstance(x, int)
print(is_int(True))      # True
```
**Why**: `type(x) == int` demands an *exact* match and ignores inheritance. `isinstance` respects subclasses, which is almost always what you want — and it's more robust when NumPy or pandas types show up.
**Takeaway**: Default to `isinstance` for type checks; reserve `type(x) ==` for the rare case you truly need an exact match.

### Gotcha 6 — `if not x` swallows `0` and `""` when you meant `is None`

```python
# WRONG: this treats a real zero as "missing"
def has_value(x) -> bool:
    return not (not x)   # truthiness: 0, 0.0, "" all look "empty"
print(has_value(0))      # False — but 0 is a real, present value!
```
```python
# RIGHT: be explicit about what "missing" means
def has_value(x) -> bool:
    return x is not None
print(has_value(0))      # True — 0 is present
print(has_value(None))   # False — genuinely missing
```
**Why**: `if not x` is great when you want "empty *or* zero *or* missing" treated alike — but it's wrong when `0` or `""` are legitimate values and only `None` means missing. The two intents look almost identical in code.
**Takeaway**: Decide whether you mean "falsy" or "specifically `None`," and write the matching check.

---

## 5. Learning Path

**Suggested pacing**: Problems 1–7 and 9 are one session (the essentials). Problem 8 deserves real attention — sit with it until the list-vs-integer difference is intuitive, because it underpins everything in Tutorials #04–07. Come back for the type-hint and from-scratch problems (10–12) once the basics are automatic.

**Self-check before continuing** — without notes, can you:
- List every falsy value in Python?
- Explain why `b = a` does not copy a list, and fix it?
- Convert `"88.5"` to a float and `"30"` to an int, and say why comparing the raw strings to numbers fails?
- Write the correct check for "this variable is still unset" that doesn't get fooled by `0`?
- State what type hints do and do *not* do at runtime?

If any are shaky, redo that problem — the next tutorials assume you can produce these from scratch, not just recognize them.

**What's next**: Tutorial #03 (Control Flow) takes the truthiness and comparison machinery from here and #01 and builds `if`/`elif`/`else` and loops on top of it — it's where types stop being static facts and start driving decisions. Tutorial #04 (Lists) then makes the mutability ideas from Problem 8 concrete and central.
