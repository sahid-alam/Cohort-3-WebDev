// implementing JWT

const express = require('express');
const JWT = require('jsonwebtoken')

// important
const JWT_SECRET = "randomKey"
const app = express();

app.use(express.json());

const users = [];



app.post('/signup', function(req, res) {
    const userName = req.body.userName;
    const passWord = req.body.passWord;

    // here you can add lots of input validations
    // will come later to it using zod

    // for already existing user
    if (users.find(Element => Element.userName === userName)){
        res.status(400).send('User already exists');
        return;
    }
    users.push({
        userName: userName,
        passWord: passWord
    })

    res.json({
        message: "you are signed up"
    })
    console.log(users);
})

app.post('/signin', function(req, res) {
    const userName = req.body.userName;
    const passWord = req.body.passWord;
/*
    let foundUsers = null;
    for( let i=0; i<users.length; i++){
        if(users[i].userName === userName && users.passWord === passWord){
            foundUsers = users[i];
        }
    }
*/ 
    // or
    const user = users.find( user => user.userName === userName && user.passWord == passWord)
    if (user){
        // convert their userName over to a JWT
        const token = JWT.sign({
            username: userName
        }, JWT_SECRET);  // it's creates the token
        // it takes two argument, 1) what do you want to encode, 2) waht is your secret/key to sign this specific token

        // // put the token to in-memory storage
        // user.token = token; // do not need to store it in in memory anymore.

        //to send token in respone header
        res.header("token", token);
        res.header("randoom", "randodadd");
        
        res.send({
            token
        })
        console.log(user);
    } else {
        res.status(403).send({
            message: 'invalid username and password!'
        })
    }
    console.log(users);
})

// /me is a authenticated route, there in headers browser have to send the token 
app.get('/me', function(req, res) {
    const token = req.headers.token
    const decodedInformation = JWT.verify(token, JWT_SECRET); // this will give the json object {username: sahidalam}
    const username = decodedInformation.username
    // const decodedInfo = JWT.decode(token, JWT_SECRET); // only will decode it not verify, security vulnerability, anyone can logged if

    const user = users.find(el => el.userName === username);

    if(user) {
        res.send({
            username: user.userName,
            passWord: user.passWord
        })
    } else {
        res.status(401).send({
            message: 'token invalid'
        })
    }
})

app.listen(3000);