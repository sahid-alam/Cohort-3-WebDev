const { Router } = require("express")
const { userMiddleware } = require("../middleware/user");
const { purchaseModel, courseModel } = require("../db");
const courseRouter = Router();

courseRouter.post("/purchase", userMiddleware, async function(req, res){
    // in real world you would expect the user to  pay you money
    const userId = req.userId
    const courseId = req.body.courseId;

    // todo: check if the user alreaady bought the course

    await purchaseModel.create({
        userId, courseId
    })

    res.json({
        message: "You have successfully bought the course"
    })   
})

// no need to be authenticate
courseRouter.get("/preview", async (req, res) => {

    const courses = await courseModel.find({}) // empty array means all the courses

    res.json({
        courses: courses
    })
})

module.exports = {courseRouter};
