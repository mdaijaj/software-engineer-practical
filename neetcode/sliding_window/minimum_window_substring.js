function minWindow(s, t) {
    let left = 0;
    let minLength = Infinity;
    let answer = "";
 
    let map = {};
 
    // Count characters needed
    for (let char of t) {
        map[char] = (map[char] || 0) + 1;
    }
 
    let count = t.length;
    for (let right = 0; right < s.length; right++) {
        console.log("map in s:-", map[s[right]])
 
        // Include right character in t
        if (map[s[right]] > 0) {
            count--;
        }
        if (map[s[right]] !== undefined) { // recrease count char in map
            map[s[right]]--;
        }
 
        // All required characters found
        while (count === 0) {
            let window = right - left + 1;
            if (window < minLength) {  // update window length min
                minLength = window;
                answer = s.substring(left, right + 1);  //update answer
            }
 
            // Remove left character again start from begining.
            if (map[s[left]] !== undefined) {
                map[s[left]]++;
                if (map[s[left]] > 0) {
                    count++;
                }
            }
            left++;
        }
    }
    return answer;
}
 
console.log(minWindow("ADOBECODEBANC", "ABC"));
// BANC
 
 
// logic
// Create a frequency map for characters in t.
// Expand right and include characters from s.
// Once all required characters are found, move left forward to shrink the window.
// Every time the window is valid, update the minimum window length.