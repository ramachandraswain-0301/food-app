const {Consumer} = require("../../models/consumer.js")
const User =require("../../models/user.js")

async function createProfile (req,res){
    try{
        const user = req.user;
        //console.log("data recived from req that given by jwt verify ,consumer create profilre controller",user)
        if(user.role !== "consumer"){
            return res.status(401).send({status:0,msg:"failed",desc:"unauthorized persons for create consumer profile"})
        }
        const existingData = await User.findOne({userName:user.userName,mobile:user.mobile});
        if(!existingData){
            res.status(401).send({status:0,msg:"failed",desc:"try after sometime",data:null})
        }
        const consumerIsExist = await Consumer.findOne({consumerId:user._id,mobile:user.mobile});
        if(consumerIsExist){
            return res.status(401).send({status:0,msg:"failed",desc:"already exist consumer profile",data:null})
        }
        const dbResponse = await Consumer.create({
            userName:existingData.userName,
            consumerId:user._id,
            email:existingData.email,
            mobile:existingData.mobile,
            dob:req.body.dob,
            gender:req.body.gender,
            preferedFood:req.body.preferedFood,
            favouriteDishes:req.body.favouriteDishes
        });
        if(!dbResponse){
            return res.status(400).send({status:0,msg:"failed",desc:"unable to store your data, try agin",data:null})
        }
        res.status(200).send({status:1,msg:"success",desc:"you successfully created your consumer ac",data:dbResponse})
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}

module.exports = createProfile