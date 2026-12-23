const Product = require("../models/Product");

// get all products
const getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();

        res.status(200).json(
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
};

// create product
const createProducts = async (req, res) => {
    try {
        const { name, description, price, stock, category } = req.body;

        const newProduct = await Product.create({
            name, description, price, stock, category
        });

        res.status(201).json({
            success: true,
            message: "product created successfully",
            data: newProduct
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                message: error.message
            }
        );
    }
};

// get single product
const getSingleProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        res.status(200).json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json(
            {
                success: false,
                message: error.message
            }
        );
    }
};

// update single product
const updateSingleProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description, price, stock } = req.body;

        const product = await Product.findById(id);

        product.name = name || product.name;
        product.description = description || product.description;
        product.price = price || product.price;
        product.stock = stock || product.stock;

        await product.save();

        res.status(200).json({
            success: true,
            message: "updated successfully",
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: true,
            message: error.message
        });
    }
};

// delete product by id
const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const product = await Product.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: product
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    getAllProducts,
    createProducts,
    getSingleProduct,
    updateSingleProduct,
    deleteProduct
};
