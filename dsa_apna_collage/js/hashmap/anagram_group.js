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


 



// optimized approach: using map
// assign a map method
// loop in arr of string each key make sorted.
// check if key already not exits then assign key with empty array and push original string into the key's array.
// and return array from map values.

   function groupAnagrams(strs) {
        let map = new Map();
        for (let str of strs) {

            // Sort each string
            let key = str.split("").sort().join("");  //shorting and make key for each string
            console.log(key)

            // Check if key already not exits then assign key with empty array
            if (!map.has(key)) {
                map.set(key, []);
            }

            // Push original string into the key's array
            map.get(key).push(str);
        }

        return Array.from(map.values());
    }

// let strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
console.log(groupAnagrams(strs));