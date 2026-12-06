
    function maxArea(heights) {
        let left=0;
        let right= heights.length-1;
        let maxWater=0;

        while(left<right){
            let width= right-left;
            let waterHeight= Math.min(heights[left], heights[right]);
            let currentWater= width * waterHeight;
            maxWater= Math.max(maxWater, currentWater);
            heights[left] < heights[right] ? left++ : right--; // Move the pointer with the smaller height to try and find a taller line
        }

        return maxWater;
    }

maxArea([1,8,6,2,5,4,8,3,7]); // 49

