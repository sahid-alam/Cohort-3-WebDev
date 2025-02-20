const express = require('express')

//importing data models
const{UserModel, TodosModel} = require("./db");

const JWT = require('jsonwebtoken');
const JWT_SECRET = "s3cret"

const { default: mongoose } = require('mongoose');


// have to connect our data base first
// figure out how to make it await, cause after connection establish then start the  http server
mongoose.connect("mongodb+srv://sahidalam2709:<password>@cluster0.jod3z.mongodb.net/todo-app-databaase") // at the end database name

const app = express();

// fro req from body // here wee are parsing the body
app.use(express.json());

app.post("/signup", async function(req, res) {
    const email = req.body.email
    const password = req.body.password
    const name = req.body.name

    //inserting in db
    // this a asynchronous function call, which call the db server, so should await here, canuse error may occur
    await UserModel.create({ // it gives a promise
        email,
        password,
        name
    });

    res.json({
        message: "You are signed up !"
    })
});

app.post("/signin", async function(req, res) {
    const email = req.body.email
    const password = req.body.password

    // now have to read from db
    // so it will give a promise
    const user = await UserModel.findOne({
        email: email,
        password: password
    })

    console.log(user);

    if(user){
        const token = JWT.sign({
            //payload = what to you want  to store : here we are storing  userId
            id: user._id.toString  //from mongoose compass _id is present // here user._id is a object of class so it needs to convert to a string
        }, JWT_SECRET)
            
        res.json({
            token: token
        })
        console.log(token);
        
    } else {
        res.status(401).send({
            message: 'invalid login credentials'
        })
    }
});

function auth(req, res, next){
    const token = req.headers.token

    if(token){
        JWT.verify(token,JWT_SECRET, (err, decoded) => { // a little change form the previus JWT.verify
            if(err){
                res.status(401).send({
                    message: "You are not logged in!"
                })
            } else {
                req.userId = decoded.id
                next();
            }
        })
    } else {
        res.status(401).send({
            message: "You are not logged in!"
        })
    }
}
// see git hub repo for how to write auth logic in separate js file
app.use(auth);

app.post("/todo", async function(req, res) {
    const userId = req.userId;
    const description = req.body.description
    const done = req.body.done


    await TodosModel.create({
        description,
        userId,
        done
    })

    res.json({
        message: "Todo created"  
    })
});

app.get("/todos", async function(req, res) {
    const userId = req.userId;
    const usertodo = await TodosModel.find({
        userId
    })

    res.json({
        todo: usertodo
    })

});

app.listen(4000);