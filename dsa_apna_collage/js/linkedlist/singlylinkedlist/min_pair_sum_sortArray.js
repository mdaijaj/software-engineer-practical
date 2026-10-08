var minimumPairRemoval = function(nums) {
    let operations = 0;

    while (true) {
        // 1. Check if array is already sorted
        let sorted = true;

        for (let i = 0; i < nums.length - 1; i++) {
            if (nums[i] > nums[i + 1]) {
                sorted = false;
                break;
            }
        }

        if (sorted) {
            return operations;
        }

        // 2. Find adjacent pair with minimum sum
        let minSum = Infinity;
        let index = 0;

        for (let i = 0; i < nums.length - 1; i++) {
            let sum = nums[i] + nums[i + 1];

            if (sum < minSum) {
                minSum = sum;
                index = i;
            }
        }

        // 3. Merge the pair
        nums.splice(index, 2, minSum);

        // 4. Count operation
        operations++;
    }
};
let arr=[5,2,3,1]
console.log(minimumPairRemoval(arr))


// Algorithm
// Initialize operations = 0.
// Check if the array is non-decreasing.
// If sorted → return operations.
// Find the adjacent pair with the smallest sum.
// Merge the pair:
// a[i] + a[i+1]
// Replace both elements with their sum.
// Increment operations.
// Go back to step 2.
// When the array becomes sorted, return operations.