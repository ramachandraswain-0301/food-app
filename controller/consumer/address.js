const {Consumer,ConsumerAddress} = require("../../models/consumer.js");
const { matchedData } = require("express-validator");
// add address
exports.addAddress = async (req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user ;
        if(role !== "consumer"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized person try  to access consumer add address"})
        }
        const consumerDetails = await Consumer.findOne({consumerId:_id});
        if (!consumerDetails ) {
            return res.status(400).send({status:0,msg:"failed",desc:"add your consumer profile"});
        }
        const addressCount = await ConsumerAddress.countDocuments({consumerId:_id,isActive:true});
        //consol.log(adressCount)
        if(addressCount >= 5 ){
            return res.status(400).send({status:0,msg:"failed",desc:"max reach 5 ,edit or remove one adress"});
        }
        // if( addressCount >= 1 && req.body.isActive === true ){
        //     const deactiveAddress = await ConsumerAddress.updateMany({consumerId:_id},{ $set: {isActive : false} });
        //     if (!deactiveAddress){
        //         return res.status(400).send({status:0,msg:failed,desc:"retry after some time"})
        //     }
        // }

        const addressData = matchedData(req);
        addressData["isDefault"] = (addressCount === 0) ? true : false
        addressData["consumerId"] = consumerDetails.consumerId;
        addressData ["contactPersonName"] = addressData ["contactPersonName"] ? addressData ["contactPersonName"]: consumerDetails.userName;
        addressData ["contactPersonMobile"] = addressData ["contactPersonMobile"] ? addressData ["contactPersonMobile"] : consumerDetails.mobile ;
        const dbResponse = await ConsumerAddress.create(addressData)
        if(!dbResponse){
            return res.send({status:0,msg:"failed",desc:"try after some time",data:null})
        }

        res.status(200).send({status:1,msg:"success",desc:"address successfully added",data:dbResponse})    
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}


// remove address

exports.removeAddress = async (req,res)=>{
    try{
        const consumerId = req.user._id;
        const addressId =req.params.addressId;
        //console.log(consumerId,addressId)
        const dbResponse = await ConsumerAddress.updateOne({consumerId:consumerId,_id:addressId,isActive:true},{$set:{isActive:false}});
        //console.log(dbResponse)
        if(dbResponse.matchedCount === 0){
            return res.status(400).send({status:0,msg:"failed",desc:"not found such address"}) 
        }
        return res.status(200).send({status:1,msg:"success",desc:" removed adress"})
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message}) 
    }
}

// edit address 

exports.editAddress = async (req,res)=>{
    try{
        const consumerId = req.user;
        const addressId =req.params.addressId ;
        const editData = matchedData () ;

        if (req.user.role != "consumer" ){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized access",data:null})
        }
    }catch(err){

    }
}
