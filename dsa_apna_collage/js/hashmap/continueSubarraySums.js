/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
var checkSubarraySum = function(nums, k) {
    let sum=0;
    let map= new Map();
    map.set(0, -1)

    for(let i=0; i<nums.length; i++){
        sum+=nums[i];
        reminder= sum % k;
        if(map.has(reminder)){
            // Subarray length must be at least 2
            if(i - map.get(reminder) >=2){
                return true;
            }
        }else{
            map.set(reminder, i)
        }
    }
    return false;
};

/**
 algo:-
    1. map initially contains 0 as key and -1 as value
    2. loop in nums and sum the elements.
    3. reminder= sum % k
    4. map has reminder exits else set reminder as key and index as value.
    5. if map has reminder then Subarray length must be at least 2 then true else continue.
 */