const router = require('express').Router();
const Cart = require('../models/cart');

router.get('/', async (req, res) => {
  let cart = await Cart.findOne();
  if (!cart) cart = await Cart.create({ items: [] });
  res.json(cart);
});

router.post('/add', async (req, res) => {
  const { product } = req.body;
  let cart = await Cart.findOne();

  const index = cart.items.findIndex(i => i.productId == product._id);

  if (index > -1) {
    cart.items[index].quantity += 1;
  } else {
    cart.items.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image
    });
  }

  await cart.save();
  res.json(cart);
});

module.exports = router;
