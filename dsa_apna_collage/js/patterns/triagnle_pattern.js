
// print triangle pattern
function triangle(n){
  for (let i=0; i<n; i++){
    let temp=""
    for (let j=0; j<i+1; j++){
      temp+= "*"
    }
    console.log(temp)
  }
}

triangle(4)
// output:
// *
// **
// ***
// ****

// print triangle pattern with numbers
function triangle(n){
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=i; j++){
      cha+=i    //print number outer loop value
    } 
    console.log(cha)
  }
}
triangle(3)
// output:
// 1
// 22
// 333



// print character triangle pattern
function triangle(n){
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=i; j++){
      cha += String.fromCharCode(64 + i);  //just change j to i same character will print in each row
    } 
    console.log(cha)
  }
}
triangle(4)
// output:
// A
// BB
// CCC
// DDDD


function triangle(n){
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=i; j++){
      cha+=j    //print number inner loop value
    } 
    console.log(cha)
  }
}
triangle(4)
// output:
// 1
// 12
// 123
// 1234


//print reverse number triangle pattern
function triangle(n){
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=i; j>0; j--){  //reverse loop for inner loop.
      cha+=j    //print number inner loop value
    } 
    console.log(cha)
  }
}
triangle(4)
// output:
// 1
// 21
// 321
// 4321


//print reverse character triangle pattern
function triangle(n){
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=i; j>0; j--){  //reverse loop for inner loop.
      cha+= String.fromCharCode(64 + j)   //just change character printing to j from i
    } 
    console.log(cha)
  }
}
triangle(4)
//output:
// A
// BA
// CBA
// DCBA



// floyd's triangle pattern
function floyd(n){
  let num=1   //global variable
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=i; j++){   //just change inner loop condition to j<=i
      cha+=num 
      num++
    } 
    console.log(cha)
  }
}
floyd(4)
// output:
// 1
// 23
// 456
// 78910


// floyd's triangle pattern with character
function floyd(n){
  let num=1  //global variable
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=i; j++){
      cha+=String.fromCharCode (64 + num)  //just change j to num in character printing.
      num++//print number outer loop value
    } 
    console.log(cha)
  }
}
floyd(4)
// output:
// A
// BC
// DEF
// GHIJ
