/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function(nums) {
    let n=nums.length;
    nums.sort((a,b)=>a-b)
    let ans=[];
    for(let i=0; i<n; i++){
        if(i>0 && nums[i] == nums[i-1]) continue;   // skip duplicates
        let j=i+1;
        let k= n-1;
        while(j<k){
            let sum=nums[i] + nums[j] + nums[k];  
            if(sum>0){
                k--
            }
            else if(sum<0){
                j++  
            }
            else{
                ans.push([nums[i], nums[j], nums[k]]);
                j++;
                k--
                while(j<k && nums[j] == nums[j-1]) j++;   // skip duplicates
            }
        }
    }
    return ans;
};

// 