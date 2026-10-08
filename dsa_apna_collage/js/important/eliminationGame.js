/**
 * @param {number} n
 * @return {number}
 */

// O(n)
var lastRemaining = function(n) {
    let arr=[];
    for (let i=1; i<=n; i++){
        arr.push(i)
    }
    
  let leftToRight = true;
  while (arr.length > 1) {
      if (leftToRight) {
          arr = arr.filter((_, i) => i % 2 === 1);
      } else {
          arr = arr.reverse().filter((_, i) => i % 2 === 1).reverse();
      }
      leftToRight = !leftToRight;
  }
  
  return arr[0];
};

console.log(lastRemaining(9));


// O(logn) optimize approach
/**
 * @param {number} n
 * @return {number}
 */
var lastRemaining = function(n) {
    let head = 1;
    let step = 1;
    let remaining = n;
    let left = true;

    while (remaining > 1) {
        // Move head if eliminating from left,
        // or from right when remaining count is odd.
        if (left || remaining % 2 === 1) {
            head += step;
        }

        remaining = Math.floor(remaining / 2);
        step *= 2;
        left = !left;
    }

    return head;
};
lastRemaining(9);