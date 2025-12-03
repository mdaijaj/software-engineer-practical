#include <iostream>
using namespace std;


// int main(){
//     string tempString="";
//     string name="rahul";
//     for (int i=name.size(); i>=0; i--){
//         tempString+=name[i];
//     }
//     cout << "the reverse of string is :" <<tempString <<endl;
//     return 0;
// }


int reverseArr(int arr[], int size){
    int start=0; int end=size-1;

    while(start<end){
        swap(arr[start], arr[end]);
        start++;
        end--;
    };
};


int main(){
    int arr[]={1,2,3,4,5,6};
    int size=6;

    for(int i=0; i<size; i++){
        cout<< arr[i] << endl;
    }
    
    cout <<reverseArr(arr, size) <<endl;
    return 0;
}