const jwt = require("jsonwebtoken")
const {createAccessToken,createRefreshToken}= require("../../utils/jwtTokenSignVerify.js");


exports.newAccessToken = async (req,res)=>{
    try{
        const oldRefreshToken = req.cookies.refreshToken;
        //console.log("refreshhh",oldRefreshToken)
        if (!oldRefreshToken){
            return res.status(401).send({status:0,msg:"failed",desc:"not found refresh token"})
        }
        const decodedData =  jwt.verify(oldRefreshToken,process.env.secretKey);
        //console.log("decodedData at new accessToken controller",decodedData)
        if(!decodedData){
            return res.status(401).send({status:0,msg:"failed",description:"wrong refresh token",data:null})
        }
        const {userName,role,_id,mobile} = decodedData;
        const accessToken = await createAccessToken(userName,role,_id,mobile);
        const refreshToken = await createRefreshToken(userName,role,_id,mobile);
        res.cookie("refreshToken",refreshToken,{httpOnly: true,secure:true,sameSite: "strict",maxAge: 7 * 24 * 60 * 60 * 1000 }); // 7 days max age 
        return res.status(200).send({status:1,message:"success",data:{accesstoken:accessToken}})
    }catch(err){
        return res.status(401).send({status:0,msg:"failed", desc: err.message,data:null})
    }
}

