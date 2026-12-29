const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },

        // email is not required, because a mobile login user has no email
        // sparse : true -> unique is checked only for users who have an email
        email: {
            type: String,
            unique: true,
            sparse: true,
            lowercase: true
        },

        phone: {
            type : String,
            unique: true,
            sparse: true
        },

        // id is given by firebase
        firebaseUid: {
            type: String,
            unique: true,
            spare: true
        },

        password: {
            type: String,
            // not required because firebase keeps the password of firebase users
            // password will not come in normal queries, we have to ask for it with .select("+password")
            select: false
        },

        role: {
            type: String,
            enum: ["User", "Admin"],
            default: "User"
        }
    },
    {
        timestamps: true
    }
)
const User = mongoose.model("User", UserSchema)

module.exports = User;