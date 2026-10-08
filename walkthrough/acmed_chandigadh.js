// You are given an integer array arr[]. Your task is to find the smallest positive number missing from the array.
// Note: Positive number starts from 1. The array can have negative integers too.
// Examples:
// Input: arr[] = [2, -3, 4, 1, 1, 7]
// Output: 3
// Explanation: Smallest positive missing number is 3.

    let arr = [2, -3, 4, 1, 1, 7]
    
    function smallestPositive(arr){
        let result=arr.sort()
        console.log(result)
        let counter=0   
        for (var i=0; i<result.length; i++){
            counter+=1  
            if(!result.includes(counter)){  
                return counter      
            }
        }
    }
    console.log(smallestPositive(arr))




    // hwo to work jwt refresh token and access token
    // what is refresh token if 10 am login and 1 expiry time then 11:00 activeliy working what will be happend
    // elastic search            
    