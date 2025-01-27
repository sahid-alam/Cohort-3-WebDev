// creating an http server
// express
// node default library => no
// so, frist install it!

// now

const express = require("express");

//two lines always write
const app = express(); //1. write always

function sum (n){
    let ans = 0;
    for (let i =0 ; i<=n ; i++){
        ans = ans + i;
    }
    return ans;
}

app.get("/", function(req, res){
    const n = req.query.n;
    const ans = sum(n);
    res.send("Hi there, your ans is" + ans );
})

app.listen(3000); //2. write always