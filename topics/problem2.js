//1 Invert the key-value pairs of an object.
// function invertObject(obj) {
//     const inverted = {};
//     for (let key in obj) {  //object loop using in not of
//         console.log(key)  // a,b
//         console.log(obj[key])   //1,2
//         inverted[obj[key]] = key;
//     }
//     return inverted;
// }
// let obj={ a: 1, b: 2 }
// console.log(invertObject(obj)); // {1: "a", 2: "b"}


//2. // Find the greatest common divisor (GCD) of two numbers. (hcf)
function gcd(a, b) {
    if (b === 0) {  // Base case: if b is 0, return a
        return a;
    }
    return gcd(b, a % b);  // b value store in a, and b value always a%b  Recursive case: gcd of b and remainder of a divided by b
}
let num1 = 56;
let num2 = 98;
console.log(`The HCF of ${gcd(num1, num2)}`); // Output: 14


// 5.  //fibonacci serie
function fibonaccieSerries(n) {
    let arr = [0, 1]
    for (var i = 2; i < n; i++) {
        // let current= arr[arr.length-1]
        // let previous=arr[arr.length-2]
        // current+= previous
        let sum = arr[arr.length - 1] + arr[arr.length - 2]   // currentValue + previousValue of arr   //formulla fn= (fn-1) + (fn-2)
        arr.push(sum)
    }
    console.log(arr)
}
fibonaccieSerries(10)


// //fibonacci series using recursion
function fibonaccieSerries(n, arr) {
    let sum = arr[arr.length - 1] + arr[arr.length - 2]
    arr.push(sum)
    if (n <= 3) {
        console.log(arr)
        return arr;
    }
    fibonaccieSerries(n - 1, arr)
}
let arr = [0, 1]
fibonaccieSerries(5, arr)


//7. matrix Driver code
let A = [
    [1, 1, 1, 1],
    [2, 2, 2, 2],
    [3, 3, 3, 3],
    [4, 4, 4, 4]
];
let B = [
    [1, 1, 1, 1],
    [2, 2, 2, 2],
    [3, 3, 3, 3],
    [4, 4, 4, 4]
];

//     let NT = 4; 
//     // This function adds A[][] and B[][], and stores 
//     // the result in C[][] 
//     function add(A, B, C) { 
//         let i, j; 
//         for (i = 0; i < NT; i++){
//             for (j = 0; j < NT; j++) {
//                 C[i][j] = A[i][j] + B[i][j]; 
//             }
//         }    
//     } 

//     // To store result
//     let C = new Array(NT);
//     for (let k = 0; k < NT; k++){
//         C[k] = new Array(NT);
//     } 
//     // add(A, B, C); 
//     // console.log("C", C)
//     // let i, j; 
//     // console.log("Result matrix is <br>"); 
//     // for (i = 0; i < N; i++) { 
//     //     for (j = 0; j < N; j++) 
//     //         console.log(C[i][j] + " "); 
//     //     console.log("<br>");
//     // } 



//8. roman to integer example
var romanToInt = function (item) {
    let I = 1;
    let V = 5
    let X = 10
    let L = 50
    let C = 100
    let D = 500
    let M = 1000
    let CM = 900
    let XC = 90
    let IV = 4
    let IX = 9
    let total = 0;

    for (var s = 0; s < item.length; s++) {
        if (item[s] + item[s + 1] == "CM") {
            total += CM
            s += 1
        } else if (item[s] + item[s + 1] == "XC") {
            total += XC
            s += 1
        } else if (item[s] + item[s + 1] == "IX") {
            total += IX
            s += 1
        } else if (item[s] + item[s + 1] == "IV") {
            total += IV
            s += 1
        } else if (item[s] == "V") {
            total += V
        } else if (item[s] == "X") {
            total += X
        } else if (item[s] == "L") {
            total += L
        } else if (item[s] == "C") {
            total += C
        } else if (item[s] == "D") {
            total += D
        } else if (item[s] == "M") {
            total += M
        } else if (item[s] == "I") {
            total += I
        }
    }
    console.log("total", total)
    return total
};
// romanToInt("MCDLXXVI");


function toRoman(num) {
    const romanMap = [
        { value: 1000, symbol: "M" },
        { value: 900, symbol: "CM" },
        { value: 500, symbol: "D" },
        { value: 400, symbol: "CD" },
        { value: 100, symbol: "C" },
        { value: 90, symbol: "XC" },
        { value: 50, symbol: "L" },
        { value: 40, symbol: "XL" },
        { value: 10, symbol: "X" },
        { value: 9, symbol: "IX" },
        { value: 5, symbol: "V" },
        { value: 4, symbol: "IV" },
        { value: 1, symbol: "I" }
    ];

    let result = "";
    for (let i = 0; i < romanMap.length; i++) {
        while (num >= romanMap[i].value) {
            result += romanMap[i].symbol;
            num -= romanMap[i].value;
        }
    }
    return result;
}

console.log(toRoman(1994)); // Output: MCMXCIV
console.log(toRoman(58));   // Output: LVIII


// 9. happy number
function isHappy(num) {
    let seen = new Set();

    while (num !== 1 && !seen.has(num)) {
        seen.add(num);

        num = num
            .toString()
            .split("")
            .map(n => n * n)
            .reduce((a, b) => a + b, 0);
    }

    return num === 1;
}

console.log(isHappy(19)); // true
console.log(isHappy(2));  // false



// // 10. Product of Array Except Self
// let arr=[1,2,3,4]
// let temp=[];
// for (var i of arr){
//     let prefix= i;
//     let product=1;
//     arr.map((item)=> {
//         if(item!=i){
//             product*=item
//         }
//     })
//     temp.push(product)
// }
// console.log("product", temp)


//11 permutations
function permutations(str) {
    const results = [];
    if (str.length === 1) return [str];
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        const remaining = str.slice(0, i) + str.slice(i + 1);
        for (let perm of permutations(remaining)) {
            results.push(char + perm);
        }
    }
    return results;
}
console.log(permutations("abc")); // ["abc", "acb", "bac", "bca", "cab", "cba"]



// //12. Problem: Rotate an array to the right by k steps.
// function rotate(nums, k) {
//     k = k % nums.length;
//     nums.unshift(...nums.splice(nums.length - k, k));
// }
// let arr = [1, 2, 3, 4, 5, 6, 7];
// rotate(arr, 3);
// console.log(arr); // [5, 6, 7, 1, 2, 3, 4]


//4. // Write a function to generate all permutations of a string.
function permute(str) {
    if (str.length <= 1) return [str];
    let permutations = [];
    for (let i = 0; i < str.length; i++) {
        let char = str[i];
        let remaining = str.slice(0, i) + str.slice(i + 1);
        for (let perm of permute(remaining)) {
            permutations.push(char + perm);
        }
    }
    return permutations;
}


// merged sorted array
var merge = function (nums1, m, nums2, n) {
    let i = m - 1;         // end of nums1's initial portion
    let j = n - 1;         // end of nums2
    let k = m + n - 1;     // end of nums1

    while (j >= 0) {       // only need to place nums2 elements
        if (i >= 0 && nums1[i] > nums2 [j]) {
            nums1[k] = nums1[i];
            i--;
        } else {
            nums1[k] = nums2[j];
            j--;
        }\
        k--;
    }
};

let arr1 = [1, 2, 3, 0, 0, 0];
let arr2 = [2, 5, 6];
merge(arr1, 3, arr2, 3);
console.log(arr1);



function numberToWordsIndian(num) {
    const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
        "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen",
        "sixteen", "seventeen", "eighteen", "nineteen"];

    const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

    if (num === 0) return "zero";

    let result = "";

    function belowThousand(n) {
        let str = "";
        if (n >= 100) {
            str += ones[Math.floor(n / 100)] + " hundred ";
            n = n % 100;
        }
        if (n >= 20) {
            str += tens[Math.floor(n / 10)] + " ";
            n = n % 10;
        }
        if (n > 0) {
            str += ones[n] + " ";
        }
        return str;
    }

    // Crore
    if (num >= 10000000) {
        result += belowThousand(Math.floor(num / 10000000)) + "crore ";
        num = num % 10000000;
    }

    // Lakh
    if (num >= 100000) {
        result += belowThousand(Math.floor(num / 100000)) + "lakh ";
        num = num % 100000;
    }

    // Thousand
    if (num >= 1000) {
        result += belowThousand(Math.floor(num / 1000)) + "thousand ";
        num = num % 1000;
    }

    // Remaining Hundreds / Tens / Ones
    result += belowThousand(num);

    return result.trim();
}

// Example usage
console.log(numberToWordsIndian(2000100));
// Example usage  find intersection
const strs = ["flower", "flow", "flight"];
// const result = longestCommonPrefix(strs);
//   console.log(result);



function isFreqSame(freq1 = [], freq2 = []) {
    for (let i = 0; i < 26; i++) {
        if (freq1[i] !== freq2[i]) {
            return false;
        }
    }
    return true;
}

var checkInclusion = function (s1, s2) {

    let freqChar = new Array(26).fill(0);

    // frequency of s1
    for (let i = 0; i < s1.length; i++) {
        let idx = s1.charCodeAt(i) - 'a'.charCodeAt(0);
        freqChar[idx]++;
    }

    let windowSize = s1.length;

    for (let i = 0; i <= s2.length - windowSize; i++) {

        let windowFreq = new Array(26).fill(0);

        for (let j = 0; j < windowSize; j++) {
            let idx = s2.charCodeAt(i + j) - 'a'.charCodeAt(0);
            windowFreq[idx]++;
        }

        if (isFreqSame(freqChar, windowFreq)) {
            return true;
        }
    }

    return false;
};

let s1 = "ab",
    s2 = "eidbaooo";

console.log(checkInclusion(s1, s2));


// reverse word
var reverseWords = function(s) {
    let str = s.split(" ").reverse()
    let word=""; 
    let n= str.length;
    for(let i=0; i<=n;i++){
        while(i<n && str[i]!=""){
            word+= " "+  str[i];
            i++
        }
    }
    return word.substr(1);
};
console.log(reverseWords("the sky is blue"))

/**
 * @param {number} num
 * @return {string}
 */
var toHex = function(num) {
        // return num.toString(16)
        // return (num >>> 0).toString(16);
        return (num >>> 0).toString(16);
        // return num.toString(16);  
};

