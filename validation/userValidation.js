const {body} = require("express-validator") ;

const userRegisterValidator = [
  body("userName")
    .trim()
    .isString().withMessage("name must be a string")
    .notEmpty().withMessage("userName is required")
    .isLength({ min: 4, max: 25 }).withMessage("username must be between 2 to 25 characters"),

  body("email")
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email format")
    .normalizeEmail(),
  body("mobile")
    .toInt()
    .notEmpty().withMessage("please enter the mobile number")
    .isMobilePhone("en-IN").withMessage("please give a valid mobile number"),
  body("password")
    .trim()
    .notEmpty().withMessage("Password is required")
    .isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("confirmPassword")
    .trim()
    .notEmpty().withMessage("please enter confirmPassword")
    .custom(async (value,{req})=>{
      if(value !== req.body.password){
        throw new Error ("give confirmed password that match with your password ")
      }
      return true
    }),
  body("role")
    .notEmpty().withMessage("must be add role")
    .isIn(["admin","consumer","resturantOwner","deliveryAgent"]).withMessage("role must be admin/consumer/resturant/deliveryAgent"),
];


const userLoginValidator =[
  body("mobile")
    .toInt()
    .notEmpty().withMessage("please enter the mobile number")
    .isMobilePhone("en-IN").withMessage("please give a valid mobile number"),
  body("password")
    .notEmpty().withMessage("enter the Password")
    .isLength({ min: 6 }).withMessage("enter a valid password"),
]

module.exports = {userRegisterValidator ,userLoginValidator}