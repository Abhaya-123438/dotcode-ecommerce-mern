const mongoose  = require('mongoose')

const orderSchema = new mongoose.Schema(
    {
        userId : {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User",
            required : true
        },

        products : [
            {
                productId : {
                    type : mongoose.Schema.Types.ObjectId,
                    ref : "Product",
                    required : true
                },

                name : String,

                quantity : {
                    type : Number,
                    required : true,
                    min : 0
                },

                price :{
                    type : Number,
                    required : true,
                    min : 0
                }
            }
        ],

        totalAmount : {
            type : Number,
            required : true,
            min : 0
        },

        address: {
            type: String
        },

        paymentMethod : {
            type: String,
            enum: ["cod", "online"],
            default: "cod"
        },

        // these 2 are filled only for online payment 
        razorpayOrderId: String,
        razorpayOrderId: String,

        paymentStatus : {
            type: String,
            enum : ["pending", "paid", "failed"],
            default :"pending"
        },

        orderStatus : {
            type: String,
            enum : ["placed","packaging", "shipped", "delivered", "cancelled"],
            default : "placed"
        }
    },
    { timestamps : true }
)

const Order = mongoose.model("Order", orderSchema)

module.exports = Order