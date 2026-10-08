/**
 * @param {number} n
 * @return {string[][]}
 */

function nQueens(boards, row, ans, n) {
    if (row === n) {
        ans.push(boards.map(r => r.join("")));
        return;
    }

    for (let j = 0; j < n; j++) {
        if (isSafe(boards, row, j, n)) {
            boards[row][j] = "Q";
            nQueens(boards, row + 1, ans, n);
            boards[row][j] = ".";
        }
    }
}

function isSafe(boards, row, col, n) {

    // Vertical
    for (let i = 0; i < row; i++) {
        if (boards[i][col] === "Q") return false;
    }

    // Upper-left diagonal
    for (let i = row, j = col; i >= 0 && j >= 0; i--, j--) {
        if (boards[i][j] === "Q") return false;
    }

    // Upper-right diagonal
    for (let i = row, j = col; i >= 0 && j < n; i--, j++) {
        if (boards[i][j] === "Q") return false;
    }

    return true;
}

var solveNQueens = function(n) {
    let boards = Array.from({ length: n }, () => Array(n).fill("."));
    let ans = [];

    nQueens(boards, 0, ans, n);

    return ans;
};