const User = require("../../models/user.js");
const {hashPassword} = require ("../../utils/hashPasswordAndMatch.js") 


async function registered (req,res){
    try{
        const {userName,email,mobile,password,role} =  req.body ;
        const existingUser = await User.findOne({$or:[{mobile:mobile},{email:email}]});
        //console.log(existingUser)
        if(existingUser){
            if(existingUser.mobile || existingUser.email ){
                return res.status(400).send({status:0,msg:"failed",desc:"already email or mobile exist",data:null});
            }
        }
        const hashed = await hashPassword(password)
        const dbResponse = await User.create({
            userName,
            email,
            mobile,
            password:hashed,
            role
        })
       // console.log("dB response after register an user ",dbResponse)
       if(!dbResponse){
        return res.status(400).send({status:0,msg:"failed",desc:"unable to register try after sometime",dfata:null})
       }else if(dbResponse){
        res.status(200).send({status:1,msg:"sucess",desc:"registration success",data:{name:dbResponse.userName,id:dbResponse._id}})
       };
    }catch(err){
        res.status(500).send({status:0,msg:"failed",desc:err.message,data:null});
    }
}

module.exports = registered;