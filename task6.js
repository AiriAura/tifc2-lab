const readlineSync = require("readline-sync");

module.exports = function task6() {
  // Task 6: store the generated sequence in an array

  const limit = readlineSync.questionInt("Enter the number of lines to generate: ");
  const results = []; // aquí guardamos toda la secuencia

  for (let i = 1; i <= limit; i++) {
    let output = "";

    if (i % 3 === 0) {
      output += "Fizz";
    }
    if (i % 5 === 0) {
      output += "Buzz";
    }
    if (i % 7 === 0) {
      output += "Woof";
    }

    if (output === "") {
      results.push(i);
    } else {
      results.push(output);
    }
  }

  // mostramos la lista completa
  console.log(results);
}
