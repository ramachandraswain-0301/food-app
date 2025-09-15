const { matchedData } = require("express-validator");
const {Consumer} = require("../../models/consumer.js");

async function updateProfile(req,res){
    try{
        const {userName,role,_id,mobile} = req.user;
        if(!role && !mobile){
            res.status(400).send({status:0,message:"failed",description:"send the role and (mobile or _id )in jwt token"})
        }
        if(role === "consumer"){
            const getProfile = await Consumer.findOne({consumerId:_id,mobile:mobile})
            if(!getProfile){
                return res.status(400).send({status:0,message:"failed",description:`not found any consumer data with this mobile number-${mobile}`,data:null})
            }
            const safedData = matchedData(req);
            //console.log("update consumer profile",safedData,req.body)
            const updatedDbResponse = await Consumer.findOneAndUpdate({mobile:mobile},{$set:safedData},{ new: true })
            if(!updatedDbResponse){
                return res.status(400).send({status:0,message:"failed",description:`not found any consumer data with this mobile number-${mobile}`,data:null})
            }
            return res.status(200).send({status:1,message:"success",description:"profile updated successfully",data:updatedDbResponse})
        }else{
            return res.status(500).send({status:0,msg:"failed",desc:"unauthorized (only access consumer)",data:null})
        }
    }catch(err){
        return res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}

module.exports = updateProfile ;

