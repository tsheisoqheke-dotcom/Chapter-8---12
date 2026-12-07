import assert from "node:assert/strict";
import test from "node:test";
import { parse, runEgg } from "./egg.js";
import { Promise_all } from "./promise-all.js";
import { activityTable as activityTableAsync } from "./quiet-times.js";
import { activityTable as activityTablePromises } from "./real-promises.js";
import { reliableMultiply, MultiplicatorUnitFailure } from "./retry.js";
import { box, withBoxUnlocked } from "./lockedbox.js";
import { isValidNumber } from "./numbersagain.js";
import { convertQuotes } from "./qoutingstyles.js";
import { patterns } from "./regexpgolf.js";
import { buildGraph } from "./graph.js";
import { roadGraph } from "./roads.js";

test("reliableMultiply retries its expected error and rethrows other errors", () => {
  let attempts = 0;
  assert.equal(reliableMultiply(8, 8, (a, b) => {
    if (++attempts < 3) throw new MultiplicatorUnitFailure();
    return a * b;
  }), 64);
  const error = new Error("unexpected");
  assert.throws(() => reliableMultiply(1, 2, () => { throw error; }), value => value === error);
});

test("withBoxUnlocked restores lock state even when the body throws", () => {
  box.lock();
  assert.equal(withBoxUnlocked(() => box.content.length), 0);
  assert.equal(box.locked, true);
  const error = new Error("body failed");
  assert.throws(() => withBoxUnlocked(() => { throw error; }), value => value === error);
  assert.equal(box.locked, true);
  box.unlock();
  withBoxUnlocked(() => box.content.push("kept unlocked"));
  assert.equal(box.locked, false);
  box.lock();
});

test("regexp golf patterns match examples and reject non-matches", () => {
  const cases = [
    [patterns.carCat, ["car", "cat"], ["camper", "cut"]],
    [patterns.popProp, ["pop", "prop"], ["plop", "proop"]],
    [patterns.ferretFerryFerrari, ["ferret", "ferry", "ferrari"], ["ferrum"]],
    [patterns.wordEndingIous, ["delicious", "spacious room"], ["ruinous", "consciousness"]],
    [patterns.whitespacePunctuation, ["word .", "word ,"], ["word.", "word,"]],
    [patterns.wordLongerThanSixLetters, ["elephant"], ["short words"]],
    [patterns.wordWithoutE, ["red platypus", "wobbling nest"], ["earth bed", "BEET"]],
  ];
  for (const [pattern, yes, no] of cases) {
    for (const text of yes) assert.match(text, pattern);
    for (const text of no) assert.doesNotMatch(text, pattern);
  }
});

test("numeric literal validator accepts supported forms only", () => {
  for (const value of ["1", "-1", "+15", "1.55", ".5", "5.", "1.3e2", "1E-4", "1e+12"])
    assert.equal(isValidNumber(value), true, value);
  for (const value of ["1a", "+-1", "1.2.3", "1+1", "1e4.5", ".5.", "1f5", "."])
    assert.equal(isValidNumber(value), false, value);
});

test("quote conversion preserves apostrophes in contractions", () => {
  assert.equal(
    convertQuotes("'I'm the cook,' he said, 'it's my job.'"),
    '"I\'m the cook," he said, "it\'s my job."',
  );
});

test("graph construction and roads module expose connected routes", () => {
  assert.deepEqual(buildGraph([["A", "B"], ["B", "A"]]).A, ["B"]);
  assert.ok(roadGraph["Alice's House"].includes("Cabin"));
  assert.ok(roadGraph.Cabin.includes("Alice's House"));
});

test("Egg ignores comments and parses expressions", () => {
  assert.deepEqual(parse("# hello\nx"), { type: "word", name: "x" });
  assert.deepEqual(parse("a # one\n # two\n()"), {
    type: "apply",
    operator: { type: "word", name: "a" },
    args: [],
  });
});

test("Egg arrays and closures evaluate", () => {
  const sum = runEgg(
    "do(define(testSum, fun(a, do(define(i, 0), define(r, 0), while(<(i, length(a)), do(define(r, +(r, element(a, i))), define(i, +(i, 1)))), r))), testSum(array(1, 2, 3)))",
  );
  assert.equal(sum, 6);
  assert.equal(runEgg("do(define(testClosure, fun(a, fun(b, +(a, b)))), testClosure(4)(5))"), 9);
});

test("Egg set updates outer bindings and rejects unknown names", () => {
  assert.equal(runEgg("do(define(testScopeValue, 4), define(testSetter, fun(v, set(testScopeValue, v))), testSetter(50), testScopeValue)"), 50);
  assert.throws(() => runEgg("set(testUnknownBinding, 1)"), ReferenceError);
});

test("Promise_all resolves empty and preserves input order", async () => {
  assert.deepEqual(await Promise_all([]), []);
  const values = await Promise_all([
    new Promise(resolve => setTimeout(() => resolve("slow"), 15)),
    Promise.resolve("fast"),
  ]);
  assert.deepEqual(values, ["slow", "fast"]);
});

test("Promise_all rejects with the original reason", async () => {
  const reason = new Error("read failed");
  await assert.rejects(Promise_all([Promise.resolve(1), Promise.reject(reason)]), error => error === reason);
});

test("both activity table implementations count matching-day hours", async () => {
  const sundayMorning = new Date(2026, 0, 4, 8).getTime();
  const sundayLater = new Date(2026, 0, 4, 11).getTime();
  const monday = new Date(2026, 0, 5, 8).getTime();
  const files = {
    "camera_logs.txt": "one.log\ntwo.log",
    "one.log": `${sundayMorning}\n${monday}`,
    "two.log": `${sundayMorning}\n${sundayLater}`,
  };
  const readText = async name => files[name];
  for (const activityTable of [activityTableAsync, activityTablePromises]) {
    const table = await activityTable(0, readText);
    assert.equal(table.length, 24);
    assert.equal(table[8], 2);
    assert.equal(table[11], 1);
    assert.equal(table[9], 0);
  }
});
