/**
 * @param {string} s
 * @return {string}
 */
var decodeString = function(s) {
    let numStack=[];
    let strStack=[];
    let currNum=0;
    let currStr="";

    for (let ch of s){

        //if only digit 
        if(!isNaN(ch)){     
            currNum=currNum * 10 +  Number(ch)
        }

        // Opening bracket
        else if(ch=="["){
            numStack.push(currNum)
            strStack.push(currStr)
            currNum=0;
            currStr=""
        }

        // Closing bracket
        else if(ch=="]"){
            let repeat=numStack.pop()
            let prev=strStack.pop()
            currStr = prev + currStr.repeat(repeat);
        }

        // Normal character
        else{
            currStr+=ch
        }
    }
    return currStr;
};
let s="3[a]2[bc]"

console.log(decodeString(s));