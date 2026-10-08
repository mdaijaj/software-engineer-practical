    /**
     * @param {number[]} arr
     * @return {number[][]}
     */


    function getPerms(arr, idx, ans){

        if(idx == arr.length){  //basecase
            ans.push([...arr])
            return;
        }

        for(let i=idx; i<arr.length; i++){

            //backtracking swapping
            let temp=arr[idx] 
            arr[idx]=arr[i]
            arr[i]= temp;

            getPerms(arr, idx+1, ans)

            //backtracking swapping
            let temp2=arr[idx] 
            arr[idx]=arr[i]
            arr[i]= temp2;
        }
    }

        
    var permute = function(arr) {
        getPerms(arr, 0, ans=[]);
        return ans;
    };