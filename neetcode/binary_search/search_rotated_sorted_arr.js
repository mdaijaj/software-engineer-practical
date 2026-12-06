class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let start=0;
        let end= nums.length-1;

        while(start<=end){
            let mid=Math.floor(start+(end-start)/2);
            if(nums[mid] === target){
                return mid;
            }

            // check which side is sorted
            if(nums[start] <= nums[mid]){       // left side is sorted
                if(nums[start] <= target && target <= nums[mid]){
                    end=mid-1; // target is in left side
                }else{
                    start=mid+1;  // target is in right side
                }
            }
            
            // check which side is sorted
            else{
                if(nums[mid] <= target && target <= nums[end]){  // right side is sorted
                    start=mid+1; // target is in right side
                }else{
                    end=mid-1; // target is in left side
                }
            }
        }
        return -1;  // target not found
    }
}

// Example usage:
const solution = new Solution();
const nums = [4,5,6,7,0,1,2];   
const target = 0;
const result = solution.search(nums, target);
console.log(result); // Output: 4
