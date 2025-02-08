// Create a middleware that counts total number of requests sent to a server. Also create an endpoint that exposes it

const express =  require("express");

const app = express();

let requestCounter = 0 ;

// middleware function to count the total number of requests
function counter(req, res, next){
    requestCounter++;
    console.log(`Total number of requests: ${requestCounter}`);
    next();
}

// endpoint that exposes the total number of requests
app.get("/admin", function(req, res){
    res.json({
        msg: "Total number of requests till now : " + requestCounter
    })
})

app.use(counter);

// endpoint that exposes the server
app.get("/server", function(req, res){
    res.json({
        msg: "Welcome to the server"
    })
});
app.listen(3500);