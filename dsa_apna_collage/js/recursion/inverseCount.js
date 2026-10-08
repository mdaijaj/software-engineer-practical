function mergeSort(arr, start, end){
    if(start<end){
        let mid= Math.floor(start+ (end-start)/2);
        let leftCount= mergeSort(arr, start, mid)
        let rightCount= mergeSort(arr, mid+1, end)
        let invCount= merge(arr, start, mid, end)
        return invCount + leftCount + rightCount; 
    }
    return 0;
}

function merge(arr, start,mid, end){
    let temp=[];
    let i=start
    let j=mid+1;
    let invCount=0;
    while(i <= mid && j <= end){
        if(arr[i] <= arr[j]){
            temp.push(arr[i])
            i++
        }else{
            temp.push(arr[j])
            j++
            invCount+= (mid - i + 1)
        }
    }
    
    //left
    while(i<=mid){
        temp.push(arr[i])
        i++
    }
    // right
    while(j<=end){
        temp.push(arr[j])
        j++
    }
    
    //move to temp in original array.
    for(let idx=0; idx<temp.length; idx++){
        arr[idx+start]=temp[idx]
    }
    return invCount;
}

let arr=[6,3,5,2,7]
let start=0;
let end=arr.length-1;
console.log(mergeSort(arr, start, end))
