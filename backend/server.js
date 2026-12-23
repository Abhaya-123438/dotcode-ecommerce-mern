const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./config/db");

const productRoutes = require("./routes/productRoutes");

// setup the server
const app = express();

// app will use these 2 inbuilt middleware
app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);

const startServer = async () => {
    await connectDB();

    app.listen(process.env.PORT, () => {
        console.log("Server is running..");
    });
}
startServer();