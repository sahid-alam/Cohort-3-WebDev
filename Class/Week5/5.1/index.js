const express = require("express");
const app = express();

app.get("/add", function(req, res) {
    // const {a, b} = req.query;
    const a = parseInt(req.query.a);
    const b = parseInt(req.query.b);
    // here a and b are strings, so we need to convert them to numbers
    // why are they strings? because they are coming from the URL
    // and everything in the URL is a string
    // so we need to convert them to numbers
    res.json({
        "answer": a + b
    })
})

app.get("/multiply/:a/:b", function(req, res) {
    const a = req.params.a;
    const b = req.params.b;
    res.json({
        ans: a * b
    })
})

app.get("/divide", function(req, res) {
    const a = req.query.a;
    const b = req.query.b;
    res.json({
        ans: a / b
    })
})

app.get("/subtract", function(req, res) {
    const a = req.query.a;
    const b = req.query.b;
    res.json({
        ans: a - b
    })
})

app.listen(3000);

