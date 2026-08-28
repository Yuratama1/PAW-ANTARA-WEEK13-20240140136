const sequelize = require('../config/database');

const Product = require('./product.model');
const User = require('./user.model');
const Order = require('./order.model');
const OrderItem = require('./order-item.model');

// =========================
// USER -> ORDER
// =========================

User.hasMany(Order, {
  foreignKey: 'userId',
  as: 'orders',
});

Order.belongsTo(User, {
  foreignKey: 'userId',
  as: 'customer',
});

// =========================
// ORDER -> ORDER ITEM
// =========================

Order.hasMany(OrderItem, {
  foreignKey: 'orderId',
  as: 'items',
  onDelete: 'CASCADE',
});

OrderItem.belongsTo(Order, {
  foreignKey: 'orderId',
  as: 'order',
});

// =========================
// PRODUCT -> ORDER ITEM
// =========================

Product.hasMany(OrderItem, {
  foreignKey: 'productId',
  as: 'orderItems',
});

OrderItem.belongsTo(Product, {
  foreignKey: 'productId',
  as: 'product',
});

module.exports = {
  sequelize,
  Product,
  User,
  Order,
  OrderItem,
};