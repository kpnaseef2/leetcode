/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var permuteUnique = function(nums) {
    let result = [];

    function backtrack(arr, remaining) {
        if (remaining.length === 0) {
            result.push(arr);
            return;
        }

        for (let i = 0; i < remaining.length; i++) {
            let newArr = [...remaining];
            let num = newArr.splice(i, 1)[0];

            backtrack([...arr, num], newArr);
        }
    }

    backtrack([], nums);

    return [...new Set(result.map(x => x.join(",")))].map(x => x.split(",").map(Number));
};