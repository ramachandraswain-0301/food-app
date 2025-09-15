const express = require("express");
const router = express.Router();

const {verifyToken} = require("../utils/jwtTokenSignVerify.js");
const validate = require ("../validation/validate") ;

const  product = require ("../validation/product.js");
const {createProduct} = require ("../controller/product/create.js");
const {updateProduct} = require ("../controller/product/update.js");
const {removeProduct} = require ("../controller/product/remove.js");







router.post("/create",verifyToken,product.createValidator,validate,createProduct);

router.put("/update",verifyToken,product.updateValidator,validate,updateProduct);
router.delete("/remove",verifyToken,product.removeValidator,validate,removeProduct);


module.exports = router