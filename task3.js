module.exports = function task3() {
  // Task 3: replace multiples of 3 with "Fizz", 5 with "Buzz", and both with "FizzBuzz"

  for (let i = 1; i <= 105; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}
