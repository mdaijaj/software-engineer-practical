// leetcode - 567. Permutation in String
function isFreqSame(arr1, arr2) {
  for (let i = 0; i < 26; i++) {
    if (arr1[i] !== arr2[i]) {
      return false;
    }
  }
  return true;
}

function checkedInclusion(s1, s2) {
  if (s1.length > s2.length) return false;

  let freqArr1 = new Array(26).fill(0);
  let freqArr2 = new Array(26).fill(0);

  // build frequency for s1
  for (let i = 0; i < s1.length; i++) {
    freqArr1[s1.charCodeAt(i) - 97]++; // 'a' → 97
    freqArr2[s2.charCodeAt(i) - 97]++; // initial window in s2
  }

  // sliding window
  for (let i = 0; i < s2.length - s1.length; i++) {
    if (isFreqSame(freqArr1, freqArr2)) return true;

    // slide window: remove left, add right
    freqArr2[s2.charCodeAt(i) - 97]--;
    freqArr2[s2.charCodeAt(i + s1.length) - 97]++;
  }

  // check last window
  return isFreqSame(freqArr1, freqArr2);
}

// Example
let s1 = "ab",
  s2 = "eidboaoo";
console.log(checkedInclusion(s1, s2)); // false

s1 = "ab";
s2 = "eidbaooo";
console.log(checkedInclusion(s1, s2)); // true


// logic
// 1. Create frequency arrays for s1 and the initial window of s2.
// 2. Use a sliding window approach to compare the frequency arrays.
// 3. If they match, return true; otherwise, slide the window and update frequencies.
// 4. Check the last window after the loop.