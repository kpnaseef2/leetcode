/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let digits = [];

    for (let char of s) {
        if (!isNaN(Number(char)) && char !== " ") {
            digits.push(Number(char));
        }
    }

    let unique = [...new Set(digits)];

    unique.sort((a, b) => b - a);

    return unique.length >= 2 ? unique[1] : -1;
};