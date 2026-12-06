function lengthOfLongestSubstring(s) {
  let str=""
  let maxCount=0;
  for (let i=0; i<s.length; i++){
    while (str.includes(s[i])) {  // if char exist then remove first char
      str = str.slice(1);
    }
    str+= s[i]
    maxCount= Math.max(maxCount, str.length)  //max maxCount
  }
  return maxCount;
}
 
let str="pwwkew"
console.log(lengthOfLongestSubstring(str))
 
// logic:-
// input= zxyzxyz
// process:- 
// z
// zx
// zxy
// xyz  //if duplcate char remove first char
// yzx  //same here
// zxy //same
// xyz //same
// output:- maxlength