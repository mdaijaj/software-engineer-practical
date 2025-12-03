#include <iostream>
#include <vector>
using namespace std;

// int singleNumber(int nums[], int n) {
//     int result = 0;

//     for (int i = 0; i < n; i++) {
//         result ^= nums[i];
//     }
//     return result;
// }

// int main() {
//     int arr[] = {4, 1, 2, 1, 2};
//     int n = sizeof(arr) / sizeof(arr[0]);

//     cout << singleNumber(arr, n);
// }


int main(){
    vector<int> nums = {4, 1, 2, 1, 2};
    int result=0;
    for (int i: nums){
        result ^= i;
    }

    cout << "Single number = " << result << endl;
    return 0;
}



