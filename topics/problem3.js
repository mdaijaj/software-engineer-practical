//maximum sum of any contiguous subarray
let arr = [1, 2, 6, 2, 4, 1]
let max_sum = 0;
for (var i = 0; i < arr.length - 2; i++) {
    let current_sum = arr[i] + arr[i + 1] + arr[i + 2];
    if (current_sum > max_sum) {
        max_sum = current_sum;
    }
}
console.log(max_sum)




// let arr = [2,0,1,2,0,2,1,0]; //remove zeroes from array
for (i = 0; i < arr.length; i++) {
    if (arr[i] == 0) {
        arr.splice(i, 1)
    }
}
console.log(arr)

// console.log(0.1 + 0.2 === 0.3) 
// // This happens because of how floating-point arithmetic works in JavaScript
// console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true
// console.log('5' - '2')
// console.log('5' + '2')


const a = [1, 2, 3];
const b = [1, 2, 3];
c = '1,2,3';

var d = a;
console.log(c)
console.log(a === c) // false



//each 1 second print 0 to 9
async function abc() {
    for (let i = 0; i < 10; i++) {
        // Simulating an async operation with a delay
        await new Promise(resolve => setTimeout(resolve, 1000)); // Wait for 1 second
        console.log(i);
    }
}

async function abc() {
    for (let i = 0; i < 10; i++) {
        setTimeout(() => { }
            , i * 1000);
        console.log(i);
    }
}
abc();