const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const StockBatch = sequelize.define("StockBatch", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
   productId: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    remainingQuantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    receivedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
});

module.exports = StockBatch;