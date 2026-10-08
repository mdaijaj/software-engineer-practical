/**
 * @param {number[]} arr
 * @return {number[][]}
 */
var subsetsWithDup = function(arr) {
    let allSubsets=[];
    arr.sort((a, b) => a - b);
    function backtrack(ans, i, allSubsets){
        if (i === arr.length) {  //baseline
            allSubsets.push([...ans])
            return;
        }

        // Include
        ans.push(arr[i]);
        backtrack(ans, i + 1, allSubsets);

        // Exclude
        ans.pop();  
        let idx=i+1;
        while(idx<arr.length && arr[idx]==arr[idx-1]){   //remove duplicate 
            idx++
        }

        backtrack(ans, idx, allSubsets);   //backtracking
    };
    backtrack([], 0, allSubsets);
    return allSubsets;
};

console.log(subsetsWithDup([1,2,2]))