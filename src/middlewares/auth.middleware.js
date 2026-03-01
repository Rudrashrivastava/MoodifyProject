const jwt=require('jsonwebtoken');
const userModel=require("../models/user.model");
const redis=require("../config/cache")
async function identifyingUser(req,res,next){

    const token=req.cookies.token;


    if(!token){
        return res.status(401).json({
            messsgae:"token not provided"
        })
    }

    //const isTokenBlacklist=await blacklistModel.findOne({token})

    /**
     * @description token blacklist hua hoga toh wo seeedha dekne k miljata h 
     * redis.get(key);
     */
     const isTokenBlacklist=await redis.get(token);

    if(isTokenBlacklist){
        return res.status(401).json({
            message:"token unauthorized"
        })
    }

    let decoded=null;

    try{
        decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();

    }catch(e){
        return res.status(404).json({
            message:"",
            error:e.message
        })
    }
   
}
module.exports={
    
    identifyingUser,

}