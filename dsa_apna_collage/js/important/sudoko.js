/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */

function solve(board, row, col){
    if(row === 9){ 
        return true;
    }

    let nextRow = row;
    let nextCol = col + 1;
    if(nextCol==9){
        nextRow=row+1;
        nextCol=0;
    }

    if(board[row][col] != "."){
        return solve(board, nextRow, nextCol);
    }
    
    for(let dig=1; dig<=9; dig++){
        if (isSafe(board, row, col, dig)){
            board[row][col]=dig.toString();
            
            if(solve(board, nextRow, nextCol)){
                return true;
            }
            board[row][col]="."
        }
    }
    return false;
}

function isSafe(board, row,col, dig){
    dig = dig.toString();

    //row 
    for(let j=0; j<9;j++){
        if(board[row][j] == dig){
            return false;
        }
    }

    //cols 
    for(let i=0; i<9;i++){
        if(board[i][col] == dig){
            return false;
        }
    }

    // 3x3 Box
    let sr=Math.floor(row/3) * 3;
    let sc=Math.floor(col/3) * 3;

    for(let i=sr; i <= sr+2; i++){
        for (let j=sc; j <= sc+2; j++){
            if(board[i][j]==dig){
                return false;
            }
        }
    }
    return true;
}

var solveSudoku = function(board) {
    solve(board, 0, 0);
};