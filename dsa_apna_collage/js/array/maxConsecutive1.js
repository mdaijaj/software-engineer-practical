/**
 * @param {number[]} nums
 * @return {number}
 */
let findMaxConsecutiveOnes = function(nums) {
    let maxCount=0, count=0;
    for(let i=0; i<nums.length; i++){
        if(nums[i]==1){
            count+=1
            maxCount=Math.max(maxCount, count)
        }else{
          count=0;
        }
    }
   
    return maxCount;
};
