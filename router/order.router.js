const express = require("express");
const router = express.Router();

const {verifyToken} = require("../utils/jwtTokenSignVerify.js");

const {createOrderValidator} = require("../validation/order.js")
const validate = require ("../validation/validate.js") ;

const {createOrder} =require("../controller/order/create.controller.js");
const {fetchOrder} =require("../controller/order/fetch.controller.js")






router.post("/create",verifyToken,createOrderValidator,validate,createOrder);

router.post("/update",verifyToken,);
router.post("/remove",verifyToken,);
router.get("/fetch",verifyToken,fetchOrder)

module.exports = router