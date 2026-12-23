const express = require("express");
const router = express.Router();

const {
    getAllProducts,
    createProducts,
    getSingleProduct,
    updateSingleProduct,
    deleteProduct
} = require("../controllers/productController");

// get all products routes
router.get("/", getAllProducts);
//craete products
router.post("/create", createProducts);
// get single product by id
router.get("/getbyid/:id", getSingleProduct);
// update single product
router.put("/update/:id", updateSingleProduct);
// delete single product
router.delete("/delete/:id", deleteProduct);

module.exports = router;