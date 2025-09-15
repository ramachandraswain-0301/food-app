const User = require("../../models/user.js");
const { matchPassword} = require("../../utils/hashPasswordAndMatch.js");
const {createAccessToken,createRefreshToken}= require("../../utils/jwtTokenSignVerify.js");

async function logInController (req,res){
    try {
        //check user registered or not
        const user = await User.findOne({mobile:req.body.mobile});
        if(!user){
            return res.status(400).send({status:0,msg:"failed",desc:"please register first",data:null});
        }
        const {userName,role,_id,mobile,password} = user ;
        //match password
        const verifyPassword = await matchPassword(req.body.password,password);
        if (!verifyPassword){
            return res.status(400).send({status:0,msg:"failed",desc:"please enter valid password",data:null})
        }
        //response access & refresh token
        const accessToken = await createAccessToken(userName,role,_id,mobile);
        const refreshToken = await createRefreshToken(userName,role,_id,mobile);
        // refresh token stored in cookie and access token send to user
        res.cookie("refreshToken",refreshToken,{
            httpOnly: true,
            secure:true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
        })
        return res.send({status:1,msg:"success",data:{accessToken:accessToken}})
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message})
    }
}

module.exports = logInController

