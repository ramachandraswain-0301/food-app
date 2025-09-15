const {body,param} = require ("express-validator")

exports.addValidator =[
    body("resturantName")
        .trim()
        .notEmpty().withMessage("Restaurant name is required")
        .isLength({ min: 2, max: 25 }).withMessage("Name must be between 2 and 25 characters"),
    body("description")
        .optional()
        .isLength({ max: 100 }).withMessage("Description must not exceed 100 characters"),
    body("mobile")
        .notEmpty().withMessage("Phone number is required")
        .isMobilePhone("en-IN").withMessage("Invalid phone number format"),
    body("address.street")
        .trim()
        .notEmpty().withMessage("Street is required")
        .isLength({ min: 5, max: 15 }).withMessage("Street must be between 5 and 15 characters"),
    body("address.city")
        .optional()
        .isLength({ max: 50 }).withMessage("City name must not exceed 50 characters"),
    body("address.state")
        .notEmpty().withMessage("State is required")
        .isLength({ min: 2, max: 20 }).withMessage("State must be between 2 and 20 characters"),

    body("address.pincode")
        .notEmpty().withMessage("Pincode is required")
        .isPostalCode("IN").withMessage("Invalid pincode format "),

    body("address.landmark")
        .trim()
        .notEmpty().withMessage("Landmark is required")
        .isLength({ min: 5, max: 50 }).withMessage("Landmark must be between 5 and 50 characters"),

]

//update resturant 
exports.updateValidator =[
    body("resturantId")
        .trim()
        .notEmpty().withMessage("Restaurant Id is required"),
    body("resturantName")
        .optional()
        .trim()
        .notEmpty().withMessage("Restaurant name is required")
        .isLength({ min: 2, max: 25 }).withMessage("Name must be between 2 and 25 characters"),
    body("description")
        .optional()
        .isLength({ max: 100 }).withMessage("Description must not exceed 100 characters"),
    body("mobile")
        .optional()
        .notEmpty().withMessage("Phone number is required")
        .isMobilePhone("en-IN").withMessage("Invalid phone number format"),
    body("address.street")
        .optional()
        .trim()
        .notEmpty().withMessage("Street is required")
        .isLength({ min: 5, max: 15 }).withMessage("Street must be between 5 and 15 characters"),
    body("address.city")
        .optional()
        .isLength({ max: 50 }).withMessage("City name must not exceed 50 characters"),
    body("address.state")
        .optional()
        .notEmpty().withMessage("State is required")
        .isLength({ min: 2, max: 20 }).withMessage("State must be between 2 and 20 characters"),

    body("address.pincode")
        .optional()
        .notEmpty().withMessage("Pincode is required")
        .isPostalCode("IN").withMessage("Invalid pincode format "),

    body("address.landmark")
        .optional()
        .trim()
        .notEmpty().withMessage("Landmark is required")
        .isLength({ min: 5, max: 50 }).withMessage("Landmark must be between 5 and 50 characters"),
]

// remove 
exports.removeValidator =[
    param("resturantId")
        .trim()
        .notEmpty().withMessage("RestaurantId is required")
        .isMongoId().withMessage("enter correct addressId (mongodBId)")
   
]

//fetch 
exports.fetchValidator =[
    param("resturantId")
        .trim()
        .notEmpty().withMessage("RestaurantId is required")
        .isMongoId().withMessage("enter correct addressId (mongodBId)")
           
]