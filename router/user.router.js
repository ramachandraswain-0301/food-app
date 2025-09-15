const express = require("express");
const router = express.Router() ;
const {userRegisterValidator,userLoginValidator}= require("../validation/userValidation.js") ;
const validate = require ("../validation/validate.js") ;
const registered = require("../controller/user/register.controller.js");
const logInController =require("../controller/user/login.controller.js");
const {newAccessToken} = require("../controller/user/createAccessToken.js");
const {logoutController}=  require("../controller/user/logout.controller.js");
const {verifyToken} = require("../utils/jwtTokenSignVerify.js");




router.post("/register",userRegisterValidator,validate,registered)
router.post("/login",userLoginValidator,validate,logInController)
router.post("/accessToken",newAccessToken);
router.post("/logout",verifyToken,logoutController);










module.exports = router ;