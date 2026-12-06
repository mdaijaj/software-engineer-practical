/**
 * @param {number[]} nums
 * @return {number}
 */
var findMin = function(nums) {
  let start=0;
  let end=nums.length-1;
  while(start<end){
    let mid= Math.floor(start + (end-start)/2); 
    if(nums[mid] > nums[end]){ // right side is sorted
        start=mid+1;
    }else{
        end=mid;
    }
  }
  return nums[start]
};

findMin([3,4,5,1,2]) // Output: 1

//logic: if mid is greater than end, then the minimum element is in the right side of mid, so we move start to mid+1.
// Otherwise, the minimum element is in the left side of mid, so we move end to mid. 
// We continue this process until start and end converge to the minimum element.
