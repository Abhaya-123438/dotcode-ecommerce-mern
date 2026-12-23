require("dotenv").config();

const mongoose = require("mongoose");

const Category = require("./models/Category");
const Product = require("./models/Product");

const addSampleData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("mongoDB connected");

        // create a category
        const category = await Category.findOneAndUpdate(
            {name: "Electronics"},
            {name: "Electronics", description: "electronic product"},
            {upsert: true, new: true}
        );

        // create a product
        await Product.findOneAndUpdate(
            {name: "laptop"},
            {
                name: "laptop",
                description: "gaming laptop",
                price: 40000,
                stock: 10,
                category: category.id
            },
            {upsert: true, new: true}
        );

        await Product.findOneAndUpdate(
            {name: "headphones"},
            {
                name: "headphones",
                description: "wireless headphones",
                price: 45000,
                stock: 10,
                category: category._id
            },
            {upsert: true, new: true}
        );

        console.log('dummy data added...')

        // get all files
        const products = await Product.find();
        console.log(products);
    } catch(error) {
        console.log(error.message)
    } finally {
        await mongoose.disconnect()
    }
}

addSampleData();