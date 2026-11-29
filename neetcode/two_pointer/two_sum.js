class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    
    twoSum(numbers, target) {
        let start=0
        let end= numbers.length-1;
        while(start<end){
            let sum=numbers[start] + numbers[end]
            if(sum == target){
                return [start + 1, end + 1] 
            }
            else  if(sum < target){
                start++
            }
            else{
                end--
            }
        }
    }
}

// two pointer approach is add sum right and left same binary search approach.
