const { Router} = require('express');
const courseRouter = Router();
const {userMiddleare} = require("../middleware/user");
const courseRouter = require("../db");
const { purchaseModel } = require("../db")
const { courseModel } = require("../db")


courseRouter.post("/purchase",userMiddleare,async function(req,res){
    const userId = req.userId;
    const courseId = req.body.courseId;
    await purchaseModel.create({
        userId,
        courseId
    })
    res.json({
        msg: "course successfully purchased"
    })
})

courseRouter.get("/preview", async function(req,res){
    const courses = await courseModel.find({});
    res.json({
        courses
    })
})

module.exports = {
    courseRouter: courseRouter
}