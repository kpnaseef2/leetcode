/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */

var threeSumClosest = function(nums, target) {

    // Step 1: Sort the array
    nums.sort((a, b) => a - b);

    // Step 2: Initialize closest sum
    let closest = nums[0] + nums[1] + nums[2];

    // Step 3: Loop through the array
    for (let i = 0; i < nums.length - 2; i++) {

        // Step 4: Initialize two pointers
        let left = i + 1;
        let right = nums.length - 1;

        // Step 5: Find the sum
        while (left < right) {

            let sum = nums[i] + nums[left] + nums[right];

            // Step 6: Check if sum is closer to target
            if (Math.abs(sum - target) < Math.abs(closest - target)) {
                closest = sum;
            }

            // Step 7: Exact match
            if (sum === target) {
                return sum;
            }

            // Step 8: Move pointers
            if (sum < target) {
                left++;
            } else {
                right--;
            }
        }
    }

    return closest;
};
