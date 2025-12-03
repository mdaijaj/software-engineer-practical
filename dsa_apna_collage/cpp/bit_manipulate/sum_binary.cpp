// leetcode no. 67
// #include <iostream>
// using namespace std;

// bool isBinary(long long n) {  //validate only binary numbers
//     while (n > 0) {
//         int digit = n % 10;
//         if (digit != 0 && digit != 1)
//             return false;
//         n /= 10;
//     }
//     return true;
// }

int main(){
    long long a, b;
    int sum[20], i = 0, carry = 0;

    cout<<"Enter two binary numbers: ";
    cin>>a>>b;

    if (!isBinary(a) || !isBinary(b)) {  //check if inputs are binary
        cout << "Error: Only binary numbers (0 and 1) are allowed!" << endl;
        return 0;
    }

    while(a!=0 || b!=0){
        sum[i++] = (a%10 + b%10 + carry)%2; //calculate binary sum
        carry = (a%10 + b%10 + carry)/2;    //calculate carry
        a = a/10;  //remove last digit
        b = b/10;  
    }

    if(carry){   
        sum[i++]=carry;   //remaining carry
    }
    cout<<"sum = ";
    for (i=i-1; i>=0; i--){   //print sum in reverse order
        cout << sum[i];
    }
    cout <<endl;
    return 0;
}



//second method using strings
#include <iostream>
#include <string>
using namespace std;

bool isBinary(string s) {
    for (char c : s) {
        if (c != '0' && c != '1')
            return false;
    }
    return true;
}

int main() {
    string a, b;
    int carry = 0;
    string result = "";

    cout << "Enter two binary numbers: ";
    cin >> a >> b;

    // validate
    if (!isBinary(a) || !isBinary(b)) {
        cout << "Error: Only 0 and 1 allowed!" << endl;
        return 0;
    }

    int i = a.length() - 1;
    int j = b.length() - 1;

   while (i >= 0 || j >= 0 || carry) {
        int bitA = 0;
        int bitB = 0;

        if (i >= 0) bitA = a[i] - '0';
        if (j >= 0) bitB = b[j] - '0';

        int sum = bitA + bitB + carry;

        result = char((sum % 2) + '0') + result;
        carry = sum / 2;

        i--;
        j--;
    }
    cout << "Sum = " << result << endl;
    return 0;
}
