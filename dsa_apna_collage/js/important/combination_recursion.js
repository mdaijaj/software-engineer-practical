// Input: k = 3, n = 7
// Output: [[1,2,4]]
// Explanation:
// 1 + 2 + 4 = 7

 function combination(arr, target, i, k, result){
   
   if(arr.length==k){
       if(target==0){
           result.push([...arr])
       }
       return ;
   }
   
    for (let num=i; num<=9; num++){

        if(num>target){
            break;
        }
        arr.push(num)
        combination(arr,target-num, num+1, k, result)  //n+1 prevents using same number again
        arr.pop();  //backtrick
    }
}

var combinationSum3 = function(k, n) {

    let arr=[];
    let result=[];
    combination(arr,n, 1, k, result)
    return result;
};
