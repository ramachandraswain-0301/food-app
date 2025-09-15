const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    userName:{
        type: String ,
        required: true ,
        minLength:  4,
        maxLenght: 25,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true
        
    },
    mobile:{
        type:Number,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
        minlength:6
    },
    role:{
        type:String,
        enum:["admin","consumer","resturantOwner","deliveryAgent"],
        required:true,
        default:"consumer"
    }
},{ timestamps: true })

const User = mongoose.model("User",userSchema)

module.exports = User ;