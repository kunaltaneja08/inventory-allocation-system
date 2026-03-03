const Product = require("./product");
const StockBatch = require("./stockBatch");
const Order = require("./order");
const OrderAllocation = require("./orderAllocation");
const sequelize = require("../config/db");

Product.hasMany(StockBatch, { foreignKey: "productId" });
StockBatch.belongsTo(Product, { foreignKey: "productId" });

Product.hasMany(Order, { foreignKey: "productId" });
Order.belongsTo(Product, { foreignKey: "productId" });

Order.hasMany(OrderAllocation, { foreignKey: "orderId" });
OrderAllocation.belongsTo(Order, { foreignKey: "orderId" });

StockBatch.hasMany(OrderAllocation, { foreignKey: "batchId" });
OrderAllocation.belongsTo(StockBatch, { foreignKey: "batchId" });

module.exports = {
    Product,
    StockBatch,
    Order,
    OrderAllocation,
    sequelize 
};