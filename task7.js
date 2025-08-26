const readlineSync = require("readline-sync");

module.exports = function task7() {
  // Task 7: replace odd prime numbers with words from buzzWords array
  const buzzWords = ["Zap", "Pow", "Bang", "Boom", "Wham", "Kaboom"];

  const limit = readlineSync.questionInt("Enter the number of lines to generate: ");
  const results = [];

  function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  for (let i = 1; i <= limit; i++) {
    let output = "";

    // FizzBuzzWoof rules
    if (i % 3 === 0) output += "Fizz";
    if (i % 5 === 0) output += "Buzz";
    if (i % 7 === 0) output += "Woof";

    // Prime replacement (only if no FizzBuzzWoof applied)
    if (output === "" && isPrime(i) && i % 2 !== 0) {
      const index = (i % buzzWords.length); // selecciona palabra según el primo
      results.push(buzzWords[index]);
    } else if (output === "") {
      results.push(i);
    } else {
      results.push(output);
    }
  }

  console.log(results);
}
