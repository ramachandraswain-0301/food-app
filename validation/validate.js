const { validationResult } = require("express-validator")
function validate (req,res,next){
    const errors = validationResult(req);
    //console.log(errors)
    if(!errors.isEmpty()){
        const messages = errors.array().map(err => err.msg)
        res.status(401).send({status:0,msg:"failed",desc:messages,data:null})
    }else{
        next()
    }
}

module.exports = validate