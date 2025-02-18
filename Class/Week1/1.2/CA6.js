// Create a function that takes an array of objects as input,
// and returns the users whose age > 18 and are male

function solve(arr){
    let arr2 = [];
    for(let i=0; i<arr.length; i++){
        if(arr[i].age>18 && arr[i].gender ==="male") {
            arr2.push(arr[i])
        }
    }
    return arr2;
}

users = [
    { name: "Sahid", age: 19, gender: "male" },
    { name: "Priya", age: 21, gender: "female" },
    { name: "Harkirat", age: 21, gender: "male" },
    { name: "Raman", age: 15, gender: "male" }
]

console.log(solve(users));