// print inverted triangle pattern with numbers
function triangle(n){
  for (let i=0; i<n; i++){
    let cha=""
    for (let j=0; j<i; j++){  //j<=i for space printing
        cha+= " "
    }
    for (let j=0; j<n-i; j++){  //j<=n-i for number printing
        cha+= i+1  //print number outer loop value for same number in each row
    }
  
    console.log(cha)
  }
}
triangle(4)
// output:
// 1111
//  222
//   33
//    4


// print inverted triangle pattern with characters
function triangle(n){
  for (let i=0; i<n; i++){
    let cha=""
    for (let j=0; j<i; j++){
        cha+= " "
    }
    for (let j=0; j<n-i; j++){
        cha+= String.fromCharCode( 64 + i+1)  //just change j to i+1 same character will print in each row
    }
  
    console.log(cha)
  }
}
triangle(4)
// output:
// AAAA
//  BBB
//   CC
//    D