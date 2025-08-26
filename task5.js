const readlineSync = require("readline-sync");

module.exports = function task5() {
  // Task 5: ask user for number of lines

  const limit = readlineSync.questionInt("Enter the number of lines to generate: ");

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
      console.log(i);
    } else {
      console.log(output);
    }
  }
}
