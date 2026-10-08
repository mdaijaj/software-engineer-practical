/**
 * @param {number[]} arr
 */
var subsets = function(arr) {
    let result=[];
    function backtrack(ans, i){
        if (i === arr.length) {  //baseline
            result.push([...ans])
            return;
        }

        // Include
        ans.push(arr[i]);
        backtrack(ans, i + 1);

        // Exclude
        ans.pop();   //backtracking
        backtrack(ans, i + 1);
    };
    backtrack([], 0);
    return result;
}

let arr=[1,2,3]
console.log(subsets(arr))
   