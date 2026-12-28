<div align="center">

# 2635. Apply Transform Over Each Element in Array

![Difficulty](https://img.shields.io/badge/DIFFICULTY-Easy-00b8a3?style=for-the-badge&labelColor=1a1a2e)  ![Language](https://img.shields.io/badge/LANGUAGE-JavaScript-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Solutions](https://img.shields.io/badge/SOLUTIONS-1-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Date](https://img.shields.io/badge/DATE-2026--12--28-605d5d?style=for-the-badge&labelColor=1a1a2e)

[![View on LeetCode](https://img.shields.io/badge/View%20on-LeetCode-ffa116?style=flat-square&logo=leetcode&logoColor=ffa116)](https://leetcode.com/problems/apply-transform-over-each-element-in-array/)

</div>

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="panel-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="panel-light.svg">
  <img alt="Topics: None — best runtime 54 ms (Beats 18%), best memory 56.1 MB (Beats 42%)" src="panel-dark.svg">
</picture>

</div>

> **New personal best** — Runtime improved on this submission.

### HOW IT WENT

| | |
|:--|:--|
| **Attempts** | first try |
| **Time to solve** | 288 h 50 min |
| **Verdicts** | ✅ Accepted |

---

### NOTES

_No notes yet._

---

### SOLUTIONS (1)

| # | File | Language | Date |
|:-:|------|:--------:|:----:|
| 1 | [sol1.js](./sol1.js) | `JavaScript` | 2026-12-28 ← **latest** |

---

### PROBLEM DESCRIPTION

Given an integer array `arr` and a mapping function `fn`, return a new array with a transformation applied to each element.

The returned array should be created such that `returnedArray[i] = fn(arr[i], i)`.

Please solve it without the built-in `Array.map` method.

 

**Example 1:**

```

**Input:** arr = [1,2,3], fn = function plusone(n) { return n + 1; }
**Output:** [2,3,4]
**Explanation:**
const newArray = map(arr, plusone); // [2,3,4]
The function increases each value in the array by one. 

```

**Example 2:**

```

**Input:** arr = [1,2,3], fn = function plusI(n, i) { return n + i; }
**Output:** [1,3,5]
**Explanation:** The function increases each value by the index it resides in.

```

**Example 3:**

```

**Input:** arr = [10,20,30], fn = function constant() { return 42; }
**Output:** [42,42,42]
**Explanation:** The function always returns 42.

```

 

**Constraints:**

	- `0 <= arr.length <= 1000`

	- `-10^9 <= arr[i] <= 10^9`

	- `fn` returns an integer.

---

<div align="center">

<sub>Auto-synced by <strong>LeetSync</strong> · Built by <a href="https://deveshsamant.in/">Devesh Samant</a></sub>

</div>
