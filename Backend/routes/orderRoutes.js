const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Cart = require("../models/cart");

// PLACE ORDER (NO PAYMENT)
router.post("/checkout", async (req, res) => {
  try {
    const { userId } = req.body;

    const cart = await Cart.findOne({ userId });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const order = await Order.create({
      userId,
      products: cart.items,
      total: cart.total,
      status: "Order Placed"
    });

    // Clear cart
    cart.items = [];
    cart.total = 0;
    await cart.save();

    res.json({ success: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Checkout failed" });
  }
});

module.exports = router;
