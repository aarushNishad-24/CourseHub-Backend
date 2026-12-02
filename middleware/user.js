const { JWT_USER_SECRET } = require("../config");
const jwt = require('jsonwebtoken');

function userMiddlware(req,res,next){
    const token = req.headers.token;
    const decodedData = jwt.verify(token,JWT_USER_SECRET);
    if(decodedData){
        req.userId = decodedData.id
        next();
    }else{
        res.status(403).json({
            msg: "you are not signed in"
        })
    }
}

module.exports={
    userMiddlware: userMiddlware
}
