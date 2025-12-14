// rate limit in express
// spawn in cluster


// Show zero at last 
let arr1 = [2,0,1,2,0,2,1,0]
let nonZeroIndex = 0;
for(let i=0;i<arr1.length;i++){
  if(arr1[i]!==0){
    [arr1[nonZeroIndex],arr1[i]] = [arr1[i],arr1[nonZeroIndex]];
    nonZeroIndex++
  }
}

console.log(arr1)// Another Efficient Way with Two Pointers (in-place):

// show zeroes in beginning
// if(arr1[i]==0)




// Remove zeroes from an array
let arr3 = [2,0,1,2,0,2,1,0];
arr3 = arr3.filter(num=>num!==0);
arr3 = arr3.filter(item=>item>=1)
arr3 = arr3.filter(num=>num);
console.log(arr3)


let arr2 = [1,2,[3,[4,[5]]]]
// output - [1,2,3,4,5]


let obj1 = {"a": 1, "b": {"c": 2}}
let obj = {"a": 1, "b": {"c": [2,3,4]}}

function flatObject(obj,parentKey='',result={}){
  for(let key in obj){
    let newKey = parentKey ? `${parentKey}.${key}` : key;
    if(typeof obj[key]=='object' && !Array.isArray(obj[key])){
      flatObject(obj[key],newKey,result)
    }else{
      result[newKey] = obj[key]
    }
  }
  return result
}


console.log(JSON.stringify(flatObject(obj)))
// output - {"a": 1, "b.c": 2}
// output - {"a": 1, "b.c": [2,3,4]}




// for(let item of arr){
  
//   if(item===0){
//     newArr.push(item)
//   }else{
//     modifyArr.push(item)
//   }
// }
// const actualArray = modifyArr.concat(newArr)
// console.log(actualArray)
// output - [2,1,2,2,1,0,0,0]
