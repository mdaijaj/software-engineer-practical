
function getAllCombination(arr, i, combin, ans, target){
    let n= arr.length;

    if(target===0){
        ans.push([...combin])
        return;
    }
    
    if(i==n || target<0){
        return;
    }

    combin.push(arr[i])
    getAllCombination(arr, i, combin, ans, target- arr[i])  //sigle include

    combin.pop();  //backtrack

    getAllCombination(arr, i+1, combin, ans, target)  //exclude
}

var combinationSum = function(arr, target) {
    let ans=[]
    let combin=[];
    getAllCombination(arr, 0, combin, ans, target)
    return ans;
};

let candidates = [2,3,6,7], target = 7
console.log(combinationSum(candidates, target))