// ==========================================================
// 2667. Create Hello World Function
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 53 ms (Beats 7%)
// Memory     : 56 MB (Beats 8%)
// Link       : https://leetcode.com/problems/create-hello-world-function/
// ==========================================================

/**
 * @return {Function}
 */
var createHelloWorld = function() {
    
    return function(...args) {
        return "Hello World"
    }
};

/**
 * const f = createHelloWorld();
 * f(); // "Hello World"
 */