const { StockBatch, Product } = require("../models");

const addStock = async(req, res) => {
    try {
        const { productId, quantity } = req.body;

        if(!productId || !quantity || quantity <= 0) {
            return res.status(400).json({ message: "Valid productId and quantity are required" });
        }

        const product = await Product.findByPk(productId);

        if(!product) {
            return res.status(404).json({ message: "Product not found" });
        }
         
        const batch = await StockBatch.create({
            productId,
            quantity,
            remainingQuantity: quantity
        });

       return res.status(201).json(batch);

    } catch (error) {
       return res.status(500).json({ message: error.message });
    }
};

module.exports = { addStock };