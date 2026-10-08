
/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var countPairs = function(arr, target) {
  arr.sort((a,b)=>a-b); //if array is sorted no need else sort it first
  console.log(arr);
  let start = 0;
  let end = arr.length - 1;
    let count=0;
  while (start < end) {
    if (arr[start] + arr[end] < target) {
      console.log("aijajkhan", start, end);
        count+=(end-start)
        start++
    } else {
      end--;
    }
  }
  return count;
};
let nums = [-6,2,5,-2,-7,-1,3], target = -2
countPairs(nums, target);