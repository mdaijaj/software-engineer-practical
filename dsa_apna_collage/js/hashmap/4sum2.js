/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @param {number[]} nums4
 * @return {number}
 */
var fourSumCount = function(nums1, nums2, nums3, nums4) {
    let count=0;
    let map= new Map();

    //checked for num1 and num2 sum group
    for (let i=0; i<nums1.length; i++){
        for (let j=0; j<nums2.length; j++){
            let sum=nums1[i]+ nums2[j]

            map.set(sum, (map.get(sum) || 0) +1);
        }
    }

    // check for num3 and num4 sum group
    for (let i=0; i<nums3.length; i++){
        for (let j=0; j<nums4.length; j++){
            let sum=nums3[i]+ nums4[j]

            let required= -sum;
            if(map.has(required)){
                count+=map.get(required)
            }
        }
    }

    return count;
};

let nums1 = [1,2],
nums2 = [-2,-1],
nums3 = [-1,2],
nums4 = [0,2];

fourSumCount(nums1, nums2, nums3, nums4);

// algo
// first divided two group 
// find sum of each group and store in map with count
// then check for second group sum and check if -sum is present in map or not
// if present then count and finally return the count
