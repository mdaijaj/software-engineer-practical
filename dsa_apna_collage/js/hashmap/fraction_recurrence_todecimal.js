var fractionToDecimal = function(numerator, denominator) {
  // handle whole number
  if(numerator % denominator==0){
    return String(numerator / denominator)
  }

  // handle negative number
  let result = "";
  if((numerator<0) != (denominator<0)){
      result += "-"
  }

  numerator= Math.abs(numerator)
  denominator= Math.abs(denominator)

  // integer part
  result+= Math.floor(numerator / denominator);
  result+="."
  let reminder= numerator %  denominator

    // Store remainder and its position
  let map= new Map();
  while(reminder !==0){
    if(map.has(reminder)){
      let position=map.get(reminder);
      result= result.slice(0, position) + "(" + result.slice(position) + ")";
      return result
    }
    map.set(reminder, result.length)
    reminder *= 10;
    result+= Math.floor(reminder / denominator);
    reminder = reminder % denominator;
  }
  return result;
};

let numerator = 2, denominator = 3
console.log(fractionToDecimal(numerator, denominator))



// alog;-
// handle whole number
// handle negative number
// integer part
// Store remainder and its position if exists in map then add ( and ) to the result
//  else set in map and continue the process

