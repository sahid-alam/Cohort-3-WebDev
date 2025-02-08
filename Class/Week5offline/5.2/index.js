// arrow function

function sum(a,b){
    return a + b;
}

const sumA = (a,b) => {
    return a + b;
}

const ans = sum (1, 2);
console.log(ans);

// MAP

// given a array, give me back a new array in which every value is multiplied by 2
// input: [1,2,3,4,5]
// output: [2,4,6,8,10]

const input = [1,2,3,4,5];

//solution 1
const newArray = [];
for(let i = 0; i< input.length; i++){
    newArray.push(input[i]*2);
}
console.log(newArray);

//solution 2
const answer = input.map(transform = (element) =>{
    return element * 2;
});

console.log(answer);

// assignment
// create a map function to that takes 2 inputs, an array and a transformation callback function and transform the array into a new one using transformation function

// FILTER
// Give an input array, filter out all the even numbers
// input: [1,2,3,4,5]
// output: [2,4]

const array = [1,2,3,4,5];

//solution 1
const newArr = [];
for(let i=0; i<array.length; i++){
    if (array[i]%2 == 0){
        newArr.push(array[i]);
    }
}
console.log(newArr);

//solution 2
function filterLogic(n){
    if(n%2 == 0){
        return true;
    } else {
        return false;
    }
}
const anss = array.filter(filterLogic);
console.log(anss);

// .startsWith
// is a string method that checks if a string starts with a given string
// sahid.startsWith('s') will return true

// .endsWith
// is a string method that checks if a string ends with a given string
// sahid.endsWith('d') will return true