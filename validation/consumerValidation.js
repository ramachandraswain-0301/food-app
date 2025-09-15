const {body,param} = require("express-validator") ;
//add profile
const consumerProfileValidator = [
    body("dob")
        .notEmpty().withMessage("please enter dob")
        .isISO8601().withMessage("Date of birth must be a valid date (YYYY-MM-DD)."),
    body("gender")
        .notEmpty().withMessage("please select gender")
        .isIn(["male", "female", "other"]).withMessage("Gender must be either male, female, or other."),
    body("preferedFood")
        .trim()
        .isIn(["veg","nonveg","both"]).withMessage("select only veg ,nonveg both"),
    body("favouriteDishes")
        .trim()
        .isLength({min:4,max:10}).withMessage("favouriteDishes can only store character in between 4 to 10")
]
//update profile
const consumerUpdateProfileValidator =[
    body("userName")
        .optional()
        .trim()
        .isLength({ min: 2, max: 25 }).withMessage("username must be between 2 and 25 characters"),
    body("dob")
        .optional()
        .isISO8601().withMessage("Date of birth must be a valid date (YYYY-MM-DD)."),
    body("gender")
        .optional()
        .isIn(["male", "female", "other"]).withMessage("Gender must be either male, female, or other."),
    body("preferedFood")
        .optional()
        .trim()
        .isIn(["veg","nonveg","both"]).withMessage("select only veg ,nonveg both"),
    body("favouriteDishes")
        .optional()
        .trim()
        .isLength({min:4,max:10}).withMessage("favouriteDishes can only store character in between 4 to 10")

]
// add address
const addAddressValidator = [
    body("houseNumber")
       .optional()
       .isAlphanumeric().withMessage("housenumber only contain alpha_numeric"),
    body("streetName")
       .trim()
       .notEmpty().withMessage("add your Stret or village name")
       .isLength({ min: 5, max: 15}).withMessage("streetName must be 5 to 15 characters")
       .matches(/^[A-Za-z\s]+$/).withMessage("streetName must contain only letters and spaces"),
    body("state")
       .trim()
       .notEmpty().withMessage("add your state name")
       .matches(/^[A-Za-z\s]+$/).withMessage("stateName must contain only letters and spaces"),
    body("postalCode")
        .notEmpty().withMessage("must add your pincode")
        .isPostalCode("IN"),
    body("addressType")
        .optional()
        .trim()
        .isIn(["home","work","other"]).withMessage("select home/work/other"),
    body("landmark")
        .trim()
        .notEmpty().withMessage("must add a landmark")
        .isLength({ min: 5 ,max: 50 }).withMessage("landmark 5 to 50 characters"),
    body("contactPersonName")
        .optional()
        .trim()
        .isLength({ min: 4, max: 15}).withMessage("contactPersonName must be 5 to 15 characters")
        .matches(/^[A-Za-z\s]+$/).withMessage("contactPersonName must contain only letters and spaces"),
    body("contactPersonMobile")
        .optional()
        .trim()
        .isMobilePhone("en-IN").withMessage("Invalid Indian mobile number"),   
]

//remove adress

const removeAddress =[
    param("addressId")
       .isMongoId().withMessage("enter correct addressId (mongodBId)")
]

/*edit address

const editAddressValidator = [
    body("houseNumber")
       .optional()
       .isAlphanumeric().withMessage("housenumber only contain alpha_numeric"),
    body("streetName")
       .trim()
       .notEmpty().withMessage("add your Stret or village name")
       .isLength({ min: 5, max: 15}).withMessage("streetName must be 5 to 15 characters")
       .matches(/^[A-Za-z\s]+$/).withMessage("streetName must contain only letters and spaces"),
    body("state")
       .trim()
       .notEmpty().withMessage("add your state name")
       .matches(/^[A-Za-z\s]+$/).withMessage("stateName must contain only letters and spaces"),
    body("postalCode")
        .notEmpty().withMessage("must add your pincode")
        .isPostalCode("IN"),
    body("addressType")
        .optional()
        .trim()
        .isIn(["home","work","other"]).withMessage("select home/work/other"),
    body("landmark")
        .trim()
        .notEmpty().withMessage("must add a landmark")
        .isLength({ min: 5 ,max: 50 }).withMessage("landmark 5 to 50 characters"),
    body("contactPersonName")
        .optional()
        .trim()
        .isLength({ min: 4, max: 15}).withMessage("contactPersonName must be 5 to 15 characters")
        .matches(/^[A-Za-z\s]+$/).withMessage("contactPersonName must contain only letters and spaces"),
    body("contactPersonMobile")
        .optional()
        .trim()
        .isMobilePhone("en-IN").withMessage("Invalid Indian mobile number"),   
]*/

module.exports = {consumerProfileValidator,consumerUpdateProfileValidator,addAddressValidator,removeAddress}