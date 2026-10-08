/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfThree = function(n, x=0) {

        let power = 3 ** x;
        if(power === n){
            return true;
        }
        if(power > n){
            return false;
        }
    return isPowerOfThree(n, x + 1);
    
};