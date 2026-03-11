// Seed script for sample data.
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const connectDB = require('../config/db');
const env = require('../config/env');

const Category = require('../models/category.model');
const Product = require('../models/product.model');
const Employee = require('../models/employee.model');
const Customer = require('../models/customer.model');
const Order = require('../models/order.model');
const OrderDetail = require('../models/orderDetail.model');

function readSeed(fileName) {
  const filePath = path.join(__dirname, '..', 'seeds', fileName);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

async function seed() {
  await connectDB();

  await Promise.all([
    Category.deleteMany({}),
    Product.deleteMany({}),
    Employee.deleteMany({}),
    Customer.deleteMany({}),
    Order.deleteMany({}),
    OrderDetail.deleteMany({})
  ]);

  const categoriesSeed = readSeed('categories.seed.json');
  const productsSeed = readSeed('products.seed.json');
  const employeesSeed = readSeed('employees.seed.json');
  const customersSeed = readSeed('customers.seed.json');
  const ordersSeed = readSeed('orders.seed.json');
  const orderDetailsSeed = readSeed('orderDetails.seed.json');

  const categories = await Category.insertMany(categoriesSeed);
  const categoryMap = new Map(categories.map((c) => [c.name, c._id]));

  const productsPayload = productsSeed.map((p) => ({
    name: p.name,
    model: p.model,
    madeBy: p.madeBy,
    price: p.price,
    stock: p.stock,
    imageUrl: p.imageUrl,
    description: p.description,
    isActive: p.isActive,
    categoryId: categoryMap.get(p.categoryName)
  }));
  const products = await Product.insertMany(productsPayload);
  const productMap = new Map(products.map((p) => [p.model, p]));

  const employeesPayload = await Promise.all(
    employeesSeed.map(async (e) => ({
      ...e,
      password: await bcrypt.hash(e.password, env.bcryptSaltRounds)
    }))
  );
  await Employee.insertMany(employeesPayload);

  const customersPayload = await Promise.all(
    customersSeed.map(async (c) => ({
      ...c,
      password: await bcrypt.hash(c.password, env.bcryptSaltRounds)
    }))
  );
  const customers = await Customer.insertMany(customersPayload);
  const customerMap = new Map(customers.map((c) => [c.email, c._id]));

  const ordersPayload = ordersSeed.map((o) => ({
    customerId: customerMap.get(o.customerEmail),
    status: o.status,
    totalAmount: o.totalAmount,
    createdAt: new Date(o.createdAt),
    paidAt: o.paidAt ? new Date(o.paidAt) : null
  }));
  const orders = await Order.insertMany(ordersPayload);
  const orderMap = new Map(ordersSeed.map((o, idx) => [o.seedKey, orders[idx]._id]));

  const orderDetailsPayload = orderDetailsSeed.map((item) => {
    const product = productMap.get(item.productModel);
    return {
      orderId: orderMap.get(item.orderSeedKey),
      productId: product._id,
      productNameSnapshot: product.name,
      priceSnapshot: item.priceSnapshot,
      quantity: item.quantity,
      subTotal: item.priceSnapshot * item.quantity
    };
  });
  await OrderDetail.insertMany(orderDetailsPayload);

  // eslint-disable-next-line no-console
  console.log('Seed completed successfully');
  process.exit(0);
}

seed().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('Seed failed:', error);
  process.exit(1);
});
