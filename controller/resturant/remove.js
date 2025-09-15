
const Resturant= require ("../../models/resturant.js");


exports.removeResturant = async(req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user;
        const resturantId = req.params.resturantId
        console.log(resturantId)
        if(!role || ! _id){
            return res.status(400).send({status:0,msg:"failed",desc:"not found required data from jwt",data:null});
        };
        if(role !== "resturantOwner"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthrized person (need ResturantOwner)"})
        }
        const resturantDetails = await Resturant.findOne({ownerId:_id,_id:resturantId,isActive:true,isDeleted:false})
        if(_id !== resturantDetails.ownerId.toString() ){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthorized to remove",data:null})
        };

        const dbResponse = await Resturant.findOneAndUpdate({_id:resturantId},{$set:{isDeleted:true}})
        if(!dbResponse){
            return res.status(400).send({status:0,msg:"failed",desc:"try after some time",data:null});
        }
        return res.status(200).send({status:1,msg:"success",desc:"resturant successfully removed",data:null}) ;
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}