const mongoose = require ("mongoose");

const resturantSchema = new mongoose.Schema({
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Reference to restaurant owner (from Register/Auth schema)
        required: true
    },
    resturantName: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        default: ""
    },
    mobile: {
        type: String,
        required: true 
    },
    address: {
        street:{type:String,minLength: 5 ,maxLenght: 15,required:true},
        city: String,
        state:{type:String,required:true,minlength:2,maxlength:20},
        pincode:{type:Number,required:true},
        landmark:{type:String,required:true,minLength: 5,maxLenght: 50}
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
},{ timestamps: true })

const Resturant = mongoose.model("Resturant",resturantSchema);
module.exports= Resturant;
