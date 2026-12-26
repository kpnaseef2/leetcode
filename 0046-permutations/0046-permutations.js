/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permute = function(nums) {
    let result = [];

    function solve(arr) {
        if (arr.length === nums.length) {
            result.push(arr);
            return;
        }

        for (let num of nums) {
            if (!arr.includes(num)) {
                solve([...arr, num]);
            }
        }
    }

    solve([]);
    return result;
};