/**
 * @param {number[]} nums
 * @return {boolean}
 */
var predictTheWinner = function(nums) {

    function solve(left, right) {
        if (left === right) return nums[left];

        let pickLeft = nums[left] - solve(left + 1, right);
        let pickRight = nums[right] - solve(left, right - 1);

        return Math.max(pickLeft, pickRight);
    }

    return solve(0, nums.length - 1) >= 0;
};
console.log(predictTheWinner([1,2]));
// leecode: 486
