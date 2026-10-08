function sumRow(matrix,rows, cols){
    let maxSum=0;
    for (let i=0; i<rows; i++){
        let rowSumI=0;
        for (let j=0; j<cols; j++){
            rowSumI+=matrix[i][j]
        }
        if(maxSum<rowSumI){
            maxSum=rowSumI
        }
    }
    return maxSum;
}

let matrix=[[1,2,3], [4,5,6], [7,8,9]]
let rows=3;
let cols=3;

console.log(sumRow(matrix, rows, cols))