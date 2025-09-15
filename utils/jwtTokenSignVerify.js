const jwt = require("jsonwebtoken");

//create jwt access token
exports.createAccessToken = async(userName,role,_id,mobile)=>{
     const accessToken = jwt.sign({userName,role,_id,mobile},process.env.secretKey,{expiresIn:"1h"});
     return accessToken;
}

//verify access token from req headers
exports.verifyToken = async (req,res,next)=>{
     try{
          const authHeader = req.headers.authorization ;
          //console.log(req.headers.authorization)
          if(!authHeader){
               return res.status(401).send({status:0,msg:"failed",desc:"provide jwt token in header"});
          };
          const token = authHeader.split(" ")[1];
          const decodedData = await jwt.verify(token,process.env.secretKey);
          //console.log("decodedData from jwt token",decodedData)
          req.user = decodedData;
          next()
     }catch(err){
          return res.status(401).send({ status:0,msg:"failed",desc:err.message})
     }
}




//create jwt refresh token
exports.createRefreshToken = async (userName,role,_id,mobile)=>{
     const refreshToken=jwt.sign({userName,role,_id,mobile},process.env.secretKey,{expiresIn:"7d"})
     return refreshToken;
}


