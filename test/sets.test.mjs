import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const S = require("../lib.js");

test("union and intersection, with duplicates removed", () => {
  assert.deepEqual(S.union([1, 2, 3], [3, 4, 4]), [1, 2, 3, 4]);
  assert.deepEqual(S.intersection([1, 2, 3], [2, 3, 9]), [2, 3]);
  assert.deepEqual(S.intersection([1], [2]), []);
  assert.deepEqual(S.union([], [5]), [5]);
});

test("difference and complement", () => {
  assert.deepEqual(S.difference([1, 2, 3], [2]), [1, 3]);
  assert.deepEqual(S.complement([2, 4], [1, 2, 3, 4, 5]), [1, 3, 5]);
  assert.throws(() => S.complement([9], [1, 2]), /مش في المجموعة الشاملة/);
});

test("subset, disjoint and equality", () => {
  assert.equal(S.isSubset([1, 2], [1, 2, 3]), true);
  assert.equal(S.isSubset([1, 4], [1, 2, 3]), false);
  assert.equal(S.isDisjoint([1, 2], [3, 4]), true);
  assert.equal(S.isDisjoint([1, 2], [2, 4]), false);
  assert.equal(S.isEqual([2, 1], [1, 2]), true, "order does not matter");
  assert.equal(S.isEqual([1], [1, 1]), true, "repeats do not matter");
});

test("counting the union of two and of three sets", () => {
  assert.equal(S.unionSize([1, 2, 3], [3, 4, 5]), 5);
  assert.equal(S.unionSize3([1, 2, 3], [3, 4], [3, 5, 6]), 6);
});

test("the four regions of a two-set Venn diagram", () => {
  const r = S.vennTwo(20, 15, 30, 40);
  assert.deepEqual(r, { onlyA: 15, onlyB: 10, both: 5, neither: 10 }, 'both = 20 + 15 - 30 = 5, so 15 and 10 are the only-one parts');
  assert.throws(() => S.vennTwo(10, 10, 30, 40), /أكبر من مجموع/);
  assert.throws(() => S.vennTwo(10, 10, 20, 10), /أكبر من المجموعة الشاملة/);
  assert.throws(() => S.vennTwo(-1, 10, 5, 20), /أعداد موجبة/);
});

test("the number of subsets and of subsets of a size", () => {
  assert.equal(S.powerSetSize(0), 1, "the empty set has one subset");
  assert.equal(S.powerSetSize(3), 8);
  assert.equal(S.subsetsOfSize(5, 2), 10);
  assert.equal(S.subsetsOfSize(5, 0), 1);
  assert.equal(S.subsetsOfSize(3, 5), 0);
  assert.throws(() => S.powerSetSize(-1), /من صفر وطالع/);
});

test("bad input is refused, not guessed", () => {
  assert.throws(() => S.union('abc', [1]), /قايمة عناصر/);
  assert.throws(() => S.subsetsOfSize(2.5, 1), /عدد صحيح/);
});