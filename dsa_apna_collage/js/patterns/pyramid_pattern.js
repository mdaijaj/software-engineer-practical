function pyramid_pattern(n){
  for (let i=0; i<n; i++){   //outer loop for rows
    let cha=""
    //inner loop for j<=n-i-1 for space printing.
    for (let j=0; j<n-i-1; j++){  
        cha+= " "
    }

    //inner loop for j<=i+1 for number printing.
    for (let j=1; j<i+1; j++){  
        cha+= j                 //haracter will print in each row
    }

    //inner loop for j=i-1; j>0; j-- for number printing in reverse order.
    for (let j=i-1; j>0; j--){ 
      cha+= j
    }
  
    console.log(cha)
  }
}
pyramid_pattern(4)

// output:
//    1
//   121
//  12321
// 1234321