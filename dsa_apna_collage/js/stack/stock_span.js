
function stockSpan(prices) {
    let ans=[];
    let stack=[];
    let n= prices.length;
    for( let i=0; i< n; i++){

        // Remove previous smaller or equal prices
        while( stack.length>0 && prices[stack[stack.length-1]] <= prices[i]){
            stack.pop();
        }

        // Calculate span
        if(stack.length==0){
            ans[i]=i+1;
        }else{
            ans[i]= i - stack[stack.length-1];
        }

        // Store current index
        stack.push(i);
    }
    return ans;
}
let prices = [100, 80, 60, 70, 60, 75, 85];
console.log(stockSpan(prices));