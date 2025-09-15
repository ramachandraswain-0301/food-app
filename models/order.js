const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    consumerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // customer who placed the order
      required: true
    },
    resturantId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Restaurant",
      required: true
    },

    items: [
      {
        productId: { type: mongoose.Schema.Types.ObjectId, ref: "product", required: true },
        name: { type: String, required: true },   // snapshot of food name
        price: { type: Number, required: true },  // snapshot of price at the time of order
        quantity: { type: Number, required: true },
      }
    ],
    totalAmount: {
      type: Number,
      required: true
    }, // subtotal before discounts & charges

    discount: {
      type: Number,
      default: 0
    },

    deliveryFee: {
      type: Number,
      default: 0
    },

    tax: {
      type: Number,
      default: 0
    },

    finalAmount: {
        type: Number,
        required: true
     }, // totalAmount - discount + deliveryFee + tax

     deliveryAddress:{
           type:Object,
          required:true
     },
         

    payment: {
      method: { type: String, enum: ["COD", "CARD", "UPI", "WALLET"], required: true },
      status: { type: String, enum: ["PENDING", "SUCCESS", "FAILED"], default: "PENDING" },
      transactionId: { type: String }
    },

    deliveryAgentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // delivery boy
      default: null
    },

    status: {
      type: String,
      enum: ["PENDING", "ACCEPTED", "PREPARING", "ON_THE_WAY", "DELIVERED", "CANCELLED"],
      default: "PENDING"
    },

     orderedAt: { type: Date, default: Date.now },
     deliveredAt: { type: Date },

     isCancelled: { type: Boolean, default: false },
     cancelReason: { type: String }
}, { timestamps: true });

const Order= mongoose.model("Order", orderSchema);
module.exports = Order;
