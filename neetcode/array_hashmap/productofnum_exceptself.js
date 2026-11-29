//brute force solution o(n^2)
// optimized solution o(n) using prefix and suffix array
function productExceptSelf(nums) {
  // prefix;
  let prefix=[];
  let suffix=[];
  let ans=[];
  
    // Initialize prefix
    prefix[0] = 1;
    for (let i=1; i<nums.length; i++){
        prefix[i]= prefix[i-1] * nums[i-1]
    }

    // Initialize suffix
    suffix[nums.length - 1] = 1;
    for(let i=nums.length-2; i>=0; i--){
        suffix[i]= suffix[i+1] * nums[i+1]
    }
  
    //ans product of prefix and suffix
    for (let i=0; i<nums.length; i++){
        ans[i]= prefix[i] * suffix[i];
    }
    return ans;
}
let arr=[1,2,3,4]
console.log(productExceptSelf(arr))