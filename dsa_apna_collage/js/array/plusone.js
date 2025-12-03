var plusOne = function(digits) {
    let end=digits.length-1;
    digits[end]=digits[end]+1
    if(digits>9){
        digits[end] = 1;
        digits[end+1] = 0;
    }
    return digits
};

let digits = [9]
console.log(plusOne(digits))