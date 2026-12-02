const { JWT_ADMIN_SECRET } = require("../config");
const jwt = require('jsonwebtoken');

function adminMiddlware(req,res,next){
    const token = req.headers.token;
    const decodedData = jwt.verify(token,JWT_ADMIN_SECRET);
    if(decodedData){
        req.adminId = decodedData.id
        next();
    }else{
        res.status(403).json({
            msg: "you are not signed in"
        })
    }
}

module.exports={
    adminMiddlware: adminMiddlware
}
