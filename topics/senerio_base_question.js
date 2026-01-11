
// senerio base question
console.log("Start");

setTimeout(() => {
    console.log("setTimeout");
}, 0);

setImmediate(() => {
    console.log("setImmediate");
});

Promise.resolve().then(() => {
    console.log("Promise");
});

process.nextTick(() => {
    console.log("nextTick");
});

console.log("End");

//Start
// End
// nextTick
// Promise
// setImmediate
// setTimeout



const fs = require("fs");

console.log("1: Start");

setTimeout(() => {
    console.log("2: setTimeout");
}, 0);

setImmediate(() => {
    console.log("3: setImmediate");
});

fs.readFile(__filename, () => {
    console.log("4: fs.readFile");
});

Promise.resolve().then(() => {
    console.log("5: Promise");
});

process.nextTick(() => {
    console.log("6: nextTick");
});

console.log("7: End");

// output:-
// 1: Start
// 7: End
// 6: nextTick
// 5: Promise
// 4: fs.readFile
// 3: setImmediate
// 2: setTimeout



// Total: 6 main queues + 2 special microtask queues
const fs = require("fs");

console.log("1");

setTimeout(() => console.log("2 setTimeout"), 0);

setImmediate(() => console.log("3 setImmediate"));

fs.readFile(__filename, () => {
    console.log("4 fs.readFile");
});
process.nextTick(() => console.log("5 nextTick"));
Promise.resolve().then(() => console.log("6 promise"));
console.log("7");

// 1
// 7
// 5 nextTick
// 6 promise
// 2 setTimeout
// 3 setImmediate
// 4 fs.readFile

