var numberOfSubarrays = function(nums, k) {
  let count=0;
  let finalCount=0;
  let arr=[];
  for (let i=0; i<nums.length; i++){
    for (let j=i; j<nums.length; j++){
      if(nums[j]%2!=0){
        count+=1
        if(count==k){
          finalCount+=1
          break;
        }
      }
    }
  } 
  return finalCount;
};


let k=3
let arr=[1,1,2,1,1]
console.log(numberOfSubarrays(arr, k))
// Time Complexity: O(n^2)

// optimal solution:-

var numberOfSubarrays = function(nums, k) {

    let count = 0;
    let answer = 0;

    let freq = new Map();

    // Prefix sum 0 exists once initially
    freq.set(0, 1);

    for (let num of nums) {

        // Count odd numbers
        if (num % 2 !== 0) {
            count++;
        }

        // We need an earlier prefix of count - k
        if (freq.has(count - k)) {
            answer += freq.get(count - k);
        }

        // Store current prefix count
        freq.set(count, (freq.get(count) || 0) + 1);
    }

    return answer;
};

let arr = [1,1,2,1,1], k = 3;

numberOfSubarrays(arr, k)

