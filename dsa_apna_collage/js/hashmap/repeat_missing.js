var findMissingAndRepeatedValues = function(grid) {
    let n=grid.length;
    let map= new Map();
    let a,b; //mising and repeating
    let result=[];
    let expectedSum=0;
    let actualSum=0;
    
    for (let i=0; i<n; i++){
        for (let j=0;j<n; j++){
            let exitsValue=grid[i][j]
            actualSum+=exitsValue;
            if(map.has(exitsValue)){
                a=exitsValue
                result.push(a)
                // break;
            }else{
                map.set(exitsValue, true)
            }
        }
    }
    expectedSum= (n*n) * (n*n+1)/2;
    b= expectedSum + a - actualSum;
    return [a,b]
};

let grid=[[1,3], [2,2]]
console.log(findMissingAndRepeatedValues(grid))