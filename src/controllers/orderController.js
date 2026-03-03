const { Op } = require("sequelize");
const { Order, StockBatch, OrderAllocation, Product, sequelize } = require("../models");

const placeOrder = async(req, res) => {
    const t = await sequelize.transaction();

    try {
       const { productId, quantity } = req.body;

       if(!productId || !quantity || quantity <= 0) {
        await t.rollback();
        return res.status(400).json({ message: "Valid productId and quantity are required" });
       }

       const product = await Product.findByPk(productId);

       if(!product) {
        await t.rollback();
        return res.status(404).json({ message: "Product not found" });
       }

       const batches = await StockBatch.findAll({
        where: {
            productId,
            remainingQuantity: { [Op.gt]: 0 },
        },
        order: [["receivedAt", "ASC"]],
        transaction: t
       });

       const totalAvailable = batches.reduce((sum, b) => sum + b.remainingQuantity, 0);
       if(totalAvailable < quantity) {
        await t.rollback();
        return res.status(400).json({ message: "Insufficient stock" });
       } 

       const order = await Order.create({ productId, quantity}, { transaction: t });

       let remaining = quantity;
       const allocations = [];

       for(const batch of batches) {
        if(remaining <= 0) break;

        const take = Math.min(batch.remainingQuantity, remaining);

        await batch.update(
            { remainingQuantity: batch.remainingQuantity - take },
            { transaction: t }
        );

        allocations.push(
            await OrderAllocation.create(
                { orderId: order.id, batchId: batch.id, quantity: take },
                { transaction: t }
            )
        );

        remaining -= take;
       }

       await t.commit();
       return res.status(201).json({ order, allocations });

    } catch (error) {
        await t.rollback();
        return res.status(500).json({ message: error.message });
    }
};

const getOrder = async(req, res) => {
    try {
       const { id } = req.params;

       const order = await Order.findByPk(id, {
        include: [
            {
                model: Product,
                attributes: ["id", "name"]
            },
            {
                model: OrderAllocation,
                include: [
                    {
                        model: StockBatch,
                        attributes: ["id", "quantity", "receivedAt"]
                    }
                ]
            }
        ]
       });

       if(!order) {
        return res.status(404).json({ message: "Order not found" });
       }

       return res.status(200).json(order);

    } catch (error) {
         return res.status(500).json({ message: error.message });
    }
};

module.exports = { placeOrder, getOrder };