#include <iostream>
using namespace std;



int linearSearch(int arr[], int size, int target){
    for (int i=0; i<size; i++){
        if(arr[i]==target){
            return arr[i];
        }
    }
    return -1;
}


int main(){
    int nums[] = {2,6,4,3,8,9};
    int target=9;
    int size=6;
    cout<<"the output is " << linearSearch(nums, size, target) <<endl;
}
