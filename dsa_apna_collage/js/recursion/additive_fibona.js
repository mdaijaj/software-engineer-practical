var isAdditiveNumber = function(num) {

    function recursion(index, first, second, count) {

        // Reached the end
        if (index === num.length) {
            return count >= 3;
        }

        // Try different lengths for current number
        for (let end = index + 1; end <= num.length; end++) {

            let part = num.substring(index, end);
            console.log(part)
            // Leading zero is not allowed
            if (part.length > 1 && part[0] === "0") {
                break;
            }

            let current = Number(part);
            // First number
            if (count === 0) {
                if (recursion(end, current, null, 1)) {
                    return true;
                }
            }

            // Second number
            else if (count === 1) {
                if (recursion(end, first, current, 2)) {
                    return true;
                }
            }

            // Third and onwards
            else {
                let sum = first + second;
                // Current number must equal sum
                if (current !== sum) {
                    continue;
                }
                // Move forward
                if (recursion( end,second,current,count + 1)) {
                    return true;
                }
            }
        }
        return false;
    }
    return recursion(0, null, null, 0);
};

let n="12358"
console.log(isAdditiveNumber(n))