const express = require("express");
const router = express.Router();

const { addStock } = require("../controllers/stockController");

router.post("/", addStock);

module.exports = router;