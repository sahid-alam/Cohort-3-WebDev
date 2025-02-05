
//Using middleware function to check if the user is old enough to ride the ride

const express = require("express");

const app = express();

//middleware function has access to the request and response object
//and has additional parameter next which is a function that when invoked will pass the request to the next middleware function

function isOldEnoughMidddleware(req, res, next){
    const age = req.query.age;
    if(age>=14){
        next();
    } else {
        res.json({
            msg: "Sorry, you are not of age yet !"
        })
    }
}
// if a certain middleware needs to be applied to all the routes, we can use app.use() method
// app.use(isOldEnoughMidddleware);
// remove the middleware from the individual routes
// it triggers the middleware for all the routes below it, order matters

app.get("/ride1", isOldEnoughMidddleware, function(req, res){
        res.json({
              msg: "Your are successfully riden the ride 1"
        })
})

app.get("/ride2", isOldEnoughMidddleware, function(req, res){
        res.json({
              msg: "Your are successfully riden the ride 2"
        });
});

app.listen(3000);
