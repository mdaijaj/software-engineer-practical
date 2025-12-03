// highest common divisor
function gcd(a, b){
    while(a>0 && b>0){
        if(a>b){
            a=a%b;
        }else{
            b=b%a;
        }
    }
    if(a==0)return b;
    return a;
}
// console.log(gcd(25, 13))


// using recurion
function gcdRec(a,b){
    if(b==0) return a;
    return gcdRec(b, a % b)
}
console.log(gcdRec(34, 17))