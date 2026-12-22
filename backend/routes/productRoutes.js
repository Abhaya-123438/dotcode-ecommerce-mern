const express = require("express");
const router = express.Router();

const { getAllProducts} = require("../controllers/productController");

// get all products routes
router.get("/", getAllProducts);

module.exports = router;