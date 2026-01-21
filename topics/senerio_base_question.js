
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



myfun();

var myfun = function () {
    console.log("first")
}

myfun();

function myfun() {
    console.log("seconds")
}

// output:
//second
// first
// first



// 5
var fullname = "aijaj khan"
var obj = {
    fullname: "adil khan",

    prop: {
        fullname: "Inside prop",
        getFullName: function () {
            return this.fullname
        }
    },

    getFullName: function () {
        return this.fullname;
    },

    getFullName2: () => this.fullname,  //in arrow function access global or window object

    getFullName3: (function () {   //obj.getfullname3 is not function this is property
        return this.fullname;
    })(),
}


console.log(obj.prop.getFullName());
console.log(obj.getFullName());
console.log(obj.getFullName2());
console.log(obj.getFullName3());

// output
// inside prop
// hacked full name
// undefine
// obj.getfullname3 is not function



const aijajInf = {
    name: "ajiaj khan",
    sayName: function () {
        console.log(this.name);
    }
}

// setTimeout(() => aijajInf.sayName(), 3 * 1000);
setTimeout(() => aijajInf.sayName.bind(aijajInf), 3 * 1000);    //use bind then work simple

// output: -
// undefine becuase after 3 sec value update



// 6.
const obj = {
    height: 30,
};

console.log(obj.height)  //30
delete obj.height;
console.log(obj.height)  //undefine

// output: -
// 30
// undefined


const obj2 = Object.create({ height: 30 })
console.log(obj2)  //{}
console.log(obj2.height)  //30
delete obj2.height;   //height is not in obj but present in prototype property value 30 thats why showing 
console.log(obj2.height)  //undefine

