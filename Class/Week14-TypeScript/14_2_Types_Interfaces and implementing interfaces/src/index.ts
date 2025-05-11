// interfaces are used to define the structure of an object

interface Address {
    city: string;
    country?: string; // to make a specific key optional use ? after the key
    pincode: number;
    // so we can change the adress here and it will be reflected in the user and office object
}

interface User {
    name: string;
    specific_name: "Doe" | "Smith";  // here only these two names can be used
    age: number; 
    address: Address; // here we are using the address object
    /*
    address: {
        city: string;
        country: string;
        pincode: number;
     };
     */
}

interface Office {
    name: string;
    // here we are repeating the address object, 
    /*
    address: {
        city: string;
        country: string;
        pincode: number;
     };
     */
    address: Address; 
    // here we are using the address object
}

// let user: User = {
//     name: "John",
//     specific_name: "Doe",
//     age: 18,  
//     address: {
//         city: "New York",
//         // country: "USA", /* this is optional so it can be omitted */
//         pincode: 10001
//     }
// };

function isLegal (user: User): boolean {
    if (user.age >= 18) {
        return true;
    } else {
        return false;
    }
}

// isLegal(user) ? console.log("User is legal") : console.log("User is not legal")

// interefaces hace another special property, you can implement them in a class

interface People {
    name: string;
    name2?: string;
    age: number;
    isLegal(): boolean;
    // greet: (phrase: string) => string; // in arrow function
    // greet2(): string;  // in normal funciton syntax
}

// class Person implements People
let name3: string = "John";
let Person : People = {
    name: "John",
    age: 3,
    // name2: this.name3, ,, it will give an error because this is not a class, 
    // greet(phrase: string) {
        // return `${phrase} ${this.name}`;   
// Why here we can use this.name? 
// because we are in the same scope, 
// but why not in the above line? 
// because we are in the global scope meaning we are not in the class scope meaning we are not in the class .
    // }
    isLegal(){
        return this.age >= 18
    }
}
// console.log(Person.greet("Hello"))  

// whenever you make a new inntance of a class, the constructor will be called

class Manager implements People {
// you have to define what are the primitive that manger has (they willl attached to the class means we can perform this.name etc)
    name: string;
    age: number;
    // can add extra properties to the class
    number: string
    constructor(name: string, age: number){
        this.name = name;
        this.age = age; 
        this.number = "1234567890";
    }
    isLegal(){
        return this.age >= 18
        }
}
  


let userM = new Manager("Anas", 20)
console.log(userM.name); // this will print the name of the user
console.log(userM.age); // this will print the age of the user
console.log(userM.isLegal()) 

// extend means we are inheriting the properties of the parent class
// here we are using the shape class in the circle class
class shape {
    constructor(public color: string) {
    }
}

class circle extends shape {
    constructor(public radius: number, public color: string) {  // shorthand using public, this will create a property in the class
        super(color); // this will call the constructor of the parent class
    }
}
// here we are using the shape class in the circle class
let c = new circle(5, "red");
console.log(c.color); // this will print the color of the circle
console.log(c.radius); // this will print the radius of the circle 