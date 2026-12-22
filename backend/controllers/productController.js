const Product = require("../models/Product");

// get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find().populate()
    } catch (error) {

    }
}