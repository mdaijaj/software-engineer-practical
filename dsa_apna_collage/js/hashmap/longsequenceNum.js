var longestConsecutive = function(nums) {

    let freq = {};

    // Store unique numbers
    for (let num of nums) {
        freq[num] = 1;
    }

    let keys = Object.keys(freq);
    let maxCount = 0;

    for (let key of keys) {

        let num = Number(key);

        // Start only if previous number does not exist
        if (!freq[num - 1]) {

            let count = 1;

            while (freq[num + count]) {
                count++;
            }

            maxCount = Math.max(maxCount, count);
        }
    }

    return maxCount;
};