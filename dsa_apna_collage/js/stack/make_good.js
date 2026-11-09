
var makeGood = function(s) {
    let stack = [];

    for (let i = 0; i < s.length; i++) {
        let cur = s[i];
        let top = stack[stack.length - 1];

        if (
            top &&
            top !== cur &&
            top.toLowerCase() === cur.toLowerCase()
        ) {
            stack.pop();
        } else {
            stack.push(cur);
        }
    }
    console.log("aijaj", stack);

    return stack.join("");  // Convert the stack/array back to a string and return it
};

// console.log(makeGood("Pp"));          // ""
console.log(makeGood("leEeetcode"));  // "leetcode"
// console.log(makeGood("abBA"));        // ""
