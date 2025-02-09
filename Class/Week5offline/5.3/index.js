// 1. Fetch API

// .then() method   
function main(){
    fetch("http://localhost:8080/todos")
        .then(async (respones) => {
            const json = await respones.json();
            console.log(json.todos.length);
        });
}

// main();

// async/await method
async function mains(){
    const response = await fetch("http://localhost:8080/todos", {
        method: "GET",
        body: {
            username: "sahid",
            password: "pass"
        },
        headers: {
            "Authorization": "Bearer 123"
        }
    });
    const jsons = await response.json();
    console.log(jsons.todos.length);
}

// mains();

// 2. Axios

const axios = require("axios");

async function mainss(){
    const responsess = await axios.get("http://localhost:8080/todos", {
        body: {
            username: "sahid",
            password: "pass"
        }
    }, {
        headers: {
            "Authorization": "sahid pass"
        }
    });
    // axios will convert the response to json automatically, cause axios is smart 
    // return response.data;
    console.log(responsess.data.todos.length);
}
// mainss();

// example of axios post



async function post(){
    const responsess = await axios.post("https://httpdump.app/dumps/34adec41-6fbd-4e53-b8ae-3c0ea6a580cd", {
            username: "sahid",
            password: "pass",      
    }, {
        headers: {
            "Authorization": "sahid pass"
        },
    });
    // axios will convert the response to json automatically, cause axios is smart 
    // return response.data;
    console.log(responsess.data);
}
post();
// here first argument is the url, second argument is the body, third argument is the headers

// you can not send the body in the get request, but you can send the body in the post request

// in get request first argument is the url, second argument is the headers