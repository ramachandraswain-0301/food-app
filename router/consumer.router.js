const express = require("express") ;
const router = express.Router();
const consumerValidation = require("../validation/consumerValidation.js")
const validate = require ("../validation/validate.js")
const createProfile = require("../controller/consumer/createProfile.js")
const { fetchProfile }= require("../controller/consumer/fetchProfile.js");
const updateProfile = require("../controller/consumer/updateConsumerProfile.js")
const address = require("../controller/consumer/address.js")

const {verifyToken} = require("../utils/jwtTokenSignVerify.js");

//router.use(verifyToken)

//profile related
router.post("/addprofile",verifyToken,consumerValidation.consumerProfileValidator,validate,createProfile)
router.get("/getprofile",verifyToken,fetchProfile)
router.put("/updateprofile",verifyToken,consumerValidation.consumerUpdateProfileValidator,validate,updateProfile)
//router.delete("/deleteProfile",verifyToken,)

//adress related
router.post("/addaddress",verifyToken,consumerValidation.addAddressValidator,validate,address.addAddress);
router.put("/removeAddress/:addressId",verifyToken,consumerValidation.removeAddress,validate,address.removeAddress)


//router.get("/ressturant/:rid/product/pid",findresturantwithproduct)

module.exports =  router