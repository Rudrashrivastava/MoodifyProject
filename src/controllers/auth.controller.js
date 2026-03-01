require("dotenv").config();
const jwt=require('jsonwebtoken');
const userModel=require("../models/user.model");
const blacklistModel=require("../models/blacklist.model")
const bcrypt=require('bcrypt');
const redis=require("../config/cache")




async function userRegisterController(req,res) {

    const {username,email,password}=req.body;

    const isAlreadyExist=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    })

    if(isAlreadyExist){
        return res.status(404).json({
            message:"user already exists with "+(isAlreadyExist.username===username?"username":"email")
        })
    }

    const hash=await bcrypt.hash(password,10);
    const user=await userModel.create({
        username:username,
        email:email,
        password:hash
    })

    const token=jwt.sign({id:user._id,username:user.username,email:user.email},process.env.JWT_SECRET,{expiresIn:"2d"})
    
    res.cookie("token",token);

    return res.status(201).json({
        message:"user Registered Succesfulyy.",
        user:{
            username:user.username,
            email:user.email
        },
        token
    })
}


async function userLoginController(req,res) {

    const {username,email,password}=req.body;

    const isAlreadyExist=await userModel.findOne({
        $or:[
            {username},
            {email}
        ]
    }).select("+password")

    if(!isAlreadyExist){
        return res.status(404).json({
            message:"user not exists with "+(isAlreadyExist.username===username?"username":"email" )+"registered it "
        })
    }

    /**
     * @description password  false h toh 401 status code true  to token create
     */
    const isPasswordCorrect=await bcrypt.compare(password,isAlreadyExist.password);

    if(!isPasswordCorrect){
        return res.status(401).json({
            message:"UnAuthorized Access"
        })
    }


    const token=jwt.sign({id:isAlreadyExist._id,username:isAlreadyExist.username,email:isAlreadyExist.email},process.env.JWT_SECRET,{expiresIn:"2d"})
    
    res.cookie("token",token);

    return res.status(200).json({
        message:"user Logged Succesfulyy.",
        user:{
            username:isAlreadyExist.username,
            email:isAlreadyExist.email
        },
        token
    })
}

    async function getLoginDetailsRegController(req,res){

        const userId=req.user.id
        const user=await userModel.findById(userId);

        res.status(200).json({
            msg:"user fetched succesfully ",
            user
        })
    }

async function userLogoutController(req,res){

    //pehle token nikala..
    const token=req.cookies.token;
    // clearCookie to remove token

    res.clearCookie("token");

    //redis me set krrae hoge ab hum with Date.now().tostring() aur ye await ke use krta h
    await redis.set(token, Date.now().toString(),"EX",60);
    
    await blacklistModel.create({
        token:token,
    })

    return  res.status(201).json({
        message:"LogOut Successfully.."
    })

}

module.exports={
    userRegisterController,
    userLoginController,
    getLoginDetailsRegController,
    userLogoutController

}