// Write a function called canVote that returns true or false if the age of a user is > 18

function canVote(age){
    if( age > 18 ) {
        return true;
    } else {
        return false
    }
}
let age = 20
let ans = canVote(age);
console.log("age is : ",age)
console.log(ans)

age = 15
ans = canVote(age)
console.log("age is : ",age)
console.log(ans)
