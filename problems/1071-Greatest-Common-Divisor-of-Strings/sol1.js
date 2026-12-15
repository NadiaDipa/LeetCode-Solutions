// ==========================================================
// 1071. Greatest Common Divisor of Strings
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 0 ms (Beats 100%)
// Memory     : 57.1 MB (Beats 12%)
// Link       : https://leetcode.com/problems/greatest-common-divisor-of-strings/
// ==========================================================

/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function (str1, str2) {
    let smaller = str1.length < str2.length ? str1 : str2;

    for (let i = smaller.length; i >= 1; i--) {
        let value = smaller.slice(0, i);

        let result1 = value.repeat(str1.length / value.length);
        let result2 = value.repeat(str2.length / value.length);

        if (result1 === str1 && result2 === str2) {
            return value;
        }
    }
    return "";



};