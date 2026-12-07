// ==========================================================
// 1768. Merge Strings Alternately
// Difficulty : Easy
// Language   : JavaScript
// Solution   : #1
// Runtime    : 46 ms (Beats 68%)
// Memory     : 56 MB (Beats 27%)
// Link       : https://leetcode.com/problems/merge-strings-alternately/
// ==========================================================

/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
let mergeAlternately = function(word1, word2) {
    let result = "";

    let maxLength = (word1.length > word2.length) ? word1.length : word2.length;

    for (let i=0; i < maxLength; i++){
        if(i<word1.length){
            result += word1[i]
        }
         if(i<word2.length){
            result += word2[i]
        }
    }
    return result;

};