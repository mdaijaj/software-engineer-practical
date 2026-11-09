function celebrity(arr) {
    let stack=[];
    for (let i=0; i<arr.length; i++){
        stack.push(i);
    }
    while(stack.length>1){
        let i= stack[stack.length-1];
        stack.pop();
        let j= stack[stack.length-1];
        stack.pop();
        if(arr[i][j] === 0){
            stack.push(i);
        } else {
            stack.push(j);
        }
    }
    let celebrity= stack[stack.length-1];
    for (let i=0; i<arr.length; i++){
        if(i!==celebrity && (arr[i][celebrity] === 0 || arr[celebrity][i] === 1)){ // if celebrity is not known by anyone or celebrity knows someone
            return -1;
        }
    }
    return celebrity;
}

console.log(celebrity([[0, 1, 0], [0, 0, 0], [0, 1, 0]]));