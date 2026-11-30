function isValidSudoku(board) {

    // row, col, box sets to keep track of seen numbers
  let row= Array.from({length : 9}, ()=> new Set());  // 
  let cols= Array.from({length : 9}, ()=> new Set());
  let box= Array.from({length : 9}, ()=> new Set());

  // iterate through the board
  for(let i=0; i<9; i++){
    
    // iterate through the columns
    for(let j=0; j<9; j++){
      let nums=board[i][j];
      if(nums===".") continue;

      // calculate the index of the 3x3 box
      let boardIdx= Math.floor(i/3) * 3 + Math.floor(j/3); 

      // check if the number has already been seen in the current row, column, or box
      if(row[i].has(nums) || cols[j].has(nums) || box[boardIdx].has(nums)){
        return false;
      }else{
        row[i].add(nums);
        cols[j].add(nums);
        box[boardIdx].add(nums)
      }
    }
  }
  return true;
}
let board =
[["1","2",".",".","3",".",".",".","."],
 ["4",".",".","5",".",".",".",".","."],
 [".","9","8",".",".",".",".",".","3"],
 ["5",".",".",".","6",".",".",".","4"],
 [".",".",".","8",".","3",".",".","5"],
 ["7",".",".",".","2",".",".",".","6"],
 [".",".",".",".",".",".","2",".","."],
 [".",".",".","4","1","9",".",".","8"],
 [".",".",".",".","8",".",".","7","9"]]
console.log(isValidSudoku(board))