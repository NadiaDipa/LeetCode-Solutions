// ==========================================================
// 2620. Counter
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 49 ms (Beats 32%)
// Memory     : 56.1 MB (Beats 17%)
// Link       : https://leetcode.com/problems/counter/
// ==========================================================

/**
 * @param {number} n
 * @return {Function} counter
 */
let createCounter = function(n) {
    let count = n;
    return function() {
        return count++;
    };
    
};
const counter = createCounter(10);
counter();

/** 
 * const counter = createCounter(10)
 * counter() // 10
 * counter() // 11
 * counter() // 12
 */