/**
 * Checks if a given number is prime.
 * 
 * @param {number} n - The number to check.
 * @returns {boolean} True if the number is prime, false otherwise.
 */
// const n = parselnt();
const n = parseInt(Process.argv[2]);
function isPrime(num) {
    // if (num <= 1) return false;

       for (let i = 2; i < num; i++) {
           if (num % i === 0) {
               return false;
           }
       }
       return true;
}

if (isPrime(n)) {
    console.log("Prime number");
} else {
    console.log(" Not Prime number");
}

module.exports = isPrime;
