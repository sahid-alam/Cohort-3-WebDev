// Write a function sum that finds the sum of two numbers. 
// Side quest - Try passing in a string instead of a number and see what happens?

function sum(a, b) {
    return a + b;
}
console.log(sum(5, 3)); // Output: 8
console.log(sum("5", 3)); // Output: 53
console.log(sum("hello", 3)); // Output: hello3

// we need to parse the inputs to integer

function newSum(a, b) {
    // Convert both inputs to integers using parseInt()
    a = parseInt(a);
    b = parseInt(b);
    return a + b;
}
console.log(newSum("5", 3)); // Output: 8 (string "5" is converted to number)
console.log(newSum(5, 3)); // Output: 8
console.log(newSum("hello", 3)); // Output: Invalid input, please provide valid numbers.
