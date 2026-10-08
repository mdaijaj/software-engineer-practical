function isValid(grid, row, col, n, expValue){
    if(row<0 || col<0 || row>=n|| col>=n || grid[row][col]!=expValue){
        return false;
    }
    if(expValue==n*n-1){
        return true;
    }
    
    let ans1=isValid(grid, row-2, col+1, n, expValue+1);
    let ans2=isValid(grid, row-1, col+2, n, expValue+1);
    let ans3=isValid(grid, row+1, col+2, n, expValue+1);
    let ans4=isValid(grid, row+2, col+1, n, expValue+1);
    let ans5=isValid(grid, row+2, col-1, n, expValue+1);
    let ans6=isValid(grid, row+1, col-2, n, expValue+1);
    let ans7=isValid(grid, row-1, col-2, n, expValue+1);
    let ans8=isValid(grid, row-2, col-1, n, expValue+1);
    
    return ans1 || ans2 || ans3 || ans4 || ans5 || ans6 || ans7 || ans8;
}

var checkValidGrid = function(grid) {
    let row=0;
    let col=0;
    let n=grid.length;
    let expValue=0;
    return isValid(grid, row, col, n, expValue);
};

let grid = [[0,11,16,5,20],[17,4,19,10,15],[12,1,8,21,6],[3,18,23,14,9],[24,13,2,7,22]]
console.log(checkValidGrid(grid))
