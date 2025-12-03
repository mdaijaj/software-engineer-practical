#include <iostream>
using namespace std;

//normal method print all sub array
// int main(){
//     int arr[]={1,2,3,4,5};
//     int n=5;
//     for (int st=0; st<n; st++){
//         for (int end=st; end<n; end++){
//             for (int i=st; i<end; i++){
//                 cout<<arr[i];
//             }
//             cout<< " ";
//         }
//         cout<< endl;
//     }
// }


// //brute force algo: max sub array
// int main(){
//     int arr[]={3,-4, 5, 4, -1, 7, -8};
//     int n=7;
//     int maxSum=0;
//     for (int st=0; st<n; st++){
//         int currentSum=0;         //not again sum from starting only add remaing value. 
//         for (int end=st; end<n; end++){
//             currentSum+=arr[end];
//             maxSum= max(currentSum, maxSum);
//         }
//     }
//     cout<<maxSum <<endl;
// }



//kadane's algo: max sub array  (most optimation aprroach)
int main(){
    int arr[]={3,-4, 5, 4, -1, 7, -8};
    int n=7;
    int maxSum=0;
    int currentSum=0;
    for (int st=0; st<n; st++){
        currentSum+=arr[st];
        maxSum=max(currentSum, maxSum);
        if(currentSum<0){
            currentSum=0; //reset value if less then 0 then sum value should be 0;
        }
    }
    cout<<maxSum <<endl;
}