function triangle(n){
  // top * tringle printing
  for (let i=0; i<n; i++){  //outer loop for rows
    let cha=""
    
    //inner loop for j<=n-i-1 for space and * printing.
    for (let j=0; j<n-i-1; j++){  
        cha+= " "
    }
    cha+="*"

    if(i!==0){  //extra * thats why we use i!==0

    //inner loop for j<=2*i-1 for space and * printing in middle of star.
      for (let j=0; j<2*i-1; j++){
        cha+= " "//haracter will print in each row
      }
      cha+="*"

    }
    console.log(cha)
  }


    // buttom * triangle printing
  for (let i=0; i<n-1; i++){
    // space and * printing in bottom triangle.
    let cha=""
    for (let j=0; j<i+1; j++){
        cha+= " "
    }
    cha+="*"
    
     if(i!==n-2){ //extra * thats why we use n-2

       // space and * printing in middle of star.
      for (let j=0; j<2*(n-i)-5; j++){
        cha+= " "//haracter will print in each row
      }
      cha+="*"
    }
    console.log(cha)
  }
}
triangle(4)

// output:
//    *
//   * *
//  *   *
// *     *
// *     *
//  *   *
//   * *
//    *
