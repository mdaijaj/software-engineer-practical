/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function(nums, k) {
    let sum=0;
    let count=0;
    let map= new Map();
    map.set(0,1);

    for(let i=0; i<nums.length; i++){
        sum+=nums[i];
        let reminder = ((sum % k) + k) % k;

        if(map.has(reminder)){
            count+=map.get(reminder);
            map.set(reminder, map.get(reminder)+1)
        }else{
            map.set(reminder, 1)
        }
    }
    return count;
};

/**
 algo:-
    1. map initially contains 0 as key and 1 as value
    2. loop in nums and sum the elements.
    3. reminder = ((sum % k) + k) % k;
    4. map has reminder exits else set reminder as key and 1 as value.
    5. if map has reminder then count+=map.get(reminder and map.set(reminder, map.get(reminder)+1).
    
 */