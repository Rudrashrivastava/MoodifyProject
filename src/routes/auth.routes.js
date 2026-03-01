const {Router}=require('express');
const controller=require("../controllers/auth.controller")
const Authrouter=Router();
const {identifyingUser}=require("../middlewares/auth.middleware");

Authrouter.post('/register',controller.userRegisterController);
Authrouter.post('/login',controller.userLoginController);
Authrouter.get('/getme',identifyingUser,controller.getLoginDetailsRegController);
Authrouter.get('/logout',identifyingUser,controller.userLogoutController);

module.exports=Authrouter;