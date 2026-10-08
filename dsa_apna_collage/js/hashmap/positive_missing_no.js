var firstMissingPositive = function(nums) {

    if (nums.length == 1) {
        if (nums[0] != 1) {
            return 1;
        } else {
            return 2;
        }
    }

    let map = new Map();

    for (let i = 0; i < nums.length; i++) {
        map.set(nums[i], true);
    }

    for (let j = 1; j <= nums.length; j++) {
        if (!map.has(j)) {
            return j;
        }
    }

    // 1 to n are present
    return nums.length + 1;
};