const express = require('express');

const app = express();

app.use(express.json());

const users = [];

function generateToken(){
    let options = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

    let token = '';
    for (let i =0; i<32; i++){
        token += options[Math.floor(Math.random()*options.length)];
    }
    return token;
}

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
        const token = generateToken();
        // put the token to in-memory storage
        user.token = token;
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

app.get('/me', function(req, res) {
    const token = req.headers.token
    const user = users.find(el => el.token === token);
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