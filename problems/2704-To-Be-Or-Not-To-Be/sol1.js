// ==========================================================
// 2704. To Be Or Not To Be
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 49 ms (Beats 40%)
// Memory     : 56 MB (Beats 20%)
// Link       : https://leetcode.com/problems/to-be-or-not-to-be/
// ==========================================================

/**
 * @param {string} val
 * @return {Object}
 */
var expect = function(val) {
    function toBe(toBeVal){
        if(val === toBeVal){
         return true;
        } 
        else{
            throw new Error("Not Equal");
        }

    }
    function notToBe(notToBeVal){
        if(val !== notToBeVal){
            return true;
        }
        else{
            throw new Error("Equal")
        }
    }
    return{
        toBe: toBe,
        notToBe: notToBe
    }
};

/**
 * expect(5).toBe(5); // true
 * expect(5).notToBe(5); // throws "Equal"
 */