const mongoose = require('mongoose');
const Product = require('./models/product');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI);

const products = [
  {
    name: "Men's Casual Shirt",
    category: "men",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c"
  },
  {
    name: "Women's Summer Dress",
    category: "women",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1"
  },
  {
    name: "Wireless Headphones",
    category: "electronics",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
  }
];

async function seed() {
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log("Products seeded");
  process.exit();
}

seed();
