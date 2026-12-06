
function characterReplacement(s, k) {
    let left = 0;
    let maxFreq = 0;
    let maxLength = 0;
    let map = {};

    for (let right = 0; right < s.length; right++) {
        let char = s[right];
        map[char] = (map[char] || 0) + 1;  //character frequency count
        maxFreq = Math.max(maxFreq, map[char]);  // update max frequency of any character in the current window

        let windowLength = right - left + 1;  // current window size
        // Check how many replacements are needed
        if (windowLength - maxFreq > k) {
            map[s[left]]--;
            left++;
        }
        maxLength = Math.max(maxLength, right - left + 1);  // update max length of the valid window
    }

    return maxLength;
}

console.log(characterReplacement("AAABABB", 1));
// Output: 4
