const mongoose = require("mongoose");

mongoDbUrl = process.env.mongoDbUrl ;
//console.log(mongoDbUrl);


connectDb = async ()=>{
    try{
        await mongoose.connect(mongoDbUrl);
        console.log("mongoDb database is connected ")
    }catch(err){
        console.log("database connection error",err)
    }
} ;

module.exports = connectDb ;

