# JavaScript Homework: Eloquent JavaScript — Chapters 8–12

Due: **Monday, November 30th, 2026, at 11:59 PM**

## Source

**Eloquent JavaScript, 4th Edition** by Marijn Haverbeke (2024; updated to ECMAScript 2024).

This homework covers all exercises in **Chapters 8–12**, for a total of **15 exercises**.

---

## General Requirements

- Complete all 15 exercises.
- Write your own JavaScript solutions and explanations.
- Test each implementation with the examples in the book and additional edge cases.
- Use clear names, consistent formatting, and meaningful comments.
- Do not silently ignore errors or rejected promises.
- For design questions, include diagrams or a clear written explanation of module dependencies.
- For Chapter 12, build on the Egg language parser and evaluator developed in the chapter.

### Recommended Environment

Use **Node.js 22 LTS (2024)**. Use ES modules for the module exercises and ensure your project is configured to run them (for example, with `"type": "module"` in `package.json`).

---

# Chapter 8 — Bugs and Errors

## 1. Retry

You are given a function called `primitiveMultiply(a, b)`.

- In 20% of calls, it successfully multiplies the two numbers and returns the result.
- In the other 80% of calls, it throws an exception of type `MultiplicatorUnitFailure`.

Write a function:

```javascript
reliableMultiply(a, b);
```

that repeatedly calls `primitiveMultiply` until it succeeds, then returns the result.

### Requirements

- Use `try` and `catch`.
- Retry only when the exception is an instance of `MultiplicatorUnitFailure`.
- Rethrow any other exception instead of swallowing it.
- Test the function with `reliableMultiply(8, 8)`, which should eventually return `64`.

---

## 2. The Locked Box

You are given a `box` object with:

- A `locked` property.
- `unlock()` and `lock()` methods.
- A `content` getter that throws an error when the box is locked.
- A private array that can be accessed through `content` only while unlocked.

Write:

```javascript
withBoxUnlocked(body);
```

The function must unlock the box, run the supplied function, and ensure the box is locked again before returning—even if `body` throws an exception.

### Requirements

- Use a `try...finally` structure.
- Preserve and propagate exceptions thrown by `body`.
- Test normal completion and exceptional completion.
- **Extra:** If the box was already unlocked when `withBoxUnlocked` was called, leave it unlocked afterward.

---

# Chapter 9 — Regular Expressions

## 3. Regexp Golf

Write a regular expression for each of the following patterns. Each expression should match strings containing the requested pattern and reject strings that do not.

1. `car` and `cat`
2. `pop` and `prop`
3. `ferret`, `ferry`, and `ferrari`
4. Any word ending in `ious`
5. A whitespace character followed by a period, comma, colon, or semicolon
6. A word longer than six letters
7. A word without the letter `e` or `E`

### Requirements

- Use regular expressions, not manual string-search logic.
- Test each expression against positive and negative examples.
- Once an expression works, see whether you can make it shorter without changing its behavior.

---

## 4. Quoting Style

Imagine you have written a story and used single quotation marks to mark dialogue. You now want to replace the dialogue quotes with double quotes while keeping apostrophes in contractions such as `aren't`.

Write a call to the string `replace` method that performs this transformation.

### Example

Input:

```text
'I'm the cook,' he said, 'it's my job.'
```

Expected output:

```text
"I'm the cook," he said, "it's my job."
```

### Requirements

- Use a regular expression with `replace`.
- Do not change apostrophes inside words.
- Account for quotes at the beginning or end of the string.
- Preserve any characters surrounding the quotation marks.

---

## 5. Numbers Again

Write a regular expression that matches only JavaScript-style numeric literals in the forms described below.

### Requirements

Support:

- An optional leading `+` or `-` sign.
- Integer values.
- Decimal values.
- Exponent notation, such as `5e-3` or `1E10`.
- An optional sign in the exponent.
- A decimal point with digits on either side, or digits on only one side.

Examples that should match:

```text
1
-1
+15
1.55
.5
5.
1.3e2
1E-4
1e+12
```

Examples that should not match:

```text
1a
+-1
1.2.3
1+1
1e4.5
.5.
1f5
.
```

Anchor the expression so that it validates the entire string, not just a substring.

---

# Chapter 10 — Modules

## 6. A Modular Robot

The robot project from Chapter 7 contains the following bindings:

```text
roads
buildGraph
roadGraph
VillageState
runRobot
randomPick
randomRobot
mailRoute
routeRobot
findRoute
goalOrientedRobot
```

Plan how you would divide this project into modules.

### Requirements

- Identify the modules you would create.
- Assign each binding to an appropriate module.
- Describe which modules depend on which other modules.
- Define the public interface (exports) of each module.
- Identify functionality that could reasonably come from an NPM package.
- Explain whether you would use an existing package or implement that functionality yourself, and why.

### Deliverable

Include a module dependency diagram and a short explanation of your design decisions.

There is more than one valid design. Your design should aim for clear responsibilities and limited coupling.

---

## 7. Roads Module

Create an **ES module** based on the road data from Chapter 7.

The module must contain the array of roads and export a graph data structure called:

```javascript
roadGraph;
```

It must depend on a module:

```text
./graph.js
```

That module exports a function called:

```javascript
buildGraph;
```

`buildGraph` expects an array of two-element arrays, where each pair represents the start and end points of a road.

### Requirements

- Import `buildGraph` from `./graph.js`.
- Convert the road strings into the two-element array format expected by `buildGraph`.
- Build the graph using `buildGraph`.
- Export `roadGraph`.
- Demonstrate that another module can import and use `roadGraph`.

Use ES module `import` and `export` syntax.

---

## 8. Circular Dependencies

A circular dependency occurs when module A depends on module B and module B also depends, directly or indirectly, on module A.

### Requirements

Explain how the CommonJS `require` mechanism handles circular dependencies.

Your explanation should address:

- What happens when a module starts loading.
- When its interface object is added to the module cache.
- What happens if another module requires it before it has finished loading.
- Why returning the cached interface prevents repeated loading and unbounded recursion.

Include a small two-module example or a diagram showing the dependency cycle and the loading sequence.

---

# Chapter 11 — Asynchronous Programming

## 9. Quiet Times

A security camera near Carla's lab records a timestamp whenever its motion sensor is activated. The timestamps are stored in log files, with one timestamp per line. A file named `camera_logs.txt` contains the names of those log files.

Write an asynchronous function:

```javascript
activityTable(day);
```

that returns an array of **24 numbers**, one for each hour of the day. Each number represents how many camera-activity observations occurred during that hour on the requested day of the week.

Days use the numbering returned by `Date.getDay()`:

- Sunday: `0`
- Monday: `1`
- ...
- Saturday: `6`

### Requirements

- Read `camera_logs.txt` using the provided `textFile` function.
- Read the log files listed in that file.
- Convert each timestamp to a number and create a `Date` object.
- Count only timestamps whose day matches the requested `day`.
- Increment the corresponding hour in the 24-element result array.
- Return the completed table.
- Use `async`/`await`.

The book's sandbox provides `textFile` and `activityGraph`. Use `activityGraph` to display the resulting table.

---

## 10. Real Promises

Rewrite the `activityTable(day)` function from the previous exercise without using `async` or `await`.

### Requirements

- Use ordinary Promise methods such as `then`.
- Read the logfile list and then read the listed log files.
- Use `Promise.all` where appropriate to handle multiple file reads.
- Return a promise that resolves to the same 24-element activity table.
- Ensure file-reading failures propagate as promise rejections.

### Written Questions

1. Which approach is likely to finish sooner when reading multiple files: sequential `await` calls in a loop, or starting the reads together with `Promise.all`? Explain why.
2. If one filename is misspelled and its read fails, explain how that failure reaches the promise returned by `activityTable`.

---

## 11. Building Promise.all

Implement a function:

```javascript
Promise_all(promises);
```

that behaves like the built-in `Promise.all`.

### Requirements

- Accept an array of promises.
- Return a promise.
- Resolve with an array of results when all input promises succeed.
- Preserve the original input order in the result array, even if promises resolve in a different order.
- Reject if any input promise rejects, using the rejection reason from the failing promise.
- Handle an empty input array by resolving immediately with `[]`.
- Ensure the returned promise settles only once.

### Tests

Test at least:

- An empty array.
- Several promises that resolve after different delays.
- A mix of resolving and rejecting promises.
- Confirmation that result order matches input order rather than completion order.

Do not implement this by simply calling the built-in `Promise.all`.

---

# Chapter 12 — Project: A Programming Language

For these exercises, use the **Egg** language parser and evaluator developed in Chapter 12.

## 12. Arrays

Add support for arrays to Egg by adding three functions to its top scope:

```javascript
array(...values);
length(array);
element(array, n);
```

### Requirements

- `array(...values)` constructs an array containing the supplied values.
- `length(array)` returns the array's length.
- `element(array, n)` returns the element at index `n`.
- Add these functions to `topScope`.
- Verify that Egg programs can use them.

### Test

Run an Egg program that defines a `sum` function, loops over an array, adds its elements, and prints the result.

For the example array `[1, 2, 3]`, the result should be:

```text
6
```

---

## 13. Closure

Review how Egg's `fun` special form creates functions that can access bindings from the surrounding scope.

### Requirements

- Run and understand the nested-function example from the chapter.
- Explain how a function returned by another function can still access a local binding from the outer function.
- Trace how Egg's evaluator creates the local scope for a function call.
- Explain how JavaScript's function closures and the prototype chain of Egg's scope objects make this behavior possible.

### Test

Use an Egg program equivalent to:

```text
do(define(f, fun(a, fun(b, +(a, b)))),
   print(f(4)(5)))
```

Expected output:

```text
9
```

This exercise is primarily an explanation of the implementation already developed in the chapter.

---

## 14. Comments

Extend Egg so that it supports comments.

A `#` character should make the rest of the current line a comment. The parser should ignore comments in the same way that it ignores whitespace.

### Requirements

- Modify the `skipSpace` function.
- Treat whitespace and comments as ignorable input.
- Support multiple comments in a row.
- Support whitespace between comments.
- Support comments followed by more program text on a later line.
- Do not change the parser's behavior for valid expressions.

### Tests

Verify that these inputs parse correctly:

```text
# hello
x
```

and:

```text
a # one
   # two
()
```

The first should parse as the word `x`. The second should parse as an application of `a` with no arguments.

---

## 15. Fixing Scope

Currently, Egg's `define` special form can create a new binding in the current scope, which can unintentionally shadow a binding in an outer scope.

Add a special form:

```text
set(name, value)
```

that updates an existing binding in the nearest scope where that binding is defined.

### Requirements

- Add `set` to `specialForms`.
- Search the current scope and then its outer scopes.
- Update the first scope that already contains the requested binding.
- Return the newly assigned value.
- If no scope contains the binding, throw a `ReferenceError`.
- Do not create a new local binding when the intention is to update an outer binding.

Use `Object.getPrototypeOf` to move through the scope chain and `Object.hasOwn` to check whether a binding belongs to a particular scope.

### Tests

Verify that updating an outer binding works:

```text
do(define(x, 4),
   define(setx, fun(val, set(x, val))),
   setx(50),
   print(x))
```

Expected output:

```text
50
```

Also verify that attempting to set an undefined binding, such as `quux`, throws a `ReferenceError`.

---

# Submission Checklist

Before submitting, make sure you have:

- [ ] Completed all 15 exercises.
- [ ] Included all required JavaScript files and module files.
- [ ] Tested success and failure paths.
- [ ] Tested asynchronous behavior, including rejected promises.
- [ ] Preserved the order of results in `Promise_all`.
- [ ] Included the requested module dependency diagram.
- [ ] Included explanations for the design and reasoning exercises.
- [ ] Tested the Egg language extensions with the supplied examples.
- [ ] Used ES modules for the Roads Module exercise.
- [ ] Checked that your programs run without unexpected errors.

---

# Suggested Folder Structure

```text
javascript-homework/
├── chapter-8/
│   ├── retry.js
│   └── locked-box.js
├── chapter-9/
│   ├── regexp-golf.js
│   ├── quoting-style.js
│   └── numbers-again.js
├── chapter-10/
│   ├── modular-robot-design.md
│   ├── graph.js
│   ├── roads.js
│   ├── roads-test.js
│   └── circular-dependencies.md
├── chapter-11/
│   ├── quiet-times.js
│   ├── real-promises.js
│   └── promise-all.js
├── chapter-12/
│   ├── egg.js
│   ├── arrays.js
│   ├── closure.md
│   ├── comments.js
│   └── fixing-scope.js
├── package.json
└── README.md
```

---

# Assessment Focus

| Area                     | Focus                                                                    |
| ------------------------ | ------------------------------------------------------------------------ |
| Correctness              | Does the implementation meet the exercise requirements?                  |
| Error Handling           | Are expected errors handled without hiding unrelated failures?           |
| Regular Expressions      | Do patterns match valid cases and reject invalid ones?                   |
| Asynchronous Programming | Are promises composed correctly and failures propagated?                 |
| Module Design            | Are responsibilities, interfaces, and dependencies clear?                |
| Language Implementation  | Do the Egg extensions integrate correctly with the parser and evaluator? |
| Testing                  | Are normal cases, edge cases, and failure cases covered?                 |
| Code Quality             | Is the code readable, maintainable, and consistently formatted?          |
| Explanation              | Can you justify your design and explain the underlying mechanisms?       |

---

## Final Requirement

Be prepared to demonstrate and explain selected solutions.

You should be able to explain not only **what** your code does, but also **why** the implementation works—particularly for exception handling, module loading, asynchronous execution, promises, closures, and scope resolution.
