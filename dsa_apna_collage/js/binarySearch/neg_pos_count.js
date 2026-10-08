/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumCount = function(nums) {
  let start=0;
  let end= nums.length-1;
  while(start<=end){
    let mid= Math.floor(start + (end - start)/2);
    if(nums[mid]<0){
        start=mid+1
    }else{
        end= mid-1
    }
  }
  let negativeCount=start;

  let left=0;
  let right= nums.length-1;
  while(left<=right){
    let mid= Math.floor(left + (right - left)/2);
    if(nums[mid]<=0){
        left=mid+1
    }else{
        right= mid-1
    }
  }
  let positiveCount=nums.length - left
  return Math.max(positiveCount, negativeCount);

};

let arr=[5,20,66,1314]
maximumCount(arr)