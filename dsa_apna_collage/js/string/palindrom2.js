/**
 * @param {string} s
 * @return {boolean}
 */
/**
 * @param {string} s
 * @return {boolean}
   leetcode 680*/     
var validPalindrome = function(s) {
    let start = 0;
    let end = s.length - 1;
    while (start < end) {
        if (s[start] != s[end]) {
          return isPalindrom(s, start+1, end) || isPalindrom(s, start, end-1);
        }
        start++;
        end--;
    }
    return true
};

function isPalindrom(s, start, end){
  while(start<end){
    if(s[start]!=s[end]){
      return false
    }
    start++;
    end--;
  }
  return true;
}



