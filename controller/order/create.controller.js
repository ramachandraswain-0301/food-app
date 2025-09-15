//const User = require("../../models/user.js");
const {Consumer,ConsumerAddress} = require("../../models/consumer.js");
const Resturant= require ("../../models/resturant.js");
const Product = require ("../../models/product.js");
const Order = require ("../../models/order.js");

const { matchedData } = require('express-validator');

exports.createOrder = async (req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user ;
        //const reqorderData = req.body ;//(restaurantId,products.*.productId,"products.*.quantity",consumerAddress)
        //check role from jwt

        if(role !== "consumer"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized person try  to create order"})
        }
        //consumer detais from consumer collection

        const consumerDetails = await Consumer.findOne({consumerId:_id});
        if (!consumerDetails) {
            return res.status(400).send({status:0,msg:"failed",desc:"not found this consumer profile"});
        }
        if (consumerDetails.consumerId !== _id ) {
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized person try  to create order"})
        }
        //check valid adress or not

        const deliveryAddress = await ConsumerAddress.findOne({consumerId:_id ,_id:req.body.consumerAddress,isActive:true});
        //consol.log(adressCount)
        if(!deliveryAddress){
            return res.status(400).send({status:0,msg:"failed",desc:"adress not found give valid adress id"});
        }

        // check all product is exist or not with(id,price,name,) 
        const idQuantity = req.body.products;
        const reqProductId = req.body.products.map((item)=>{return item.productId});
        const idPriceName = await Product.find({ _id: { $in:reqProductId},availability:true }).select("_id price productName resturantId");

        const productMap = new Map (idPriceName.map((product)=>[product._id.toString(),product]));

        const finalItem = req.body.products.map((reqProducts)=>{
            const product = productMap.get(reqProducts.productId);
            if (!product) throw new Error(`Invalid product ID: ${reqProducts.productId}`);

            return{
                resturantId:product.resturantId,
                productId: product._id,
                name: product.productName,
                price: product.price,
                quantity: reqProducts.quantity,
                subtotal: product.price * reqProducts.quantity
            }
        });
        
        console.log(finalItem)

        const Amount = finalItem.map((x)=>{return x.subtotal });
        const totalAmount = Amount.reduce((acc,cur)=>{return acc+cur},0)

        const dbResponse = await Order.create({
            consumerId:_id,
            resturantId:req.body.resturantId,
            items:finalItem,
            totalAmount:totalAmount,
            finalAmount:totalAmount,
            deliveryAddress:deliveryAddress,
            payment:{method:req.body.payment.method},
            //deliveryAgentId:,
        })
        if(!dbResponse){
            res.status(500).send({status:0,msg:"failed",desc:"try after sometime",data:null})
        }
        res.status(200).send({status:1,msg:"success",desc:"successfully ordered",data:dbResponse})    
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}


















