/**
 * @param {string} s
 * @return {string}
 */
var removeDuplicates = function(s) {
    let stack=[];
    let str=""
    for (let i=0; i<s.length; i++){
        let top= stack[stack.length-1]
        stack.push(s[i])
        let cur= s[i];
        if(top===cur){
            stack.pop();
            stack.pop();
        }
    }
    for (let j=0; j<stack.length; j++){
        str+= stack[j]
    }
    console.log(str)
    return str;
};