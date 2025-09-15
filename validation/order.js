const {body,param} = require("express-validator") ;

exports.createOrderValidator = [
  body("resturantId")
    .notEmpty().withMessage("Restaurant ID is required")
    .isMongoId().withMessage("Invalid restaurant ID"),

  body("products")
    .isArray({ min: 1 }).withMessage("Products must be a non-empty array"),

  body("products.*.productId")
    .notEmpty().withMessage("Product ID is required")
    .isMongoId().withMessage("Invalid product ID"),

  body("products.*.quantity")
    .notEmpty().withMessage("Quantity is required")
    .isInt({ gt: 0 }).withMessage("Quantity must be at least 1"),

  body("consumerAddress")
    .notEmpty().withMessage("Consumer address is required")
    .isMongoId().withMessage("Invalid consumer address"),

  body("payment.method")
    .isIn(["COD", "CARD", "UPI", "WALLET"])
    .withMessage("Invalid payment method"),
];




exports.updateOrderValidator = [

];