const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  price: Number,
  originalPrice: Number,
  rating: Number,
  image: String,
  description: String
});

module.exports = mongoose.model('Product', productSchema);
