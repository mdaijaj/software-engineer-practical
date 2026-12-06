class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        if(nums.length==0) return 0;

        nums.sort((a,b)=>a-b);
        let arr=[...new Set(nums)]
        let count=0;
        let maxCount=0;
        
        for (let i=1; i<arr.length; i++){
            if(arr[i] == arr[i-1]+1){
                count++
            }else{
                count=1;
            }
            maxCount= Math.max(count, maxCount)
        }
        return maxCount
    }
}

//output:
// Input: nums = [100,4,200,1,3,2]
// Output: 4
// logic: sort the number and store in array 
// then count and maxCount find maxCount and return it.