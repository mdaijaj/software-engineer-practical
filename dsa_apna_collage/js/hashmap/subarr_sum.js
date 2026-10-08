
// input
let arr=[9,4,20,3,10,5]
// output 33

// 2end brute force aproach
for(let i=0; i<n; i++){
    let sum=0;
    for (let j=i; j<n; j++){
        sum+=arr[j];
        if(sum==k){
            count++;
        }
    }
}

// optimize approach
var subarraySum = function(nums, k) {
    let count = 0;
    let prefixSum = 0;

    let map = new Map();
    map.set(0, 1);

    for (let num of nums) {
        prefixSum += num;

        let needed = prefixSum - k;

        if (map.has(needed)) {
            count += map.get(needed);
        }

        map.set(prefixSum, (map.get(prefixSum) || 0) + 1);
    }

    return count;
};


