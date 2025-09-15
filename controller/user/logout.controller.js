const jwt = require("jsonwebtoken");

exports.logoutController = async (req,res)=>{
    try{
        const authHeader = req.headers.authorization ;
        if(!authHeader){
            return res.status(401).send({status:0,msg:"failed",desc:"send access token header"});
        };
        const token = authHeader.split(" ")[1] ;
        const decodedData = jwt.verify(token,process.env.secretKey) ;
        res.clearCookie("refreshToken",{httpOnly: true,secure:true,sameSite: "strict"});
        res.status(200).send({status:1,msg:"failed",desc:"successfully logout"})
    }catch(err){
        res.status(401).send({status:0,msg:"failed",desc:err.message,data:null});
    }
};