var generateParenthesis = function(n) {
    let stack=[];

   function generate(str, i, open, close){
      if(i == 2 * n) {
        if(validParanthesis(str)){
          stack.push(str);
          return
        }
      }

     if(open < n){
        generate(str + "(", i+1, open + 1, close)
     }
     if(close < open){
        generate(str + ")", i+1, open, close+1)
     }
  }
  generate("", 0, 0, 0); 

  return stack;
};

function validParanthesis(str){
  let count=0;
  for(let i=0; i<str.length; i++){
    if(str[i]=="("){
      count+=1
    }else{
      count-=1
    }
  }
   // Invalid
    if (count > 0) {
        return false;
    }
    return count === 0;
}


console.log(generateParenthesis(3))


// 1. generate all posible parantesis
// 2. check valid parantesis
