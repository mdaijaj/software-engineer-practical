class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int m=matrix.size(), n=matrix[0].size();
        int row=0, cols=n-1;
        while(cols>=0 && row<m){
            if(target==matrix[row][cols]){
                return true;
            }
            else if(target < matrix[row][cols]){
                cols-=1;
            }else{
                row+=1;
            }
        }
        return false;
    }
};

// leetcode: 240
// matrix = [[1,4,7,11,15],[2,5,8,12,19],[3,6,9,16,22],[10,13,14,17,24],[18,21,23,26,30]], target = 5
// Output: true