class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let n= matrix[0].length; 
        let m= matrix.length;
        let startRow=0;
        let endRow=m-1

        while(startRow <= endRow){
            let midRow= Math.floor(startRow + (endRow-startRow)/2);
            if(target >= matrix[midRow][0] && target <= matrix[midRow][n-1]){  // target is in this row
                return this.searchInRow(matrix, target, midRow)
            }
            else if(target > matrix[midRow][n-1]){  // target is in next row
                startRow=midRow+1
            }else{
                endRow= midRow-1;  // target is in previous row
            }
        }
        return false;
    }

    searchInRow(matrix, target, row){
        let start=0;
        let end = matrix[0].length - 1;

        while(start<=end){
            let mid= Math.floor(start+(end-start)/2);  
            if(matrix[row][mid]==target){  
                return true;
            }
            else if(target > matrix[row][mid]){  //
                start=mid+1
            }else{
                end=mid-1;
            }
        }
        return false;
    }
}

//input
let matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]];
let target = 3;
let solution = new Solution();
console.log(solution.searchMatrix(matrix, target)); // Output: true

// logic
// 1. Use binary search to find the row that may contain the target.
// 2. Once the row is found, perform binary search within that row to find the target.


