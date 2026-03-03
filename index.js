require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const sequelize = require("./src/config/db");
const models = require("./src/models/index");

const productRoutes = require("./src/routes/productRoutes");
const stockRoutes = require("./src/routes/stockRoutes");
const orderRoutes = require("./src/routes/orderRoutes");

app.use(express.json());

app.use("/products", productRoutes);
app.use("/stock", stockRoutes);
app.use("/orders", orderRoutes);

sequelize.sync()
.then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
})
 .catch((error) => {
  console.error("Database connection failed:", error)
 });