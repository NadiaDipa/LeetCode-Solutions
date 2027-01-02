<div align="center">

# 2634. Filter Elements from Array

![Difficulty](https://img.shields.io/badge/DIFFICULTY-Easy-00b8a3?style=for-the-badge&labelColor=1a1a2e)  ![Language](https://img.shields.io/badge/LANGUAGE-JavaScript-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Solutions](https://img.shields.io/badge/SOLUTIONS-1-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Date](https://img.shields.io/badge/DATE-2027--01--02-605d5d?style=for-the-badge&labelColor=1a1a2e)

[![View on LeetCode](https://img.shields.io/badge/View%20on-LeetCode-ffa116?style=flat-square&logo=leetcode&logoColor=ffa116)](https://leetcode.com/problems/filter-elements-from-array/)

</div>

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="panel-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="panel-light.svg">
  <img alt="Topics: None — best runtime 57 ms (Beats 8%), best memory 61.7 MB (Beats 6%)" src="panel-dark.svg">
</picture>

</div>

> **New personal best** — Runtime improved on this submission.

### HOW IT WENT

| | |
|:--|:--|
| **Attempts** | first try |
| **Time to solve** | under a minute |
| **Verdicts** | ✅ Accepted |

---

### NOTES

_No notes yet._

---

### SOLUTIONS (1)

| # | File | Language | Date |
|:-:|------|:--------:|:----:|
| 1 | [sol1.js](./sol1.js) | `JavaScript` | 2027-01-02 ← **latest** |

---

### PROBLEM DESCRIPTION

Given an integer array `arr` and a filtering function `fn`, return a filtered array `filteredArr`.

The `fn` function takes one or two arguments:

	- `arr[i]` - number from the `arr`

	- `i` - index of `arr[i]`

`filteredArr` should only contain the elements from the `arr` for which the expression `fn(arr[i], i)` evaluates to a **truthy** value. A **truthy** value is a value where `Boolean(value)` returns `true`.

Please solve it without the built-in `Array.filter` method.

 

**Example 1:**

```

**Input:** arr = [0,10,20,30], fn = function greaterThan10(n) { return n > 10; }
**Output:** [20,30]
**Explanation:**
const newArray = filter(arr, fn); // [20, 30]
The function filters out values that are not greater than 10
```

**Example 2:**

```

**Input:** arr = [1,2,3], fn = function firstIndex(n, i) { return i === 0; }
**Output:** [1]
**Explanation:**
fn can also accept the index of each element
In this case, the function removes elements not at index 0

```

**Example 3:**

```

**Input:** arr = [-2,-1,0,1,2], fn = function plusOne(n) { return n + 1 }
**Output:** [-2,0,1,2]
**Explanation:**
Falsey values such as 0 should be filtered out

```

 

**Constraints:**

	- `0 <= arr.length <= 1000`

	- `-10^9 <= arr[i] <= 10^9`

---

<div align="center">

<sub>Auto-synced by <strong>LeetSync</strong> · Built by <a href="https://deveshsamant.in/">Devesh Samant</a></sub>

</div>
