function topKFrequent(nums, k) {

  let obj={}
  for (let item of nums){  
    if(obj[item]){
      obj[item]+=1
    }else{
      obj[item]=1
    }
  }
  let sorted = Object.entries(obj).sort((a, b) => b[1] - a[1]);
  let result= sorted.slice(0, k).map((item)=> parseInt(item[0]))
  return result;
}
let nums =[1,2,2,3,3,3], k = 1;
console.log(topKFrequent(nums, k))

// algo;-
// character counting, sorting, slicing, mapping
