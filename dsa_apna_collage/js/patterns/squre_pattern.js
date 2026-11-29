// number and star printing
function squere(n){
  for (let i=1; i<=n; i++){
    let str=""
    for (let j=1; j<=n; j++){
    //   str+= "* "  //if print only * then change j to "*"
      str+=j + " " 
    }
    console.log(str)
  }
}
// output:
// 1 2 3 
// 1 2 3 
// 1 2 3 


// charactor printing
function squere(n){
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=n; j++){
      cha += String.fromCharCode(64 + j) + " ";
    } 
    console.log(cha)
  }
}
squere(5)
// output:
// A B C
// A B C
// A B C




// continuous number printing
function squere(n){
  let num=1    //global variable
  for (let i=1; i<=n; i++){

    let temp=""
    for (let j=1; j<=n; j++){
      temp+=num + " "
      num++
    }
    console.log(temp)
  }
}
squere(3)
// output:
// 1 2 3 
// 4 5 6 
// 7 8 9


// continuous charactor printing
function squere(n){
  let count=1   //global variable
  for (let i=1; i<=n; i++){
    let cha=""
    for (let j=1; j<=n; j++){
      cha += String.fromCharCode(64 + count) + " ";   //change j to count variable
      count++   //incrementing the count to get next charactor
    } 
    console.log(cha)
  }
}
squere(3)
// output:
// A B C 
// D E F 
// G H I


