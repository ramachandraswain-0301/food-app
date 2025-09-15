// const {Consumer} =require("../../models/consumer.js")
// exports.fetchProfile=async(req,res)=>{
//     try{
//         const {userName,role,_id,mobile} = req.user;
//         //console.log("consumer fetchprofile ctlr",req.user)
//         if (!role && !mobile){
//             res.status(400).send({status:0,message:"failed",description:"send the role and (mobile or _id )in jwt token",data:null})
//         }
//         if(role==="consumer"){
//             const getProfile = await Consumer.findOne({mobile:mobile});
//             if(!getProfile){
//                 return res.status(400).send({status:0,message:"failed",description:`not found any consumer data with this mobile number-${mobile}`,data:null})
//             }
//             return res.status(200).send({status:1,message:"success",data:getProfile})
//         }else{
//             res.status(401).send({status:0,message:"failed",description:"unauthorized person",data:null})
//         }
//     }catch(err){
//         res.status(500).send({status:0,msg:"failed",description:err.message,data:null})
//     }
// }