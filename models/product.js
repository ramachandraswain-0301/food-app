const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    resturantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true
    },
    category: {
      type: String,
      required: true,
      trim: true,
      enum:[]
    },
    productName: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ""
    },
    price: {
      type: Number,
      required: true
    },
    isVeg: {
      type: Boolean,
      default: true
    },
    availability: {
      type: Boolean,
      default: true
    },
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);
module.exports = Product
