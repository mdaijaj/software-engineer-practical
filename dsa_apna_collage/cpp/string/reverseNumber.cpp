class Solution {
public:
    int reverse(int n) {
        int reverse=0;
        while( n!=0){
            int dig= n%10;
            if(reverse > INT_MAX/10 || reverse < INT_MIN/10){  

                return 0;
            }
            reverse=reverse * 10 + dig;  //overflow issue if multiple number then value overflow we check validation before overflow
            n=n/10;
        }
        return reverse;
    }
};