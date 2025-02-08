const express = require("express");

const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors()); // now all the routes can be accessed from any domain
// to allow only specific domain to access the routes
// app.use(cors({  origin: "http://localhost:3000" })); // only this domain can access the routes

// to host frontend and backend on the same domain
// remove the cors() middleware
// app.get("/", function(req, res){
//     res.sendFile(__dirname + "/public/index.html");})
// res.sendFile needs the absolute path of the file, so we are using __dirname to get the absolute path of the file
// __dirname is a global object in nodejs which gives the absolute path of the file


app.post("/sum", function(req, res){
    console.log(req.name);
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    res.json({
        Answer: a + b
    })

})

app.listen(3000);