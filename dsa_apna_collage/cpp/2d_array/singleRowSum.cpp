#include <iostream>
using namespace std;

int linearSearch(int matrix[][3], int rows, int cols) {
    int maxRowSum=0;
    for (int i = 0; i < rows; i++) {
        int singleRowSum=0;
        for (int j = 0; j < cols; j++) {
           singleRowSum+=matrix[i][j];
        }
        maxRowSum= max(maxRowSum, singleRowSum);
    }
    
    return maxRowSum;
}

int main() {
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 50, 6},
        {7, 8, 9}
    };

  cout<< linearSearch(matrix, 3, 3), cout<<endl;
    return 0;
}