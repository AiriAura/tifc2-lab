module.exports = function task2() {
    // Task 2: replace every 3rd number with "Fizz"
  
    for (let i = 1; i <= 105; i++) {
      if (i % 3 === 0) {
        console.log("Fizz");
      } else {
        console.log(i);
      }
    }
  }
  