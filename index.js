const express = require("express");
const app = express() ;
const cookieParser = require("cookie-parser");
require("dotenv").config();
const {checkRedis} = require("./config/redis.js")

const user = require("./router/user.router.js");
const consumer = require("./router/consumer.router.js");
const resturant = require("./router/resturant.router.js")
const product = require("./router/product.router.js")
const order = require("./router/order.router.js")

// data base connection 
connectDb = require("./config/database.js");
connectDb();
checkRedis();


//application based middleware
app.use(express.json());
app.use(cookieParser());


//routing
app.use("/user",user);
app.use("/consumer",consumer)
app.use("/resturant",resturant);
app.use("/product",product);
app.use("/order",order);




app.listen(6000,()=>{console.log("server is running at 6000 ")})