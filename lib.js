// Amer Karim Sets and Counting - union, intersection, complement, Venn regions and the counting rules (no DOM)
(function (root) {
  'use strict';

  function list(v, name) {
    if (!Array.isArray(v)) throw new Error('لازم تدخل ' + (name || 'مجموعة') + ' كقايمة عناصر');
    var out = [], seen = {};
    v.forEach(function (x) {
      var key = String(x);
      if (!seen[key]) { seen[key] = true; out.push(x); }
    });
    return out;
  }
  function has(set, x) { return set.some(function (y) { return String(y) === String(x); }); }

  function union(a, b) { return list(list(a, 'المجموعة الأولى').concat(list(b, 'المجموعة الثانية'))); }
  function intersection(a, b) {
    var x = list(a, 'المجموعة الأولى'), y = list(b, 'المجموعة الثانية');
    return x.filter(function (v) { return has(y, v); });
  }
  function difference(a, b) {
    var x = list(a, 'المجموعة الأولى'), y = list(b, 'المجموعة الثانية');
    return x.filter(function (v) { return !has(y, v); });
  }
  // Everything in the universal set that is not in the set
  function complement(a, universal) {
    var x = list(a), u = list(universal, 'المجموعة الشاملة');
    x.forEach(function (v) {
      if (!has(u, v)) throw new Error('العنصر ' + v + ' مش في المجموعة الشاملة');
    });
    return u.filter(function (v) { return !has(x, v); });
  }

  function isSubset(a, b) {
    var x = list(a), y = list(b);
    return x.every(function (v) { return has(y, v); });
  }
  function isDisjoint(a, b) { return intersection(a, b).length === 0; }
  function isEqual(a, b) {
    var x = list(a), y = list(b);
    return x.length === y.length && isSubset(x, y);
  }

  // |A union B| = |A| + |B| - |A intersect B|
  function unionSize(a, b) {
    var A = list(a), B = list(b);
    return A.length + B.length - intersection(A, B).length;
  }
  // Three sets: the inclusion and exclusion formula
  function unionSize3(a, b, c) {
    var A = list(a), B = list(b), C = list(c);
    return A.length + B.length + C.length
      - intersection(A, B).length - intersection(A, C).length - intersection(B, C).length
      + intersection(intersection(A, B), C).length;
  }

  // The four regions of a two-set Venn diagram, from the sizes the question gives
  function vennTwo(sizeA, sizeB, sizeUnion, sizeUniversal) {
    var a = Number(sizeA), b = Number(sizeB), u = Number(sizeUnion), all = Number(sizeUniversal);
    [a, b, u, all].forEach(function (n, i) {
      if (!isFinite(n) || n < 0) throw new Error('الأحجام لازم تكون أعداد موجبة');
      if (i === 3 && n === 0) throw new Error('حجم المجموعة الشاملة لازم يكون أكبر من صفر');
    });
    if (u > a + b) throw new Error('الاتحاد أكبر من مجموع المجموعتين، راجع الأرقام');
    var both = a + b - u;
    if (both < 0) throw new Error('الأرقام مش متسقة');
    var onlyA = a - both, onlyB = b - both;
    var neither = all - u;
    if (neither < 0) throw new Error('الاتحاد أكبر من المجموعة الشاملة');
    return { onlyA: onlyA, onlyB: onlyB, both: both, neither: neither };
  }

  function powerSetSize(n) {
    var k = Number(n);
    if (!isFinite(k) || k !== Math.round(k) || k < 0) throw new Error('عدد العناصر لازم يكون عدد صحيح من صفر وطالع');
    return Math.pow(2, k);
  }
  // The number of subsets of a given size, which is nCr
  function subsetsOfSize(n, r) {
    var k = Number(n), j = Number(r);
    if (!isFinite(k) || k !== Math.round(k) || k < 0) throw new Error('n لازم يكون عدد صحيح من صفر وطالع');
    if (!isFinite(j) || j !== Math.round(j) || j < 0) throw new Error('r لازم يكون عدد صحيح من صفر وطالع');
    if (j > k) return 0;
    var result = 1;
    for (var i = 1; i <= j; i++) result = result * (k - j + i) / i;
    return Math.round(result);
  }

  var api = {
    union: union,
    intersection: intersection,
    difference: difference,
    complement: complement,
    isSubset: isSubset,
    isDisjoint: isDisjoint,
    isEqual: isEqual,
    unionSize: unionSize,
    unionSize3: unionSize3,
    vennTwo: vennTwo,
    powerSetSize: powerSetSize,
    subsetsOfSize: subsetsOfSize
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sets = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);