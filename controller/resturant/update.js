
const Resturant= require ("../../models/resturant.js");
const { matchedData } = require('express-validator');

exports.updateResturant = async(req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user;
        const resturantId = req.body.resturantId
        console.log(_id,resturantId)
        if(!role || ! _id){
            return res.status(400).send({status:0,msg:"failed",desc:"not found required data from jwt",data:null});
        };
        if(role !== "resturantOwner"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthrized person (need ResturantOwner)"})
        }
        const resturantDetails = await Resturant.findOne({ownerId:_id,_id:resturantId,isActive:true,isDeleted:false})
        //console.log("....>>>>>>>",resturantDetails.ownerId,"------->>>>>",resturantDetails);
        if(_id !== resturantDetails.ownerId.toString() ){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized to update",data:null})
        };
        const reqUpdateData = matchedData(req);
        delete reqUpdateData.resturantId;

        const dbResponse = await Resturant.findByIdAndUpdate({_id:resturantId},{$set:reqUpdateData})
        if(!dbResponse){
            return res.status(400).send({status:0,msg:"failed",desc:"try after some time",data:null});
        }
        return res.status(200).send({status:1,msg:"success",desc:"resturant successfully updated",data:dbResponse}) ;
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}