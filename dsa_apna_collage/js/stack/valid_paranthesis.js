function isValid(str){
  let stack=[];
  for (let i=0; i<str.length; i++){
    if(str[i]=="(" || str[i]=="{" || str[i]=="["){
      stack.push(str[i]);
    }
    else{
      if(str.length==0){
        return false;
      }

      let top= stack[stack.length-1]
      if(
        str[i]==")" && top=="(" || 
        str[i]=="}" && top=="{" ||
        str[i]=="]" && top=="[" 
      ){
        stack.pop();
      }
      else{
        return false;
      }
    }
  }
  return stack.length==0;
}

let str="()}"
console.log(isValid(str))