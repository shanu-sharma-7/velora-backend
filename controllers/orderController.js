import Order from "../models/Order.js";

export async function createOrder(req, res) {

  try {

    const order = await Order.create({
      user: req.user._id,
      orderItems: req.body.orderItems,
      totalPrice: req.body.totalPrice,
    });

    res.json(order);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}

export async function getMyOrders(req, res) {

  try {

    const orders = await Order.find({
      user: req.user._id,
    });

    res.json(orders);

  } catch (error) {

    console.log(error);

    res
      .status(500)
      .json("Something went wrong");

  }

}