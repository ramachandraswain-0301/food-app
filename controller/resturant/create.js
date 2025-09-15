const User = require("../../models/user.js");
const Resturant= require ("../../models/resturant.js");
const { matchedData } = require('express-validator');

exports.addResturant = async(req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user;
        if(!role || ! _id){
            res.status(400).send({status:0,msg:"failed",desc:"not found required data from jwt",data:null});
        };
        if(role !== "resturantOwner"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthrized person (need ResturantOwner)"})
        }
        const resturantOwnerdetails = await User.findOne({_id:_id,role:role})
        if(!resturantOwnerdetails){
            return res.status(400).send({status:0,msg:"failed",desc:"not found this user(for resturantOwner)"})
        };
        if(! resturantOwnerdetails.role===role && ! resturantOwnerdetails._id === _id){
            return res.status(400).send({status:0,msg:"failed",desc:"not found this user(as resturantOwner)"})
        }
        const bodyDataForCreateResturant = matchedData(req);
        //console.log(bodyDataForCreateResturant)
        bodyDataForCreateResturant["ownerId"]=_id;

        const dbResponse = await Resturant.create(bodyDataForCreateResturant)
        if(!dbResponse){
            return res(400).send({status:0,msg:"failed",desc:"try after some time",data:null});
        }
        return res.status(200).send({status:1,msg:"success",desc:"resturant successfully added",data:dbResponse}) ;
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}