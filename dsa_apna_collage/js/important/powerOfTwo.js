/**
 * @param {number} n
 * @return {boolean}
 */
var isPowerOfTwo = function(n) {
    return n > 0 && (n & (n - 1)) === 0;
};

// Step 1: What is a Power of Two?
// A number is a power of two if it can be written as:
// 2^0 = 1
// 2^1 = 2
// 2^2 = 4
// 2^3 = 8
// 2^4 = 16
// 2^5 = 32

// Step 2: What does n - 1 do?
// Let's subtract 1 from powers of two.
// Example 8
// 8 = 1000
// 7 = 0111

// Step 3: What happens with & (Bitwise AND)?
// The AND operator compares each bit.
// Rule:
// 1 & 1 = 1
// 1 & 0 = 0
// 0 & 1 = 0
// 0 & 0 = 0