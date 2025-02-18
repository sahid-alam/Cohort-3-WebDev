// Write a function that takes a new object as input which has name , age  and gender and greets the user with their gender (Hi Mr/Mrs/Others harkirat, your age is 21)
// Also tell the user if they are legal to vote or not

function greet(user){
    let title;
    if (user.gender === "male") {
        title = "Mr. ";
    } else if (user.gender === "female") {
        title = "Mrs. ";
    } else {
        title = "Mx. ";
    }
    let votingStatus = user.age >= 18 ? " You are legal to vote." : "You are not legal to vote yet." // using ternary operator
    console.log("Hi "+ title +user.name+" your age is "+ user["age"] +votingStatus);
}

user = {
    name: "Sahid",
    age: 19,
    gender: "male"
}

greet(user);