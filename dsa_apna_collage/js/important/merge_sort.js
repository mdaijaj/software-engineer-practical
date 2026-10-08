


// merge step
function merge(arr, start, mid, end){
    let temp=[];
    let i=start
    let j=mid+1;
    while(i <= mid && j <= end){
        if(arr[i] <= arr[j]){
            temp.push(arr[i])
            i++
        }else{
            temp.push(arr[j])
            j++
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
    
}

// divided step
function mergeSort(arr, start, end){
    if(start<end){
        let mid = Math.floor(start + (end - start) / 2);        
        //left
        mergeSort(arr, start, mid)
        mergeSort(arr, mid+1, end)
        merge(arr, start,mid, end)
        return;
    }
}

let arr=[12,31,35,8,32,17];
let start=0;
let end=arr.length-1;
mergeSort(arr, start, end)
console.log(arr);