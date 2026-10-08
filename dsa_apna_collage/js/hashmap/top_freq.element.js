var topKFrequent = function (nums, k) {
  let freq = {};
  let result = [];

  // Count frequency
  for (let num of nums) {
    if (freq[num]) {
      freq[num]++;
    } else {
      freq[num] = 1;
    }
  }

  let keys = Object.keys(freq);
  while (result.length < k) {
    let maxKey = keys[0];
    for (let i = 1; i < keys.length; i++) {
      if (freq[keys[i]] > freq[maxKey]) {
        maxKey = keys[i];
      }
    }
    result.push(Number(maxKey));
    // Remove it so we can find the next one
    delete freq[maxKey];
    keys = Object.keys(freq);
  }
  return result;
};


// algo:-
// 1. count frequency each number.
// 2. iterate till result.length is less than k.
// 3. take maxKey and iterate on keys and check which has max frequency find. 
// 4. after iteration push maxKey and delete maxKey from freq and update keys.