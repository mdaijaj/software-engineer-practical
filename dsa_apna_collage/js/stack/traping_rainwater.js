/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function(height) {
    // better approach
    let n= height.length;
    let lmax=[];
    let rmax=[];
    lmax[0]= height[0];
    rmax[n-1]= height[n-1];
    let ans=0;

    // 1. max water level from left to right
    for(let i=1; i<n; i++){
        lmax[i]= Math.max(lmax[i-1], height[i])
    }

    // 2. max water level from right to left
    for (let i=n-2; i>=0; i--){
        rmax[i]= Math.max(rmax[i+1], height[i]); 
    }

    // 3. calculate the water trapped
    for (let i=0; i<n; i++){
        ans+= Math.min(lmax[i], rmax[i]) - height[i];
    }

    return ans;
};

trap([0,1,0,2,1,0,1,3,2,1,2,1])


