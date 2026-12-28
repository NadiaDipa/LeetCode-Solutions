// ==========================================================
// 2635. Apply Transform Over Each Element in Array
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 54 ms (Beats 18%)
// Memory     : 56.1 MB (Beats 42%)
// Link       : https://leetcode.com/problems/apply-transform-over-each-element-in-array/
// ==========================================================

/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function(arr, fn) {
    let returnedArr = [];

    for(let i = 0; i < arr.length; i++){
        returnedArr.push(fn(arr[i], i))
    }
    return returnedArr;

};