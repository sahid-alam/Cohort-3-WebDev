// const express = require("express") // express haas a key { Router}
// const router = express.Router
// or
// by destructuring
const { Router } = require("express") //Router is a function
const userRouter = Router();
const { userModel, purchaseModel, courseModel } = require("../db")
const jwt = require("jsonwebtoken");
const  { JWT_USER_PASSWORD } = require("../config");
const { userMiddleware } = require("../middleware/user")

userRouter.post('/signup', async function(req, res) {
    const { email, password, firstName, lastName } = req.body; // TODO: adding zod validation
    // TODO: hash the password so plaintext pw is not stored in the DB

    // TODO: Put inside a try catch block
    await userModel.create({
        email: email,
        password: password,
        firstName: firstName, 
        lastName: lastName
    })

    res.json({
        message: "Signup succeeded"
    })
})

userRouter.post('/signin', async function(req, res) {
    const { email, password } = req.body;

    // TODO: ideally password should be hashed, and hence you cant compare the user provided password and the database password
    const user = await userModel.findOne({
        email: email,
        password: password
    }); //[]

    if (user) {
        const token = jwt.sign({
            id: user._id,
        }, JWT_USER_PASSWORD);

        // Do cookie logic

        res.json({
            token: token
        })
    } else {
        res.status(403).json({
            message: "Incorrect credentials"
        })
    }
})

// user to see their purchases
userRouter.get('/purchases', userMiddleware , async function(req, res){
    const userId = req.userId

    // here chech that the user has actually paid the price
    const purchasedCourses = await purchaseModel.find({
        userId
    })

    const courseContent = await courseModel.find({
        _id: {$in: purchasedCourses.map( x => x.courseId)}
        // here what's happening
        //find me a course jiski _id  is $in this array .. map..
        // using MongoDB’s $in operator 
    })

    res.json({
        purchasedCourses, courseContent
    })
})

module.exports = {userRouter}