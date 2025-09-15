const express = require("express");
const router = express.Router();

const {verifyToken} = require("../utils/jwtTokenSignVerify.js");
const Resturant = require ("../validation/resturant.js");
const validate = require ("../validation/validate.js") ;

const {addResturant} =require("../controller/resturant/create.js")
const {updateResturant} =require("../controller/resturant/update.js")
const {removeResturant} =require("../controller/resturant/remove.js")
const {fetchResturant} =require("../controller/resturant/fetch.js")







router.post("/add",verifyToken,Resturant.addValidator,validate,addResturant);
router.put("/update",verifyToken,Resturant.updateValidator,updateResturant);
router.delete("/remove/:resturantId",verifyToken,removeResturant);
router.get("/fetch/:resturantId",verifyToken,fetchResturant)

module.exports = router