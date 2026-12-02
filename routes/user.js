const express = require('express');
const { Router} = require('express');
const userRouter = Router();
const {z} = require('zod');
const { userModel, purchaseModel } = require("../db");
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const { JWT_USER_SECRET } = require("../config");
const { userMiddlware } = require('../middleware/user');


userRouter.post("/signup", async function(req,res){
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
    const { email, password, firstName, lastName } = req.body;
    let flag=false;
    try{
            const hashedPassword = await bcrypt.hash(password,5);
            await userModel.create({
            email: email,
            password: hashedPassword,
            firstName: firstName,
            lastName: lastName
         }) 

    }catch(e){
        res.json({
            msg: "user already exist"
        })
        flag = true;
    }
   if(!flag){
        res.json({
        msg: "you are logged in"
    })
   }  
});

userRouter.post("/signin", async function(req,res){
    const email = req.body.email;
    const password = req.body.password;

    const user = await userModel.findOne({
        email: email
    });

    if(!user){
        res.json({
            msg: "the user does not exist"
        })
        return
    }

    const passwordMatch = await bcrypt.compare(password,user.password);
    if(passwordMatch){
        const token = jwt.sign({
            id: user._id.toString()
        },JWT_USER_SECRET);

        res.json({
            token
        });
    }else{
        res.status(403).json({
            msg: "incorrect credentials"
        }) 
    }
});

userRouter.get("/purchases",userMiddlware,async function(req,res){
    const userId = req.userId;

    const purchases = await purchaseModel.find({
        userId: userId
    })

    let purchasedCourseIds = [];
    for(let i=0; i<purchases.length; i++){
        purchasedCourseIds.push(purchases[i].courseId);
    }
    
    res.json({
        purchases
    })
})

module.exports ={
    userRouter: userRouter
}