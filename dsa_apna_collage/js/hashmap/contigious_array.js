var findMaxLength = function(nums) {
  let sum=0;
  let maxLength=0;
  let len=0;
  let map=new Map();

      // Important: sum 0 exists before the array starts
  map.set(0, -1)

  for (let i=0; i<nums.length; i++){
    if(nums[i]==0){
      sum -=1
    }else{
      sum +=1
    }

    if(map.has(sum)){
        len = i - map.get(sum)
        maxLength=Math.max(maxLength, len)
    }else{
      map.set(sum, i)
    }
  }
  return maxLength
};

let arr=[0,1,1,1,1,1,0,0,0]
console.log(findMaxLength(arr))


// algo:-
// initial set map 0 -1
// convert to 0 to -1 and sum
// then use map value if exits then find maxlenth else map set sum