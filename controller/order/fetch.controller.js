//const User = require("../../models/user.js");

const Order = require ("../../models/order.js");
const {redis} = require("../../config/redis.js")

const { matchedData } = require('express-validator');

exports.fetchOrder = async (req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user ;
        //const reqorderData = req.body ;//(restaurantId,products.*.productId,"products.*.quantity",consumerAddress)
        //check role from jwt

        if(!(role === "consumer" || role === "resturantOwner")){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized person try  to create order"})
        }
        
        if (role === "consumer"){
            let orders = await redis.lrange(`user:${_id}:orders`, 0, -1);
            if (orders.length > 0) {
                const orderHistory=orders.map(JSON.parse);
                return res.status(200).send({status:1,msg:"success",desc:"successfully ordered",data:orderHistory})
            }
            const orderHistory = await Order.find({consumerId:_id});
            if (!orderHistory) {
                return res.status(400).send({status:0,msg:"failed",desc:"start your first order"});
            }else{
                for (const order of orderHistory) {
                    await redis.rpush(`user:${_id}:orders`, JSON.stringify(order));
                }
                return res.status(200).send({status:1,msg:"success",desc:"successfully ordered",data:orderHistory})
            }
        }else{
            let orders = await redis.lrange(`user:${_id}:orders`, 0, -1);
            if (orders.length > 0) {
                const orderHistory=orders.map(JSON.parse);
                return res.status(200).send({status:1,msg:"success",desc:"successfully ordered",data:orderHistory})
            }
            const orderHistory = await Order.findAll({resturantId:_id});
            if (!orderHistory) {
                return res.status(400).send({status:0,msg:"failed",desc:"not found any order in your resturant"});
            }else{
                for (const order of orderHistory) {
                    await redis.rpush(`user:${_id}:orders`, JSON.stringify(order));
                }
                return res.status(200).send({status:1,msg:"success",desc:"successfully ordered",data:orderHistory})
            }
        }  
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}


















