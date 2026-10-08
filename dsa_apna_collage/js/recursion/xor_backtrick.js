/**
 * @param {number[]} nums
 * @return {number}
 */
function subsets(arr) {
    let ans = [];

    function backtrack(path, i) {
        if (i === arr.length) {
            ans.push([...path]);
            return;
        }

        // include
        path.push(arr[i]);
        backtrack(path, i + 1);

        // exclude
        path.pop();
        backtrack(path, i + 1);
    }

    backtrack([], 0);
    return ans;
}


var subsetXORSum = function(nums) {
let result = subsets(nums);
let sum=0;
for (let i=0; i<result.length; i++){
    if(result[i].length==0){
      continue;
    }
    else if(result[i].length==1){
        sum+=result[i][0]
    }else{
        let final=0;
        for (let x of result[i]) {
            final ^= x;
        }
        sum += final;
    }
}
return sum;
};
let nums=[5,1,6]
subsetXORSum(nums)

18002673456  