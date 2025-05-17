// abstract class

abstract class User {
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }
    abstract greet: () => string;
    // in case of abstract class we can  give default implementation to the method
    // intereface can't have default implementation
    hello = () => { console
}}

// in abstract class we have to extend not implement
class Employee extends User {
    name: string;
    age: number;
    constructor(name: string, age: number){
        super(name, age); // this will call the constructor of the parent class
        this.name = name;
        this.age = age;
    }
    greet = () => {
        return `Hello, my name is ${this.name} and I am ${this.age} years old.`;
    }
}



// Types - let you agreegate different data together

interface user {
    name: string;
    age: number;
}

// in types we have to give an equal sign 
type user2 = {
    name: string;
    age: number;    
}

function isLegal2 (user: user2): boolean {
    return user.age >= 18
}

// you can implement an interface in a class but you can't implement a type in a class
// but types let you do unions and intersections

type Employee2 = {
  name: string;
  startDate: Date;
};

type Manager2 = {
  name: string;
  department: string;
};

// intersection types, it will combine the two types , you neeed to have all the properties of both types
type TeamLead = Employee2 & Manager2;

const teamLead: TeamLead = {
  name: "harkirat",
  startDate: new Date(),
  department: "Software developer"
};


type goodUser = {
    name: string;
    gift: string;
}

type bandUser = {
    name: string;
    ip: String;
}

// this is called union type, it will take either of the two types or both
type userrrrr = goodUser | bandUser; 

const user1: userrrrr = {
    name: "harkirat",
    gift: "car",
    ip: "fagfds"
};


/// / interfaces vs types
// Create two types called User and Admin,
// Create a function that takes either a user or an admin as an input, and returns a string saying "Welcome, [name]"

interface Admin {
    name: string;
    permissions: string;
}

interface Userrrrr {
    name: string;
    age: number;
}

type userOrAdmin = Userrrrr | Admin;

function greett( user: userOrAdmin): string  {
    // here we cann't call user.age because it is not present in the admin interface
    return `Welcome, ${user.name}`;
}

greett({name: "harkirat", age: 18});




/// array in ts

// it is a number array
function getMax( num: number[] ) {
    let  maxVal = -10000000000000;

    for ( let i =0; i<num.length; i++) {
        if (num[i] > maxVal) {
            maxVal = num[i]
        }
    }
    return maxVal
}

let max = getMax([1,2,3,4,5,6,54,42,65,47,7,346,5])
console.log(max)


interface adressType {
    city: string;
    country: string;
    pincode: number;
}

interface userType {
    name: string;
    age: number;
    address: adressType[];
    // here we are using the  array of address type
    // now when implementiong the user object we have to give an array of address,not just a single address or object
}

let thistypeofuser: userType = {
    name: "harkirat",
    age: 18,
    address: [
        {
            city: "New York",
            country: "USA",
            pincode: 10001
        },
        {
            city: "Los Angeles",
            country: "USA",
            pincode: 90001
        }
    ]
}

function legalCount(user: userType[]): {count:number, ans:string[]} {
    let count = 0;
    let ans = [];
    for ( let i = 0; i< user.length; i++){
        if (user[i].age >= 18) {
            count++;
            ans.push(user[i].name);
        }
    }
    return { count, ans };
}

let userList: userType[] = [
    {
        name: "John",
        age: 18,
        address: [
            {
                city: "New York",
                country: "USA",
                pincode: 10001
            }
        ]
    },
    {
        name: "Jane",
        age: 17,
        address: [
            {
                city: "Los Angeles",
                country: "USA",
                pincode: 90001
            }
        ]
    }
];

console.log(legalCount(userList))