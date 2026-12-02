const express = require('express');
const { Router } = require('express');
const adminRouter = Router();
const { adminModel } = require("../db");
const { courseModel } = require("../db");
const {z} = require('zod');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { JWT_ADMIN_SECRET } = require("../config");
const { adminMiddlware } = require('../middleware/admin');


adminRouter.post("/signup", async function(req,res){
   const requiredBody = z.object({
        email: z.email(),
        password: z.string().min(5).max(20),
        firstName: z.string().min(2).max(50),
        lastName: z.string().min(2).max(50)
    });
    const parsedDataWithSuccess = requiredBody.safeParse(req.body);
    if(!parsedDataWithSuccess.success){
        res.json({
            msg: "incorrect format",
            error: parsedDataWithSuccess.error
        })
    }
    const { email,password,firstName,lastName } = req.body;
    let flag=false;
    try{
            const hashedPassword = await bcrypt.hash(password,5);
            await adminModel.create({
            email: email,
            password: hashedPassword,
            firstName: firstName,
            lastName: lastName
         })

    }catch(e){
        res.json({
            msg: "admin already exist"
        })
        flag = true;
    }
   if(!flag){
        res.json({
        msg: "you are logged in"
    })
   } 
    
})

adminRouter.post("/signin", async function(req,res){
    const email = req.body.email;
    const password = req.body.password;

    const admin = await adminModel.findOne({
        email: email,
    });
    if(!admin){
        res.json({
            msg: "the admin does not exist"
        })
        return
    }

    const passwordMatch = await bcrypt.compare(password,admin.password);
    if(passwordMatch){
        const token = jwt.sign({
            id: admin._id.toString()
        },JWT_ADMIN_SECRET);

        res.json({
            token
        });
    }else{
        res.status(403).json({
            msg: "incorrect credentials"
        })
    }
})

adminRouter.post("/course", adminMiddlware, async function(req,res){
    const adminId = req.adminId;//req.adminId is setup at adminMiddleware 
    const { title, description, imageUrl, price} = req.body;

    await courseModel.create({
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
        creatorId: adminId
    })
    res.json({
        msg: "course created",
        courseId: course._id
    })

})

adminRouter.put("/course",adminMiddlware, async function(req,res){
        const adminId = req.adminId;//req.adminId is setup at adminMiddleware 
    const { title, description, imageUrl, price, courseId} = req.body;

    await courseModel.updateOne({
        _id: courseId,      //first part is filter 
        creatorId: adminId
    },{
        title: title,
        description: description,
        imageUrl: imageUrl,
        price: price,
    })
    res.json({
        msg: "course updated",
        courseId: course._id
    })

})

adminRouter.get("/course/bulk",adminMiddlware, async function(req,res){
    const adminId = req.adminId;//req.adminId is setup at adminMiddleware 
    const courses = await courseModel.find({
        creatorId: adminId
    })

    res.json({
        courses
    })

})

module.exports ={
    adminRouter: adminRouter
}