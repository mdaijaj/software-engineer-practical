// Input: nums = [4,3,2,3,5,2,1], k = 4
// Output: true
// Explanation: It is possible to divide it into 4 subsets (5), (1, 4), (2,3), (2,3) with equal sums.

var canPartitionKSubsets = function(nums, k) {
    let total= nums.reduce((curr, acc)=> curr+acc, 0);
    let target= total/k
    let sum=0;
    console.log(target)

    if(total % k != 0){
        return false;
    }
    let buckets = new Array(k).fill(0);

    function backtrack(index){
        if(index==nums.length){
            return true;
        }
        let num = nums[index];
        for(let i=0; i<k; i++){
            if(buckets[i] + num <= target){
                buckets[i]+= num;
                if (backtrack(index + 1)) {
                    return true;
                }
                buckets[i] -= num;
            }
            if (buckets[i] === 0) {
                break;
            }
        }
        return false;
    }
    return backtrack(0);
};

let nums = [1,2,3,4], k = 3
console.log(canPartitionKSubsets(nums, k))