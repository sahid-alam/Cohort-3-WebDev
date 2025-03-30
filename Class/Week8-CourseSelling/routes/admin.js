const { Router } = require("express")
const adminRouter = Router();
const { adminModel, courseModel } = require("../db") 
// bcrypt , zod, jsonwebtoken
const jwt = require("jsonwebtoken");
const { JWT_ADMIN_PASSWORD } = require("../config")
const { adminMiddleware } = require("../middleware/admin")

adminRouter.post('/signup', async function(req, res) {
    const { email, password, firstName, lastName } = req.body; // TODO: adding zod validation
    // TODO: hash the password so plaintext pw is not stored in the DB

    // TODO: Put inside a try catch block
    await adminModel.create({
        email: email,
        password: password,
        firstName: firstName, 
        lastName: lastName
    })
    
    res.json({
        message: "Signup succeeded"
    })
})

adminRouter.post('/signin', async function(req, res) {
    const { email, password } = req.body;

    // TODO: ideally password should be hashed, and hence you cant compare the user provided password and the database password
    const admin = await adminModel.findOne({
        email: email,
        password: password
    });

    if (admin) {
        const token = jwt.sign({
            id: admin._id
        }, JWT_ADMIN_PASSWORD);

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


adminRouter.post('/course', adminMiddleware, async function(req, res) {
    const adminId = req.userId;

    const { title, description, imageURL, price } = req.body
    // creating a web3 saas in 6 hours
    // learn how to create the pipe line to alow admin to upload images
    const course = await courseModel.create({
        title, description, price ,imageURL, creatorId: adminId
    })
    res.json({
        message: "course created",
        courseId: course._id
    })
})

adminRouter.put('/course', adminMiddleware, async function(req, res) {
    const adminId = req.userId;

    const { title, description, imageURL, price, courseId } = req.body
  
    // here do the early checks
    const updatedCourse = await courseModel.updateOne({
        _id: courseId,
        creatorId: adminId // must needed
    }, {
        title, description, price ,imageURL
    })
    res.json({
        message: "course updated",
        updatedCourse
    })
})

adminRouter.get('/course/bulk', adminMiddleware, async function(req, res) {
    const adminId = req.userId;
  
    const courses = await courseModel.find({
        creatorId: adminId // must needed
    })
    res.json({
        message: "courses",
        courses
    })
})

module.exports = {
    adminRouter
}