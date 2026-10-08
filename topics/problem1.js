// top 30 question

// //1 sorting
function bubbleSort(array) {
  for (let i = 0; i < array.length; i++) {
    for (let j = 0; j < array.length - i; j++) {
      //each loop sorted last item so -i big value sorted send on last item
      if (array[j] > array[j + 1]) {
        //swaping value
        let temp = array[j];  //big value store temp
        array[j] = array[j + 1];
        array[j + 1] = temp
      }
    }
  }
}
// let number = [12, 10, 15, 11, 14, 13, 16];
// bubbleSort(number)

//sorting using recursion
function recursiveBubbleSort(arr, n = arr.length) {
  if (n === 1) {
    // Base case: If the size of the array is 1, it's already sorted
    return;
  }
  // Perform one pass of the bubble sort
  for (let i = 0; i < n - 1; i++) {
    if (arr[i] > arr[i + 1]) {
      // Swap if the element found is greater than the next element
      [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
    }
  }
  // Call the function recursively to sort the remaining array
  let a = [12, 10, 15, 11, 14, 13, 16];
  recursiveBubbleSort(a, n - 1);
  console.log("aijaj_recursive", a);
}

let array = [64, 34, 25, 12, 22, 11, 90];
recursiveBubbleSort(array);
console.log(array); // Output: [11, 12, 22, 25, 34, 64, 90]

// sorting
// let string=["a", "c", "b", "g","d", "r" ,"z", "o"]  // string only do sort()
// let numbers = [0, 1, 2, 30, 15, 5, 20];
numbers.sort(function (a, b) {
  if (a > b) return 1;
  if (a < b) return -1;
  return 0;
});
console.log("numbers", numbers);

//2 second max number
function SecondMax(arr) {
  let max = arr[0];
  let secondMax = 0; 
  for (var i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      secondMax = max;
      max = arr[i];
    }
    if (arr[i] > secondMax && arr[i] != max) {
      secondMax=arr[i]
    }
  }  
  console.log("final", max, secondMax);   
  return arr;
}

let arr6 = [1,2,3,4,5]
SecondMax(arr6);

//3 duplicate remove value
function removeDuplicates(arrOfNum) {
  const set = new Set(arrOfNum);
  // console.log("set", [...set])
}
// removeDuplicates(arr2).



// const arr = [1,2,3,4,4,1,2, 4];
// const b=[];
for (let i = 0; i < arr.length; i++) {
  if (!b.includes(arr[i])) {
    b.push(arr[i]);
  }
}
console.log("removed duplicate array value", b);

// const input = [1, 2, 3, 3, 4, 5,2, 6,3,6,1];  //without using predefined function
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
// // console.log("remove duplicate", removeDuplicate(input));

// duplicate remove item
let mainarr = [
  { name: "aijaj", email: "aijaj535@gmail.com", city: "delhi" },
  { name: "rahul", email: "rahul@gmail.com", city: "noida" },
  { name: "priyanka", email: "priyanka@gmail.com", city: "chandigadh" },
  { name: "aijaj", email: "aijaj535@gmail.com", city: "delhi" },
  { name: "aijaj", email: "aijaj535@gmail.com", city: "delhi" },
];
let uniqueArr = mainarr.filter((obj, index, self) =>
  index === self.findIndex((item) =>
    item.name === obj.name &&
    item.email === obj.email &&
    item.city === obj.city
  )
);
// console.log("uniqueArr", uniqueArr);

//4. Binary Search (array should be sorted)
let iterativeFunction = function (arr, x) {
  let start = 0;
  let end = arr.length - 1;

  // Iterate while start not meets end
  while (start <= end) {
    // Find the mid index
    let mid = Math.floor((start + end) / 2);
    console.log("mid", mid);

    // If element is present at mid, return True
    if (arr[mid] === x) return true;
    // Else look in left or right half accordingly
    else if (arr[mid] < x) start = mid + 1;
    else end = mid - 1;
  }
  return false;
};
// let arr = [1, 3, 5, 7, 8, 9];
let x = 8;
// if (iterativeFunction(arr, x))
//  console.log("Element found!");
// else console.log("Element not found!");


//5 charactor count
let string = ["aijaj", "aijaj", "aman", "yogi", "satyam"];
// let number = [11, 12,12, 10, 15, 11, 14, 13, 16];
function CharactorCount(string) {
  let newobj = {};
  for (var word of string) {
    if (newobj[word]) {
      newobj[word] += 1;
    } else {
      newobj[word] = 1;
    }
  }
  console.log("newobj_string", newobj);
}
CharactorCount(string);


// find unique element from array
const arr5 = [1, 2, 2, 3, 4, 4, 5];
const freq = {};
for (const num of arr5) {
  if (freq[num]) {
    freq[num] += 1;
  } else {
    freq[num] = 1;
  }
}
const unique = arr5.filter(num => freq[num] === 1);
console.log(unique); // [1, 3, 5]


//only duplicate find value
let arr8 = [1, 3, 3];
let duplicates = arr8.filter((item, index) => {
  return arr8.indexOf(item) !== index;
});

console.log(duplicates); // [3]


// find each count:-
const users = [
  { firstname: "aijaj", lastname: "khan", age: 25 },
  { firstname: "akshay", lastname: "kumar", age: 45 },
  { firstname: "hrithik", lastname: "roshan", age: 35 },
  { firstname: "elon ", lastname: "musk", age: 35 },
];
const output2 = users.reduce(function (accumulator, currentValue) {
  // console.log("aijaj", accumulator[currentValue.age])  new object check age exits or not
  if (accumulator[currentValue.age]) {
    accumulator[currentValue.age] = ++accumulator[currentValue.age];
  } else {
    accumulator[currentValue.age] = 1;
  }
  return accumulator;
}, {});
console.log("output2", output2);

//6 prime number in js
function isPrime(n) {
  if (n <= 1) return false;
  // Check from 2 to n-1
  for (let i = 2; i < n; i++) {
    if (n % i == 0) {
      console.log("not prime number", n);
      return false;
    }
  }
  console.log("prime number", n); //7
  return true;
}
// Driver Code
// isPrime(19)
// JavaScript program to display Prime numbers till N
var N = 15;
for (var i = 1; i <= N; i++) {
  if (isPrime(i)) {
    console.log(i);
  }
}

// 7 anagram
function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  let newObj = {};
  for (var char of str1) {
    if (newObj[char]) {
      newObj[char] += 1;
    } else {
      newObj[char] = 1;
    }
  }

  for (var item of str2) {
    if (!newObj[item]) {
      return false;
    }
    newObj[item] -= 1;
  }
  console.log("newObj", newObj);
  return true;
}
let checked = isAnagram("aijaj", "ajaji");
console.log("checked", checked);
// console.log(twoSum([2, 7, 11, 15], 9)); // [[2, 7]]
// // Check if two strings are anagrams.
// function areAnagrams(str1, str2) {
//     return str1.split('').sort().join('') === str2.split('').sort().join('');
// }
// console.log(areAnagrams("listen", "silent")); // true

//8 factorial number recursion using without loop   total= 5*4*3*2*1

function factorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

console.log(factorial(5)); // 120
let total = 1;
function factorial(number) {
  total *= number;
  if (number > 1) {
    factorial(number - 1);
  } else {
    console.log("total", total);
  }
}
// factorial(4)

//9 Function to check Palindrome
//  string palindrom
function palindromString(string) {
  // 121
  let start = 0;
  let end = string.length - 1;
  while (start < end) {
    if (string[start] != string[end]) {
      return false;
    }
    start++;
    end--;
  }
  return true;
}
let strings = "123214";
console.log("kkk", palindromString(strings)); //o(n) time complexity

function checkPalindrome(n) {
  let reverse = 0;
  let temp = n;
  while (temp != 0) {
    reverse = reverse * 10 + (temp % 10);
    temp = Math.floor(temp / 10);
  }
  return reverse == n; // if it is true then it will return 1;
  // else if false it will return 0;
}
let n2 = 7007;
// if (checkPalindrome(n2) == 1) {
//     console.log("Yes","</br>");
// }
// else {
//     console.log("No","</br>");
// }

// // Reverse words in a sentence.
// function reverseWords(sentence) {
//     return sentence.split(' ').reverse().join(' ');
// }
// console.log(reverseWords("Hello World")); // "World Hello"

// 10. swap two value without using third variable
let a = 5;
let b = 10;
a = a + b; // a now becomes 15
b = a - b; // b becomes 5 (original value of a)
a = a - b; // a becomes 10 (original value of b)
console.log("a:", a); // a: 10
console.log("b:", b); // b: 5

//Using Destructuring Assignment:
// let a = 5;
// let b = 10;
// [a, b] = [b, a];
// console.log('a:', a); // a: 10
// console.log('b:', b); // b: 5

//11 find vovels from mystring.
function findVovelsLetter(mystring) {
  let vovels = ["a", "e", "o", "u", "i"];
  let vovelsString = "";
  for (var i of mystring) {
    if (vovels.includes(i)) {
      vovelsString += i;
    }
  }
}
console.log(vovelsString);
let mystring = "my name is king khan";
// findVovelsLetter(mystring)

//12 each word first capital letter
const str = "sachin is the good batsman";
let arr3 = str.split(" ");
console.log("arr", arr3);
let newstring = [];
for (let i = 0; i < arr3.length; i++) {
  // console.log("arr3[i]", arr3[i])
  const str2 = arr3[i].charAt(0).toUpperCase() + arr3[i].slice(1);
  // newstring.push(str2)
  newstring[i] = str2;
}
console.log("newstring", newstring);

//13. armstrong number  //153 is an Armstrong number. 1*1*1 + 5*5*5 + 3*3*3 = 153
// let number=1634;
// let result=number.toString();
// // console.log(typeof(result))
// let total=0;
// for (var i=0; i<result.length; i++){
//     let qub=result[i] ** result.length;
//     total+=qub;
//     console.log("qub", qub)
// }
// console.log("total", total)
// if(total==number){
//     console.log("this is armstrong number")
// }
// else{
//  console.log("this is not armstrong number")
// }

// 14. find binary no
let newarr = [5, 1, 3, 2, 6];
let output = newarr.map((item) => item.toString(2));
// console.log("output", output)

//decimal to binary
function binaryNumber(nums) {
  let ans = 0;
  let power = 1;
  while (0 < nums) {
    let remain = nums % 2;  // 0 or 1
    nums = Math.floor(nums / 2);
    ans += remain * power; //here is main logic
    power *= 10;
  }
  return ans;
}
// let result = 15;
binaryNumber(result);
// let num = 10;
for (var i = 0; i < num; i++) {
  console.log(binaryNumber(i));
}

//15. find binary to decimal number
// let number=11001
// let str= number.toString();
// let sum=0;
// let index=0;
// for (var i=str.length-1; 0<=i; i--){
//     let result= Math.pow(2, i);
//     let final= result * parseInt(str[index])
//     sum+=final;
//     index+=1
// }
// console.log("sum", sum)

// //16 object iteration
const object1 = {
  a: "somestring",
  b: 42,
};
// for (const [key, value] of Object.entries(object1)) {
//   console.log(`${key}: ${value}`);
// }
// Expected output:
// "a: somestring"
// "b: 42"

//17 missing number
function findMissingNumber(arr) {
  const n = arr.length + 1; // Since one number is missing
  const totalSum = (n * (n + 1)) / 2; // Sum of first n natural numbers
  const arraySum = arr.reduce((acc, num) => acc + num, 0); // Sum of elements in the array// 14. find binary no

  return totalSum - arraySum; // The missing number
}
// const arr = [1, 2, 4, 5, 6];
// console.log('Missing number:', findMissingNumber(arr));  // Output: 3

//18 find index of item which is sum of numbers equal to target value. brute force method
function findTwoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j]; // Return the indices
      }
    }
  }
  return []; // Return an empty array if no pair is found
}
let num = [2, 7, 1, 15];
// let target = 3;
// const result = findTwoSum(num, target);
// console.log(result); // Output: [0, 2]

// add subarr and equal to target value with code optimized

//first target pair   optimize method
function Pairsum_target(arr, target) {
  arr.sort((a, b)=>a-b); //if array is sorted no need else sort it first
  console.log(arr);
  let start = 0;
  let end = arr.length - 1;

  while (start < end) {
    if (arr[start] + arr[end] == target) {
      console.log("aijajkhan", start, end);
      return start, end;
    } else if (arr[start] + arr[end] < target) {
      start++;
    } else {
      end--;
    }
  }
  return 0;
}
let arr4 = [7, 8, 4, 2, 5, 9];
let target = 6;
Pairsum_target(arr4, target);


//using hashmap
function pairSum(arr, target) {
  let map = new Map();
  for (let item of arr) {
    let diff = target - item;
    if (map.has(diff)) {
      return [diff, item];
    } else {
      map.set(item);
    }
  }
}
// let arr6 = [1, 2, 3, 4, 5, 6];
// console.log(pairSum(arr6, 9))

//find index
function pairSum(arr, target) {
  let map = new Map();

  for (let i = 0; i < arr.length; i++) {
    let diff = target - arr[i];

    if (map.has(diff)) {
      return [map.get(diff), i]; // return indexes
    }

    map.set(arr[i], i); // store value -> index
  }
}

//19 intersection element from two array common number of each array
function intersection(arr1, arr2) {
  return arr1.filter(x => arr2.includes(x));
}
console.log(intersection([1, 2, 3], [2, 3, 4])); // [2, 3]

//20 Compare two objects for equality.
// function deepEqual(obj1, obj2) {
//     console.log(obj1==obj2)  //false
//     return JSON.stringify(obj1) === JSON.stringify(obj2);  //true
// }
// console.log(deepEqual({ a: 1 }, { a: 1 }));

//6. const arr1 = [0, 1, 2, [3,7,5,[2,4]]];
// console.log(arr1.flat(2));

// let arr=[1, [2, [3, 4]], 5]
// let result=arr.flat(Infinity);   // [1,2,3,4,5]
// console.log(result)

let arr2 = [1, 2, 3, [4, 5, 6], [7, 8, [9, 10, 11], 12], [13, 14, 15]];
let response = [];
function flattenArray(arr) {
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      flattenArray(arr[i]);
    } else {
      response.push(arr[i]);
    }
  }
  return response;
}
console.log(flattenArray(arr2))


//Flattening a Nested Object
let obj = {
  a: 1,
  b: {
    c: 2,
    d: {
      e: 3,
      f: 4
    }
  },
  g: 5,
  h: {
    i: 6,
    j: {
      k: 7,
      l: 8
    }
  }
};

let result = [];
function flattenObjectValues(obj) {
  for (let key in obj) {
    if (typeof obj[key] === 'object' && obj[key] !== null) {
      flattenObjectValues(obj[key]);
    } else {
      result.push(obj[key]);
    }
  }
  return result;
}

console.log(flattenObjectValues(obj));



// Flatten Object While Keeping Arrays Intact
function flattenObject(obj, parentKey = "", result = {}) {
  for (let key in obj) {
    let newKey = parentKey ? `${parentKey}.${key}` : key;

    if (typeof obj[key] === "object" && obj[key] !== null && !Array.isArray(obj[key])) {
      // Recursively flatten the nested object
      flattenObject(obj[key], newKey, result);
    } else {
      // Store the value (whether it's a primitive or an array)
      result[newKey] = obj[key];
    }
  }
  return result;
}

let obj1 = { "a": 1, "b": { "c": 2 } };
let obj2 = { "a": 1, "b": { "c": [2, 3, 4] } };
console.log(flattenObject(obj1)); // Output: { "a": 1, "b.c": 2 }
console.log(flattenObject(obj2)); // Output: { "a": 1, "b.c": [2, 3, 4] }



// Show zero at last 
let arr = [2, 0, 1, 2, 0, 2, 1, 0];
let index = 0;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] !== 0) {
    arr[index++] = arr[i];
  }
}
while (index < arr.length) {
  arr[index++] = 0;
}
console.log(arr);

// show zeroes in beginning
// if(arr1[i]==0)


// for(let item of arr){
//   if(item===0){
//     newArr.push(item)
//   }else{
//     modifyArr.push(item)
//   }
// }
// const actualArray = modifyArr.concat(newArr)
// console.log(actualArray)
// output - [2,1,2,2,1,0,0,0]


// console.log(1)
// setTimeout(() => {
//   console.log(2)
// }, 10)
// setTimeout(() => {
//   console.log(3)
// }, 0);
// new Promise((_, reject) => {
//   console.log(4)
//   reject(5)
//   console.log(6)
// }).then(() => console.log(7))
//   .catch(() => console.log(8))
//   .then(() => console.log(9))
//   .catch(() => console.log(10))
//   .then(() => console.log(11))
//   .then(console.log)
//   .finally(() => console.log(12))
// console.log(13)


//  charactor count
    let username = "aijaj";
    let obj3 = {};
    let result2 = [];
    for (let i of username) {
      if (!obj3[i]) {
        obj3[i] = 1
      } else {
        obj3[i] += 1
      }
    }
    let ans = "";
    for (const [key, value] of Object.entries(obj3)) {
      ans += key + value
    }
    console.log(ans)


//remove alternate value from array in array it should be only 1 value keep which is last element. like 53
let arr7 = [4, 8, 7, 5, 10, 3, 8, 53, 44, 14]
while (arr7.length > 1) {
  arr7 = arr7.filter((_, i) => i % 2 != 0)
}
console.log(arr7[0])


// smallest missing positive number
function smallestMissingPositive(arr) {
  const set = new Set(arr);

  let i = 1;
  while (true) {
    if (!set.has(i)) {
      return i;
    }
    i++;
  }
}