
var largestRectangleArea = function(heights) {
    let n = heights.length;
    let stack = [];
    let right = new Array(n);
    let left = new Array(n);
    let ans = 0;

    // Nearest smaller element on the right
    for (let i = n - 1; i >= 0; i--) {
        while (
            stack.length > 0 &&
            heights[stack[stack.length - 1]] >= heights[i]
        ) {
            stack.pop();
        }

        right[i] = stack.length === 0
            ? n
            : stack[stack.length - 1];

        stack.push(i);
    }

    // Reset stack
    stack = [];

    // Nearest smaller element on the left
    for (let i = 0; i < n; i++) {
        while (
            stack.length > 0 &&
            heights[stack[stack.length - 1]] >= heights[i]
        ) {
            stack.pop();
        }

        left[i] = stack.length === 0
            ? -1
            : stack[stack.length - 1];

        stack.push(i);
    }

    // Calculate maximum area
    for (let i = 0; i < n; i++) {
        let width = right[i] - left[i] - 1;
        let area = heights[i] * width;
        ans = Math.max(ans, area);
    }

    return ans;
};

console.log(largestRectangleArea([2,1,5,6,2,3])); // 10
