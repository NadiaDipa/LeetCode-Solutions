// ==========================================================
// 2665. Counter II
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 52 ms (Beats 67%)
// Memory     : 61.5 MB (Beats 35%)
// Link       : https://leetcode.com/problems/counter-ii/
// ==========================================================

/**
 * @param {integer} init
 * @return { increment: Function, decrement: Function, reset: Function }
 */
var createCounter = function(init) {
    let initialValue = init;

    function increment (){
       return ++initialValue;
    }
    function decrement (){
       return --initialValue;
    }
    function reset (){
        initialValue = init;
        return initialValue;
    }
    return {
        increment: increment,
        decrement: decrement,
        reset: reset
    }

};

createCounter();

/**
 * const counter = createCounter(5)
 * counter.increment(); // 6
 * counter.reset(); // 5
 * counter.decrement(); // 4
 */