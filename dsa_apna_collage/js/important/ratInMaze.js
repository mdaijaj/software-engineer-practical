    
    function helper(mat, row, col, ans, path){
        let n=mat.length;
        
        // edge case
       if (row < 0 || col < 0 || row >= n || col >= n || mat[row][col] === 0 || mat[row][col] === -1) {
            return;
        }
        
        if(row==n-1 && col==n-1){
            ans.push(path)
            return 
        }
        mat[row][col]=-1; //visited
         
        helper(mat, row+1, col, ans, path+"D")  //down
        helper(mat, row-1, col, ans, path+"U")  //up
        helper(mat, row, col-1, ans, path+"L")  //left
        helper(mat, row, col+1, ans, path+"R")  //right
        
        mat[row][col]=1; //unvisited
    }
    
    function findPath(mat){
        let ans=[];
        helper(mat, 0, 0, ans, "")
        return ans;
    }
    
    let mat = [
        [1,0,0,0],
        [1,0,0,1],
        [1,1,0,0],
        [0,1,1,1]
    ];
    console.log(findPath(mat))