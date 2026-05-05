import mongoose from "mongoose";

const orderSchema =
  new mongoose.Schema(
    {
      user: {
        type:
          mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      orderItems: [
        {
          name: String,

          qty: Number,

          price: Number,

          product: {
            type:
              mongoose.Schema.Types.ObjectId,
            ref: "Product",
          },
        },
      ],

      totalPrice: {
        type: Number,
        required: true,
      },

      isPaid: {
        type: Boolean,
        default: false,
      },

      paidAt: {
        type: Date,
      },

    },
    {
      timestamps: true,
    }
  );

const Order =
  mongoose.model(
    "Order",
    orderSchema
  );

export default Order;