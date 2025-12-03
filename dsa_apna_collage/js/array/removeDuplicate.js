// // sorted array remove duplicate leetcode solution
// var removeDuplicates = function(nums) {
//     if (nums.length === 0) return 0;
//     let k = 0;
//     for (let i = 0; i < nums.length; i++) {
//         if (nums[i] !== nums[i - 1]) {
//             nums[k] = nums[i];
//             k++;
//         }
//     }
//     return k;
// };

// let arr=[1,1,2]
// console.log(removeDuplicates(arr))



// sorted array remove duplicate
var removeDuplicates = function(nums) {
    if (nums.length === 0) return 0;
    let k = 0;
    let arr=[];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== nums[i - 1]) {
            arr[k] = nums[i];
            k++;// cons t input = [1, 2, 3, 3, 4, 5,2, 6,3,6,1];
// function removeDuplicate(arr) {
//     const tempArr = [];
//     const obj = {};
//     let idx = 0;
//     for (let i of arr) {
//         if (!obj[i]) {   //condition check object item is not exits or undefine
//             obj[i] = 1;
//             tempArr.push(i)
//             // tempArr[idx] = i;
//            // idx++;
//         }
//     }
//     return tempArr;
// }
        }
    }
    return arr;
};

let arr=[1,1,2]
console.log(removeDuplicates(arr))