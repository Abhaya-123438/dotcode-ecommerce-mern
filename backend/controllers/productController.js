const Product = require("../models/Product");

// get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        console.log(products);

        res.send(200).json(
            {
                success: true,
                count: products.length,
                data: products
            }
        );
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                message: error.message
            }
        );
    }
}

module.exports = {getAllProducts};