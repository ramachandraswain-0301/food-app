const Resturant= require ("../../models/resturant.js");

exports.fetchResturant = async(req,res)=>{
    try{
        const {userName,role,_id,mobile} = req.user;
        const resturantId = req.params.resturantId
        console.log(_id,resturantId)
        if(!role || ! _id){
            return res.status(400).send({status:0,msg:"failed",desc:"not found required data from jwt",data:null});
        };
        if(role !== "resturantOwner"){
            return res.status(400).send({status:0,msg:"failed",desc:"unauthrized person (need ResturantOwner)"})
        }
        const resturantDetails = await Resturant.findOne({ownerId:_id,_id:resturantId,isActive:true,isDeleted:false})
        //console.log(resturantDetails)
        if(!resturantDetails){
            return res.status(400).send({status:0,msg:"failed",desc:"not found any resturant profile",data:null});
        }
        return res.status(200).send({status:1,msg:"success",desc:"resturant successfully fetched",data:resturantDetails}) ;
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null})
    }
}