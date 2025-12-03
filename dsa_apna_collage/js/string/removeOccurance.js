function removeOccurrence(str, target) {
  while (str.includes(target)) {
    str = str.replace(target, "");
  }
  return str;
}

console.log(removeOccurrence("daabcbaabcbc", "abc")); // Output: "dab"
