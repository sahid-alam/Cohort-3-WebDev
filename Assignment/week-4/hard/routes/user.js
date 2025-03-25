const { Router } = require("express");
const router = Router();
const userMiddleware = require("../middleware/user");
const JWT = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;  // ✅ Load secret from .env
const { User } = require("../database")

// console.log("JWT_SECRET:", JWT_SECRET);  // Debugging

// User Routes
router.post('/signup', async (req, res) => {
    // Implement user signup logic
    const {username, email, password} = req.body;

    if(!username || !email || !password) {
        return res.status(400).json({
            error: "All fields are required"
        })
    }
    try {
        const user = await User.findOne({email})
        if(user) {
            return res.status(400).json({ message: "User already exist!"});
        }

        const newUser = new User({username, email, password})
        await newUser.save();

        res.json({ message: 'User created successfully'});
    } catch (error) {
        res.status(500).json({ message: 'Error creating user', error });
    }
});

router.post('/login', async (req, res) => {
     // Implement user login logic
    const {email, password} = req.body;

    if(!email || !password) {
         return res.status(400).json({
             error: "All fields are required"
         })
    }
    try {
        const user = await User.findOne({email})
        if(user) {
            const token = JWT.sign({id: user._id}, JWT_SECRET, {expiresIn: '1hr'});
            res.json({ message: 'Logged in successfully', token });

        } else {
            res.status(401).json({ message: 'Invalid credential' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Error logging in', error: err.message });
    }
});

router.get('/todos', userMiddleware, (req, res) => {
    // Implement logic for getting todos for a user
});



module.exports = router