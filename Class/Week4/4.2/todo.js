const express = require("express");
const app = express()

//route handler
app.get("/", function(req,res){
    res.send("Hello")
})


app.listen(3000) // which port