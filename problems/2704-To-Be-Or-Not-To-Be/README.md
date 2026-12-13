<div align="center">

# 2704. To Be Or Not To Be

![Difficulty](https://img.shields.io/badge/DIFFICULTY-Easy-00b8a3?style=for-the-badge&labelColor=1a1a2e)  ![Language](https://img.shields.io/badge/LANGUAGE-JavaScript-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Solutions](https://img.shields.io/badge/SOLUTIONS-1-6c5ce7?style=for-the-badge&labelColor=1a1a2e)  ![Date](https://img.shields.io/badge/DATE-2026--12--13-605d5d?style=for-the-badge&labelColor=1a1a2e)

[![View on LeetCode](https://img.shields.io/badge/View%20on-LeetCode-ffa116?style=flat-square&logo=leetcode&logoColor=ffa116)](https://leetcode.com/problems/to-be-or-not-to-be/)

</div>

---

<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="panel-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="panel-light.svg">
  <img alt="Topics: None — best runtime 49 ms (Beats 40%), best memory 56 MB (Beats 20%)" src="panel-dark.svg">
</picture>

</div>

> **New personal best** — Runtime improved on this submission.

### HOW IT WENT

| | |
|:--|:--|
| **Attempts** | first try |
| **Time to solve** | 1 h 8 min |
| **Verdicts** | ✅ Accepted |

---

### NOTES

_No notes yet._

---

### SOLUTIONS (1)

| # | File | Language | Date |
|:-:|------|:--------:|:----:|
| 1 | [sol1.js](./sol1.js) | `JavaScript` | 2026-12-13 ← **latest** |

---

### PROBLEM DESCRIPTION

Write a function `expect` that helps developers test their code. It should take in any value `val` and return an object with the following two functions.

	- `toBe(val)` accepts another value and returns `true` if the two values `===` each other. If they are not equal, it should throw an error `"Not Equal"`.

	- `notToBe(val)` accepts another value and returns `true` if the two values `!==` each other. If they are equal, it should throw an error `"Equal"`.

 

**Example 1:**

```

**Input:** func = () => expect(5).toBe(5)
**Output:** {"value": true}
**Explanation:** 5 === 5 so this expression returns true.

```

**Example 2:**

```

**Input:** func = () => expect(5).toBe(null)
**Output:** {"error": "Not Equal"}
**Explanation:** 5 !== null so this expression throw the error "Not Equal".

```

**Example 3:**

```

**Input:** func = () => expect(5).notToBe(null)
**Output:** {"value": true}
**Explanation:** 5 !== null so this expression returns true.

```

---

<div align="center">

<sub>Auto-synced by <strong>LeetSync</strong> · Built by <a href="https://deveshsamant.in/">Devesh Samant</a></sub>

</div>
