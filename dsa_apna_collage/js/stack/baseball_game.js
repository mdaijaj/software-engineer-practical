var calPoints = function(operations) {
    let stack=[];
    let result;
    let sum=0;
    for(let i=0; i<operations.length; i++){
        let top= stack[stack.length-1]
        if(operations[i]=="D"){  // double the last score
            result=top * 2;
            stack.push(result)
        }
        else if(operations[i]=="+"){ // sum of last two scores
            result= top + stack[stack.length-2]
            stack.push(result)
        }
         else if(operations[i]=="C"){ // remove the last score
            stack.pop();
        }else{
            stack.push(parseInt(operations[i]))  // add the score to the stack
        }
    }
    return stack.reduce((cur, acc)=> cur+ acc, 0)  // sum of all the scores in the stack
};
let ops=["5","2","C","D","+"]
console.log(calPoints(ops))