function fizzBuzz() {
  for (let i = 1; (i = 100); i++) {
    if (i % 3 === 0) {
      return "Fizz";
    }
    if (i % 5 === 0) {
      return "Buzz";
    } else {
      return "FizzBuzz";
    }
  }
}

fizzBuzz();
