module.exports = function task4() {
  // Task 4: add "Woof" for multiples of 7, keep FizzBuzzWoof order

  for (let i = 1; i <= 105; i++) {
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
