const { Product } = require("../models");

const createProduct = async(req, res) => {
    try {
       const { name } = req.body;

       if(!name) {
        return res.status(400).json({ message: "Product name is required" });
       }

       const product = await Product.create({ name });

      return res.status(201).json(product);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = { createProduct };