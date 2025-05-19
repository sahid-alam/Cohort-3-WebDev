// enum - is a special type in TypeScript that allows you to define a set of named constants.
// Enums are a way to give more friendly names to sets of numeric values.

enum Direction {
    Up,
    Down,
    Left,
    Right
}

function doSomething(keyPressed: Direction) {
	// do something.
}

doSomething(Direction.Up)
console.log(Direction.Up) // 0
console.log(Direction.Down) // 1
console.log(Direction.Left) // 2

// Enums can also be defined with string values
enum Direction2 {
    Up = 1,
    Down, // becomes 2 by default
    Left, // becomes 3
    Right // becomes 4
}

function doSomething2(keyPressed: Direction2) {
	// do something.
}
doSomething2(Direction2.Down)
console.log(Direction2.Down) // 2

enum Direction3 {
    Up = "UP",
    Down = "Down",
    Left = "Left",
    Right = 'Right'
}

function doSomething3(keyPressed: Direction3) {
	// do something.
}

doSomething3(Direction3.Down)
console.log(Direction3.Down) // "Down"


// Common usecase in express

// enum ResponseStatus {
//     Success = 200,
//     NotFound = 404,
//     Error = 500
// }

// app.get("/', (req, res) => {
//     if (!req.query.userId) {
// 			res.status(ResponseStatus.Error).json({})
//     }
//     // and so on...
// 		res.status(ResponseStatus.Success).json({});
// })



// Generics - Generics are a way to create reusable components that can work with any data type.
// Generics are a language independent concept (exist in C++ as well)

// you have a function that needs to return the first element of an array. Array can be of type either string or integer.
function getFirstElement(arr: (string | number)[]) {
    return arr[0];
}
const el = getFirstElement([1, 2, 3]);
console.log(el); // 1

// User can send different types of values in inputs, without any type errors

const el2 = getFirstElement([1, 2, '3']);
console.log(el2); // 1

// Typescript isn’t able to infer the right type of the return type
const el3 = getFirstElement(["harkiratSingh", "ramanSingh"]);
// console.log(el3.toLowerCase()) // Error: Property 'toLowerCase' does not exist on type 'string | number'.


// Generics enable you to create components that work with any data type while still providing compile-time type safety.
function identity<T>(arg: T): T {
    return arg;
}
let output1 = identity<string>("myString");
console.log(output1); // myString
let output2 = identity<number>(100);
console.log(output2); // 100

// Solution to original problem
function getFirstElement2<T>(arr: T[]) {
    return arr[0];
}
// const element = getFirstElement2<string>(["harkiratSingh", 2]); // error: Type 'number' is not assignable to type 'string'.
// now i can not add any other type to the array except string


const element2 = getFirstElement2(["harkiratSingh", "ramanSingh"]); // can only add string
console.log(element2.toLowerCase())