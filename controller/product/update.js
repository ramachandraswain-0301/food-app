//const User = require("../../models/user.js");
const Resturant= require ("../../models/resturant.js");
const Product = require ("../../models/product.js");

const { matchedData } = require('express-validator');

exports.updateProduct = async(req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user;
        const resturantId = req.body.resturantId;
        const productId = req.body.productId;
        if(!role || ! _id){
            res.status(400).send({status:0,msg:"failed",desc:"not found required data from jwt",data:null});
        };
        if(role !== "resturantOwner"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthrized person to create product"})
        }

        //console.log(_id,resturantId,productId)

        const productDetails = await Product.findOne({_id:productId ,resturantId:resturantId})
        if(!productDetails){
            return res.status(400).send({status:0,msg:"failed",desc:"not found this This product",data:null})
        };
        //recieved req data for update a product
        const reqUpdateData = matchedData(req)
        //delete resturantId and productId for not required 
        delete reqUpdateData.resturantId;
        delete reqUpdateData.productId;

        const dbResponse = await Product.findByIdAndUpdate({_id:productId},{$set:reqUpdateData},{new:true})
        if(!dbResponse){
            return res.status(400).send({status:0,msg:"failed",desc:"try after some time to update product",data:null});
        }
        return res.status(200).send({status:1,msg:"success",desc:"successfully updated product",data:dbResponse}) ;
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}