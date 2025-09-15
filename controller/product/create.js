//const User = require("../../models/user.js");
const Resturant= require ("../../models/resturant.js");
const Product = require ("../../models/product.js");

const { matchedData } = require('express-validator');

exports.createProduct = async(req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user;
        const resturantId = req.body.resturantId;
        if(!role || ! _id){
            res.status(400).send({status:0,msg:"failed",desc:"not found required data from jwt",data:null});
        };
        if(role !== "resturantOwner"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthrized person to create product"})
        }

        console.log(_id,resturantId)
        const resturantDetails = await Resturant.findOne({ownerId:_id,_id:resturantId,isActive:true,isDeleted:false})
        if(!resturantDetails){
            return res.status(400).send({status:0,msg:"failed",desc:"not found this This resturant",data:null})
        };
        //recieved req data for create a product
        const reqData = matchedData(req)
        const dbResponse = await Product.create(reqData)
        if(!dbResponse){
            return res.status(400).send({status:0,msg:"failed",desc:"try after some time to add product",data:null});
        }
        return res.status(200).send({status:1,msg:"success",desc:"successfully added product",data:dbResponse}) ;
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}