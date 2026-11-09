var nextGreaterElements = function(nums) {
    let ans=[];
    let stack=[];
    let n= nums.length;

    // copy of array to handle circular array
    for(let i= 2 * n-1; i >= 0; i--){
        while(stack.length>0 && nums[stack[stack.length-1]] <= nums[i%n]){
            stack.pop();
        }
        ans[i%n]=stack.length === 0 ? -1 : nums[stack[stack.length-1]];
        stack.push(i%n)
    }
    return ans;
};


Input: nums = [1,2,1]
Output: [2,-1,2]