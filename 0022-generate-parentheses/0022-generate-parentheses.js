/**
 * @param {number} n
 * @return {string[]}
 */
var generateParenthesis = function(n) {
    let result = [];

    function solve(open, close, str) {

        if (open === n && close === n) {
            result.push(str);
            return;
        }

        if (open < n) {
            solve(open + 1, close, str + "(");
        }

        if (close < open) {
            solve(open, close + 1, str + ")");
        }
    }

    solve(0, 0, "");

    return result;
};