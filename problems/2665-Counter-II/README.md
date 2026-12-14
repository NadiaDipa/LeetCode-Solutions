<div align="center">

# 2665. Counter II

![Difficulty](https://img.shields.io/badge/DIFFICULTY-Easy-00b8a3?style=for-the-badge&labelColor=1a1a2e)  ![Language](https://img.shields.io/badge/LANGUAGE-JavaScript-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Solutions](https://img.shields.io/badge/SOLUTIONS-1-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Date](https://img.shields.io/badge/DATE-2026--12--14-605d5d?style=for-the-badge&labelColor=1a1a2e)

[![View on LeetCode](https://img.shields.io/badge/View%20on-LeetCode-ffa116?style=flat-square&logo=leetcode&logoColor=ffa116)](https://leetcode.com/problems/counter-ii/)

</div>

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="panel-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="panel-light.svg">
  <img alt="Topics: None — best runtime 52 ms (Beats 67%), best memory 61.5 MB (Beats 35%)" src="panel-dark.svg">
</picture>

</div>

> **New personal best** — Runtime improved on this submission.

### HOW IT WENT

| | |
|:--|:--|
| **Attempts** | first try |
| **Time to solve** | 12 min |
| **Verdicts** | ✅ Accepted |

---

### NOTES

_No notes yet._

---

### SOLUTIONS (1)

| # | File | Language | Date |
|:-:|------|:--------:|:----:|
| 1 | [sol1.js](./sol1.js) | `JavaScript` | 2026-12-14 ← **latest** |

---

### PROBLEM DESCRIPTION

Write a function `createCounter`. It should accept an initial integer `init`. It should return an object with three functions.

The three functions are:

	- `increment()` increases the current value by 1 and then returns it.

	- `decrement()` reduces the current value by 1 and then returns it.

	- `reset()` sets the current value to `init` and then returns it.

 

**Example 1:**

```

**Input:** init = 5, calls = ["increment","reset","decrement"]
**Output:** [6,5,4]
**Explanation:**
const counter = createCounter(5);
counter.increment(); // 6
counter.reset(); // 5
counter.decrement(); // 4

```

**Example 2:**

```

**Input:** init = 0, calls = ["increment","increment","decrement","reset","reset"]
**Output:** [1,2,1,0,0]
**Explanation:**
const counter = createCounter(0);
counter.increment(); // 1
counter.increment(); // 2
counter.decrement(); // 1
counter.reset(); // 0
counter.reset(); // 0

```

 

**Constraints:**

	- `-1000 <= init <= 1000`

	- `0 <= calls.length <= 1000`

	- `calls[i]` is one of "increment", "decrement" and "reset"

---

<div align="center">

<sub>Auto-synced by <strong>LeetSync</strong> · Built by <a href="https://deveshsamant.in/">Devesh Samant</a></sub>

</div>
