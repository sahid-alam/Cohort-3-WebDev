const express = require("express");
const JWT = require("jsonwebtoken");

const app = express();
app.use(express.json());

const JWT_SECRET =  "randomkey"

const users = [];

function logger(req, res, next){
    console.log(`${req.method} request came`)
    next();
}

app.use(logger);

app.get('/', function(req, res){
    res.sendFile(__dirname +"/public/index.html")
    //__dirname hold your current directory
})

app.post('/signup', function(req,res){
    const username = req.body.username;
    const password = req.body.password;

    if(users.find(el=>el.username === username)){
        res.status(400).send('User already exists');
        return;
    }

    users.push({
        username,
        password // if key and value have same name can use like this
    })

    res.json({
        message: 'Your are signed up'
    })
    console.log(users);
})

app.post('/signin', function(req, res){
    const username = req.body.username;
    const password = req.body.password;

    const foundUser = users.find(el => el.username === username && el.password === password)
    if(foundUser){
        const token = JWT.sign({
            username
        }, JWT_SECRET);

        //to send token in respone header
        res.header("token", token);
        res.header("randoom", "randodadd");
        
        res.send({
            token
        })

        console.log('token: ',token)

    } else {
        res.status(403).send({
            message: 'invalid login credentials'
        })
    }
    console.log(users)

})

function auth(req,res, next){
    const token = req.headers.token

    if(token){
        JWT.verify(token, JWT_SECRET, (err, decoded) => {
            if(err) {
                res.status(401).send({
                    message: 'you are not logged in'
                })
            } else {
                // sends the decoded info to /me endpoint
                // adding a new key to request object and so that can get in 
                req.username = decoded.username
                next();
            }
        })
    } else {
        res.status(401).send({
            message: 'you are not logged in'
        })
    }
    // const decodedInfo = JWT.verify(token, JWT_SECRET)

    // if(decodedInfo.username){
    //     req.username = decodedInfo.username
    //     next();
    // } else {
    //     res.status(401).send({
    //         message: 'you are not logged in'
    //     })
    // }
}
app.get('/me', auth,function(req,res){
    const currentUser = req.username
    const user = users.find(el => el.username === currentUser);

    if(user){
        res.send({
            username: user.username,
            password: user.password
        })
    }
})

app.listen(5500);