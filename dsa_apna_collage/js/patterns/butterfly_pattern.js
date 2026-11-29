function triangle(n){
  
  //upper triangle part
  let k=2*n-2 // space logic
  for (let i=0; i<n; i++){  //outer loop
  
    //star triangle print 
    let temp=""
    for (let j=0; j<i+1; j++){
      temp+= "*"
    }
    
    //space count
    for (let j=0;j<k; j++){
      temp+= " "
    }
    k-=2  
    
    //star triangle print same above star logic
    for (let j=0; j<i+1; j++){
      temp+= "*"
    }
    console.log(temp)
  }


  //second space triangel part
  let m=0// space logic
  for (let i=0; i<n; i++){  //outer loop
  
    //star triangle print 
    let temp=""
    for (let j=0; j<n-i; j++){
      temp+= "*"
    }
    
    //space count
    for (let j=0;j<m; j++){
      temp+= " "
    }
    m+=2  
    
    //star triangle print same above star logic
    for (let j=0; j<n-i; j++){
      temp+= "*"
    }
    console.log(temp)
  }
  
  
}

triangle(4)