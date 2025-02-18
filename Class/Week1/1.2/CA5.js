// Write a function that takes an array of numbers as input, and returns a new array with only even values. Read about filter in JS

function evenNumber(arr){
    function even(num){
        return num%2 === 0
    }
    return arr.filter(even);
}

let numbers = [1,2,3,4,5,6,7,8,9,10];
let evenNumbers = evenNumber(numbers);

console.log(evenNumbers);