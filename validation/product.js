const { body } = require("express-validator");
//create product
exports.createValidator = [
  body("resturantId")
    .isMongoId()
    .withMessage("Invalid restaurant ID"),

  body("category")
    .trim()
    .isString()
    .withMessage("Category must be a string")
    .notEmpty().withMessage("add catagory")
    .withMessage("Category is required"),

  body("productName")
    .isString()
    .withMessage("Product name must be a string")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Product name must be between 2 and 50 characters"),

  body("description")
    .optional()
    .isString()
    .trim()
    .withMessage("Description must be a string"),

  body("price")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a number greater than 0"),

  body("isVeg")
    .optional()
    .isBoolean()
    .withMessage("isVeg must be true or false"),

  body("availability")
    .optional()
    .isBoolean()
    .withMessage("Availability must be true or false")
];

//update product
exports.updateValidator = [
  body("resturantId")
    .isMongoId().withMessage("Invalid restaurant ID"),
  body("productId")
    .isMongoId().withMessage("Invalid product ID"),

  body("category")
    .optional()
    .trim()
    .isString()
    .withMessage("Category must be a string")
    .notEmpty().withMessage("add catagory")
    .withMessage("Category is required"),

  body("productName")
    .optional()
    .isString()
    .withMessage("Product name must be a string")
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage("Product name must be between 2 and 50 characters"),

  body("description")
    .optional()
    .optional()
    .isString()
    .trim()
    .withMessage("Description must be a string"),

  body("price")
    .optional()
    .isFloat({ gt: 0 })
    .withMessage("Price must be a number greater than 0"),

  body("isVeg")
    .optional()
    .isBoolean()
    .withMessage("isVeg must be true or false"),

  body("availability")
    .optional()
    .isBoolean()
    .withMessage("Availability must be true or false")
];
//remove product
exports.removeValidator =[
  body("resturantId")
    .isMongoId().withMessage("Invalid restaurant ID"),
  body("productId")
    .isMongoId().withMessage("Invalid product ID"),
]