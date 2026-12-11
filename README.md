# Amer Karim - Sets and Counting

The sets chapter as a working page: union, intersection, difference and complement from the elements you
type, the four regions of a two-set Venn diagram from the sizes a question gives, and the counting rules for
the number of subsets.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The set operations** on real elements, with duplicates removed and the order not mattering, plus the
  subset and disjoint checks.
- **The complement** against a universal set, refusing an element that is not in the universal set rather
  than quietly ignoring it.
- **The Venn regions**: how many are in A only, in B only, in both and in neither, refusing sizes that cannot
  be consistent (a union larger than the two sets together, or larger than the universal set).
- **Counting**: the number of subsets `2^n` and the number of subsets of a given size, computed without
  factorials that overflow.
- Refusals: something that is not a list of elements, a negative size, an inconsistent Venn question and a
  count that is not a whole number all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - the set operations, the Venn arithmetic and the counting, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/sets.test.mjs` - the suite.

## License

MIT, Amer Karim.