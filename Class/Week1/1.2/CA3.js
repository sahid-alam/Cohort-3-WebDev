// Write a function that takes a user as an input and greets them with their name and age

user = {
    name: "sahid",
    age: 19
}

function greet(user){
    console.log("Hi "+user.name+" your age is "+ user["age"]);
}

greet(user);