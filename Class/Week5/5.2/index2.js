// commonly used middlewares
// express.json() - to parse the incoming request with JSON payloads

const express = require("express");

const app = express();

app.use(express.json());
// why we are calling express.json() middleware?
// because when you call the express.json() funtion, it will call another function which will parse the incoming request with JSON payloads
// like let middleware = express.json();
// or
// can use/require the library body-parser to parse the incoming request with JSON payloads


app.post("/sum", function(req, res){
    // if we don't use express.json() middleware, then the body will be undefined (req.body will be undefined)
    // in express if you want to send json data, you first parse it to json and then send it ( converted into js object )
    console.log(req.body);
    const a = parseInt(req.body.a);
    const b = parseInt(req.body.b);

    res.json({
        msg: a + b
    });
});

app.listen(4000);


/* 
// in postman body
{
     "a": 1, "b": 2 
}
*/