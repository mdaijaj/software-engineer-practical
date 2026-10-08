// Example 1:

// Input: strs = ["eat","tea","tan","ate","nat","bat"]

// Output: [["bat"],["nat","tan"],["ate","eat","tea"]]

// Explanation:

// There is no string in strs that can be rearranged to form "bat".
// The strings "nat" and "tan" are anagrams as they can be rearranged to form each other.
// The strings "ate", "eat", and "tea" are anagrams as they can be rearranged to form each other.

// brute force approach:
function isAnagram(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    let newObj = {};
    for (let char of str1) {
        newObj[char] = (newObj[char] || 0) + 1;
    }
    for (let char of str2) {
        if (!newObj[char]) {
            return false;
        }
        newObj[char]--;
    }
    return true;
}
 
 
var groupAnagrams = function(strs) {
    let main_arr = [];
    let visited = new Array(strs.length).fill(false);
    for (let i = 0; i < strs.length; i++) {
        if (visited[i]) {
            continue;
        }
        let arr = [strs[i]];
        visited[i] = true;
        for (let j = i + 1; j < strs.length; j++) {
            if (!visited[j] && isAnagram(strs[i], strs[j])) {
                arr.push(strs[j]);
                visited[j] = true;
            }
        }
        main_arr.push(arr);
    }
    return main_arr;
};
 
let strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupAnagrams(strs));

// algo:-
// 1. check anagram number
// 2. visited flag intialize all false
// 3. iterate on words and check if it is visited or not
// 4. if visited then continue else set each word.
// 5. iterate on words for second string.
// 6. check if not visited and call function and check anagram number, push on array else push on main array.


 



// optimized approach:
var groupAnagrams = function (strs) {
    let map = new Map();
    for (let i = 0; i < strs.length; i++) {
        let freqArr = Array(26).fill(0);
        let s = strs[i];
        for (let j = 0; j < s.length; j++) {
            let index = s[j].charCodeAt() - "a".charCodeAt();
            freqArr[index]++;
        }
        let key = "";
        for (let k = 0; k < 26; k++) {
            key = key + String.fromCharCode(k) + freqArr[k];
        }
        if (!map.has(key)) {
            map.set(key, [s]);
        } else {
            map.get(key).push(s);
        }
    }
    return [...map.values()];
};


