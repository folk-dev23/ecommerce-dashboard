const mongoose = require('mongoose');
const Product = require('../models/Product');
const Order = require('../models/Order');

const products = [
  { name: 'iPhone 15 Pro', category: 'Electronics', price: 45900, stock: 50 },
  { name: 'Samsung Galaxy S24', category: 'Electronics', price: 38900, stock: 40 },
  { name: 'Nike Air Max', category: 'Fashion', price: 4500, stock: 100 },
  { name: 'Adidas Ultraboost', category: 'Fashion', price: 5200, stock: 80 },
  { name: 'Sony WH-1000XM5', category: 'Electronics', price: 12900, stock: 30 },
  { name: 'IKEA Desk', category: 'Furniture', price: 3500, stock: 20 },
  { name: 'Dyson V15', category: 'Appliances', price: 18900, stock: 15 },
  { name: 'Levi\'s 501', category: 'Fashion', price: 2200, stock: 120 },
];

const customers = [
  'สมชาย ใจดี', 'สมหญิง รักดี', 'วิชัย มานะ',
  'นภา สวยงาม', 'ประสิทธิ์ เก่งมาก', 'มานี มีสุข',
];

const statuses = ['pending', 'processing', 'completed', 'cancelled'];

const randomBetween = (min, max) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const seedDB = async (mongoUri) => {
  await mongoose.connect(mongoUri);
  console.log('✅ Connected for seeding');

  await Product.deleteMany({});
  await Order.deleteMany({});

  const createdProducts = await Product.insertMany(products);
  console.log(`✅ Inserted ${createdProducts.length} products`);

  const orders = [];
  const now = new Date();

  for (let i = 0; i < 200; i++) {
    const product = createdProducts[randomBetween(0, createdProducts.length - 1)];
    const quantity = randomBetween(1, 5);
    const daysAgo = randomBetween(0, 180);
    const orderDate = new Date(now);
    orderDate.setDate(orderDate.getDate() - daysAgo);

    orders.push({
      product: product._id,
      customer: customers[randomBetween(0, customers.length - 1)],
      quantity,
      total: product.price * quantity,
      status: statuses[randomBetween(0, statuses.length - 1)],
      createdAt: orderDate,
    });
  }

  await Order.insertMany(orders);
  console.log(`✅ Inserted ${orders.length} orders`);

  console.log('🌱 Seed completed!');
};

module.exports = seedDB;