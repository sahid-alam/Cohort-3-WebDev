// interfaces

// How can you assign types to objects

function greetWithName ( user : {
    name: string,
    age: number
}) {
    console.log("Hello " + user.name)
}

greetWithName({
    name: "Sahid",
    age: 20
})

// automatically infered the types
let user = {
    name: "dahid",
    age: 89
}

let user2 : {
    name: string,
    age: number,
    address: {
        streetName: string,
        country: string
    }
} = {
    name: "sahid",
    age: 78,
    address: {
        streetName: "road",
        country: "india"
    }
}

// how to get rid of this type repeating logic in the fn we hv to specify and the object also we hv to specify

interface UserType {
    name: string,
    age: number,
    lastName: string
}

function info( user : UserType){

}

let userInfo : UserType = {
    name: "sahid",
    age: 20,
    lastName: "Alam"
}
// now don't write the usertype multiple times

// types

