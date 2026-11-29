/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
var longestSubarray = function(nums, limit) {
    let maxCount=0;
    for (let i=0; i<nums.length; i++){
        let minVal= nums[i]
        let maxVal= nums[i]

        for(let j=i; j<nums.length; j++){
            minVal= Math.min(minVal, nums[j])
            maxVal= Math.max(maxVal, nums[j])

            let difference = Math.abs(maxVal - minVal);
            if(difference <= limit){
                maxCount= Math.max(maxCount, j-i+1)
            }else{
                break;
            }
        }
    }
    return maxCount;
};

// let arr = [8, 2, 4, 7];

// algo;- o(n^2) time complexity and o(1) space complexity
// 1st loop find min & max value.
// 2end loop find min and max value.
// find difference and if difference is less than limit then find maxCount else break the loop and return maxCount.



/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
var longestSubarray = function(nums, limit) {
    let maxCount=0;
    let left=0;
    let maxDeque=[];
    let minDeque=[];

    for (let right=0; right<nums.length; right++){

        // Maintain maximum element
        while(maxDeque.length && nums[maxDeque[maxDeque.length-1]] < nums[right]){   // if current element is greater than last element in deque then pop last element from deque
            maxDeque.pop();
        }
        maxDeque.push(right)

        // maintain minimum element
        while(minDeque.length && nums[minDeque[minDeque.length-1]] > nums[right]){ // if current element is less than last element in deque then pop last element from deque
            minDeque.pop();
        }
        minDeque.push(right)

        // Shrink window
        while(nums[maxDeque[0]] - nums[minDeque[0]] > limit){   // if difference is greater than limit then shrink window
            if(maxDeque[0] === left){
                maxDeque.shift();
            }
            if(minDeque[0] === left){
                minDeque.shift();
            }
            left++
        }
        maxCount= Math.max(maxCount, right - left + 1)
    }
    return maxCount;
};

let arr = [8, 2, 4, 7];


// algo;- o(n) time complexity and o(n) space complexity
// in loop manintain maximum and minimum element in deque.
// shrink window if difference is greater than limit and return maxCount.


