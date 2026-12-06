/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var maxSlidingWindow = function(nums, k) {
    let dq=[];
    let res=[] 

    // 1 analysis 1st wind
    for (let i=0; i<k; i++){
        while(dq.length>0 && nums[dq[dq.length-1]] <= nums[i]){ // Remove smaller elements from the back
            dq.pop()
        }
        dq.push(i) // Add current index to the deque
    }

    // sliding window maimum for other winds
    for(let i=k; i<nums.length; i++){
        res.push(nums[dq[0]])

        // Remove indices outside the window
        while(dq.length>0 && dq[0] <= i-k){
            dq.shift();
        }

        // Remove smaller elements from the back
        while(dq.length>0 && nums[dq[dq.length-1]] <= nums[i]){
            dq.pop();
        }
        dq.push(i)
    }
    
    // Maximum is at the front
    res.push(nums[dq[0]])
    return res;
};