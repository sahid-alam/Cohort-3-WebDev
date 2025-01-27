const express = require("express");

const app = express();

// array of objects
var users = [{
    name: "sahid",
    kidneys: [{
        healthy: false
    },{
        healthy: true
    }]
}]

//to make body for req.body in post req, later will be using middleware
app.use(express.json());

// when using get request, we use query parameters for input
app.get("/", function(req, res){
    //how many kidneys they have and their health
    const johnKidneys = users[0].kidneys;
    const noOfKidneys = johnKidneys.length;
    //filter
    let noOfHealthyKidneys = 0;
    for ( let i = 0; i<johnKidneys.length; i++){
        if(johnKidneys[i].healthy){
            noOfHealthyKidneys = noOfHealthyKidneys + 1;
        }
    }
    const noOfUnhealthyKidneys = noOfKidneys - noOfHealthyKidneys;

    res.json({
        noOfKidneys,
        noOfHealthyKidneys,
        noOfUnhealthyKidneys
    })
})

// for post request for input, you send data to the body 
app.post("/", function(req, res){
    const isHealthy = req.body.isHealthy;
    users[0].kidneys.push({
        healthy: isHealthy
    })
    res.json({
        msg: "Done!"
    })
})

// put req,
app.put("/", function(req, res){
    
    if(isThereAtleatOneUnhealthyKidney()){
        for ( let i=0; i<users[0].kidneys.length; i++){
            users[0].kidneys[i].healthy = true;
        }
        res.json({});
    } else {
        // res.sendStatus(411);
        //or
        res.status(411).json({
            msg : "you have no bad kidneys"
        })
    } 
})

// delete req, removing all the unhealthy kidneys
app.delete("/", function(req, res){
    //if there are no unhealthy kidneys to delete,
    // you should return a 411(wrong input) error status
    if(isThereAtleatOneUnhealthyKidney()){
        // can use filter or else
        const newKidneys = [];
        for( let i = 0 ; i<users[0].kidneys.length; i++){
            if(users[0].kidneys[i].healthy){
                newKidneys.push({
                    healthy: true
                })
            }
        }
        users[0].kidneys = newKidneys;
        res.json({
            "msg": "deleted!"
        })
    } else {
        // res.sendStatus(411);
        //or
        res.status(411).json({
            msg : "you have no bad kidneys"
        })
    } 
})

function isThereAtleatOneUnhealthyKidney(){
    let atleatOneUnhealthyKidney = false;
    for( let i=0; i<users[0].kidneys.length; i++){
        if(!users[0].kidneys[i].healthy){
            atleatOneUnhealthyKidney = true;
        }
    }
    return atleatOneUnhealthyKidney;
}
app.listen(3001);
