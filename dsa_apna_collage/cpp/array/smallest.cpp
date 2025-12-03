#include <iostream>
using namespace std;


int main(){
    int num[]={5,15,22, 1, -15, 24};
    int smallest=INT16_MAX;
    int largest=INT16_MAX;
    int sizeOfArr = sizeof(num) / sizeof(num[0]);

    for( int i=0; i<sizeOfArr; i++){
        // if(smallest > num[i]){
        //     smallest= num[i];
        // }
        smallest= min(num[i], smallest); //using inbuild function
        largest= max(num[i], smallest); //using inbuild function


    }


    cout<<"smallest number is : " << smallest <<endl;
    cout<<"smallest number is : " << largest <<endl;

    return 0;
}
