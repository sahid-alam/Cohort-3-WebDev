const express = require("express");
const app = express();

let requestCounter = 0;

function requestIncreaser(req, res, next){
    requestCounter++;
    req.name = "JOhn";
    console.log(`Request number: ${requestCounter}`);
    next();
}

function sum(req, res) {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    console.log(req.name);
    res.json({
        ans: a + b
    })
}

function multiply (req, res) {
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);

    res.json({
        ans: a * b
    })
}

app.use(requestIncreaser);

// app.get("/sum", requestIncreaser, sum);

//here we are using the middleware function requestIncreaser for the route /sum
//but if we use app.use(requestIncreaser) then it will be applied to all the routes

app.get("/sum", sum);
app.get("/multiply", multiply);
app.get("/admin", function(req, res){
    res.json({
        msg: "Total no. of requests: " + requestCounter
    })
})

app.listen(3000);