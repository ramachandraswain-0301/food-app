const mongoose = require("mongoose") ;
// consumer profile schema
const consumerProfileSchema = new mongoose.Schema({
    userName:{
        type: String ,
        required: true ,
        minLength: 2 ,
        maxLenght: 25,
        trim:true
    },
    consumerId:{
        type: String,
        ref: "Consumer",
        //type:String,
        required:true,
        unique:true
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
    dob:{
        type:Date,
        required:true,
    },
    gender:{
        type:String,
        enum:["male","female"],
        default:"other"
    },
    adress:{
        type:[Object],
        required:false
    },
    preferedFood:{
        type:String,
        enum:["veg","nonveg","both"],
        required:true
    },
    favouriteDishes:{
        type:[String],
        required:false
    },
    isActive:{
        type:Boolean,
        required:true,
        default:true
    },
    isDeleted:{
        type:Boolean,
        required:true,
        default:false
    }
})
// consumer address schema
const consumerAddressSchema = new mongoose.Schema({
    consumerId:{
        type:String,
        required:true,
    },
    houseNumber:{
        type:String,
        required:false
    },
    streetName:{
        type:String,
        minLength: 5 ,
        maxLenght: 15,
        required:true
    },
    city:{
        type:String,
        required:false
    },
    state:{
        type:String,
        required:true
    },
    postalCode:{
        type:Number,
        required:true
    },
    addressType:{
        type:String,
        required:false,
        enum:["work","home","other"]
    },
    landmark:{
        type:String,
        required:true,
        minLength: 5,
        maxLenght: 50,
    },
    contactPersonName:{
        type:String,
        minLength: 4 ,
        maxLenght: 15,
        required:true,
    },
    contactPersonMobile:{
        type:Number,
        required:true
    },
    isActive:{
        type:Boolean,
        required:true,
        default:true

    },
    isDefault:{
        type:Boolean,
        required:true
    }    
},{ timestamps: true })

const Consumer = mongoose.model("Consumer",consumerProfileSchema)
const ConsumerAddress = mongoose.model("ConsumerAddress",consumerAddressSchema)
module.exports = {Consumer,ConsumerAddress}