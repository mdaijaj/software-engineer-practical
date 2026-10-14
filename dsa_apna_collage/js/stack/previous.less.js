
function previousSmallerElement(arr) {
    let stack=[];
    let ans=[];

    for (let i=0; i<arr.length; i++){

        //remove all the elements which are smaller than or equal to arr[i]
        while(stack.length > 0 && stack[stack.length-1] >= arr[i]){  
            stack.pop();
        }
        if(stack.length==0){
            ans[i]= -1;
        }else{
            ans[i]= stack[stack.length-1];
        }
        stack.push(arr[i]);
    }
    return ans;
}

let arr = [6, 8, 0, 1, 3];
console.log(previousSmallerElement(arr));