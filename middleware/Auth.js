
const jwt = require('jsonwebtoken');
const User = require('../model/user');


const Auth= async(req,res,next)=>{
    try {
        const {token}= req.cookies;
        if(!token)
            throw new Error("Invalid Token!")
        const payload=jwt.verify(token,process.env.KEY);
        const {_id}=payload;
        if(!_id)
            throw new Error("Invalid member!")
        const result = await User.findById(_id);
        req.result= result;
        next();
    } catch (error) {
        res.send("Unauthorized "+ error.message);
    }
}


const checkRole= (...role)=>{
    return (req,res,next)=>{
        if(!role.includes(req.result.role))
            return res.send("Forbidden:you don't have access!")
         next();
    }
}


module.exports={Auth,
    checkRole,
}