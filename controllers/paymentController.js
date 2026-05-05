import Razorpay from "razorpay";
import crypto from "crypto";

export async function createOrder(req, res) {

  try {

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY,
      key_secret: process.env.RAZORPAY_SECRET,
    });

    const options = {
      amount: req.body.amount * 100,
      currency: "INR",
      receipt: `order_${Date.now()}`,
    };

    const order =
      await razorpay.orders.create(options);

    res.json(order);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}

export function verifyPayment(req, res) {

  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body;

    const body =
      razorpay_order_id +
      "|" +
      razorpay_payment_id;

    const expectedSignature =
      crypto
        .createHmac(
          "sha256",
          process.env.RAZORPAY_SECRET
        )
        .update(body)
        .digest("hex");

    if (
      expectedSignature ===
      razorpay_signature
    ) {

      res.json({
        success: true,
      });

    } else {

      res.status(400).json({
        success: false,
      });

    }

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}