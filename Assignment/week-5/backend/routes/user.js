const { Router } = require("express");
const router = Router(); // Create a router instance

const { User } = require("../db")

const JWT = require("jsonwebtoken");

require('dotenv').config();
const JWT_SECRET = process.env.JWT_SECRET

//user route
router.post('/signup', async (req, res) => {
    const {email, password} = req.body;
    if(!email || !password){
        return res.status(400).json({
            error: "All fields are required"
        })
    }
    try {
        const user = await User.findOne({email})
        if(user){
            return res.status(400).json({ message: "User already exist!"})
        }
        const newUser = await User.create({
            email, password
        })
        res.json({message: "User created successfully"})
    } catch (error) {
        res.status(500).json({message: "Error creating user!", error: error.message})
    }
})

router.post("/signin", async (req, res) => {
    const {email, password} = req.body
    if(!email || !password){
        return res.status(400).json({
            error: "All fields are required"
        })
    }
    try {
        const user = await User.findOne({email})
        if (user) {
            const token = JWT.sign({id: user._id}, JWT_SECRET, {expiresIn: '1hr'})
            console.log(token);
            res.json({message: 'Signin successfully', token})
        } else {
            return res.status(401).json({ message: 'Invalid email or password'})
        }
    } catch (error) {
        res.status(500).json({ message: 'Error signing in', error: error.message})
    }
})

router.post('/logout', (req, res) => {
    
});

module.exports = router;