// type inferencing 
let x = 1;
console.log(x)

// explicitely defining
let y:number = 2;
// y = "harkirat"
console.log(y)

// to run it install ts compiler => npm tsc -b

// type in ts :  number, string, any
let z : any = 1
z = "string"
z = true
z = 0.463

// argument explicitely given strin gtype otherwise will have any type
function greet(firstName: string){
    console.log("hello",firstName)
}
greet("Anas")

// Write a function that calculates the sum of two functions
function sum(a:number, b:number){
    return a + b
}
console.log(sum(1,3))
// here   we are getting return type implicitely

//here we explicitely set the return type to boolean
function isLegal(age: number): boolean{
    if(age>18){
        return true
    } else {
        return false
    }
}
console.log(isLegal(8))

// Create a function that takes another function as input, and runs it after 1 second.
function delayedCall(fn: () => void){ // inside ( arguments ) => here this is the return type f
    setTimeout(fn,1000)
}

delayedCall(function(){
    console.log("hello")
})

// The TARGET option in a tsconfig.json file specifies the ECMAScript target version to which the TypeScript compiler will compile
//  the TypeScript code.

// rootDir : Where should the compiler look for `.ts` files. Good practise is for this to be the `src` folder
// outDir : Where should the compiler look for spit out the .js files.

// noImplicitAny : if false will convert implcitely if true will not convert implicitely

// removeComments : Weather or not to include comments in the final `js` file