//6 prime number in js
function isPrime(n) {
  if (n <= 1) return false;
  // Check from 2 to n-1
  for (let i = 2; i * i < n; i++) {
    if (n % i == 0) {
      console.log("not prime number", n);
      return false;
    }
  }
  console.log("prime number", n); //7
  return true;
}
isPrime(31)

//find how many prime number 

function isPrime(n) {
  if (n == 1 || n == 0) return false;
  for (var i = 2; i * i < n; i++) {
    // if the number is divisible by i, then n is not a prime number.
    if (n % i == 0) return false;
  }
  // otherwise, n is prime number.
  return true;
}
var N = 15;
for (var i = 1; i <= N; i++) {
  if (isPrime(i)) {
    console.log(i);
  }
}


