import { createOrder } from "../models/orderModel.js";

export const newOrder = (req, res) => {
  const { customer_name, email, total_amount, items } = req.body;
  if (!customer_name || !items || !Array.isArray(items)) {
    return res.status(400).json({ error: "Invalid order payload" });
  }
  createOrder({ customer_name, email, total_amount }, items, (err, result) => {
    if (err) res.status(500).json({ error: err.message || err });
    else res.json({ message: "Order created", orderId: result.orderId });
  });
};
