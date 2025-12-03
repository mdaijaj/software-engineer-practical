function isPalindrome(str) {
  let start = 0;
  let end = str.length - 1;

  while (start < end) {
    if (!isAlphanum(str[start])) {
      start++;
      continue;
    }
    if (!isAlphanum(str[end])) {
      end--;
      continue;
    }
    if (str[start].toLowerCase() !== str[end].toLowerCase()) {
      return false;
    }

    start++;
    end--;
  }
  return true;
}

function isAlphanum(char) {
  // Regex: matches single alphanumeric characters (0-9, a-z, A-Z)
  return /^[a-z0-9]$/i.test(char);
}

// Test cases
console.log(isPalindrome("Ac3?e3c&a")); // true
console.log(isPalindrome("racecar")); // true
console.log(isPalindrome("hello")); // false
