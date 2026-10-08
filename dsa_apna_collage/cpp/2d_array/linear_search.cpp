#include <iostream>
#include <utility>
using namespace std;

pair<int, int> linearSearch(int matrix[][3], int rows, int cols, int key) {
    for (int i = 0; i < rows; i++) {
        for (int j = 0; j < cols; j++) {
            if (matrix[i][j] == key) {
                return {i, j};
            }
        }
    }
    return {-1, -1}; // not found
}

int main() {
    int matrix[3][3] = {
        {1, 2, 3},
        {4, 5, 6},
        {7, 8, 9}
    };

    pair<int, int> result = linearSearch(matrix, 3, 3, 7);    //pair index will be in pair

    if (result.first != -1) {
        cout << "Found at row = " << result.first
             << ", col = " << result.second << endl;
    } else {
        cout << "Not Found" << endl;
    }

    return 0;
}