/**
 * @param {string} s
 * @return {number}
 */
var longestValidParentheses = function(s) {
  let stack=[-1];
  let maxLen=0;
  for (let i=0; i<s.length; i++){
    if(s[i]==="("){
      stack.push(i);
    }
    else{
      stack.pop();
      
      if(stack.length===0){
        stack.push(i);
      }else{
        let top=stack[stack.length-1]
        let len= i- top;
        maxLen= Math.max(maxLen, len)
      }
    }
  }
  return maxLen;
}