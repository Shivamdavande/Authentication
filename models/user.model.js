const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true,
    },
    email: {
        type: String,
        require: true,
        unique: true,
    },
    number: {
        type: String,
        require: true,
        unique: true,
        minlength: 10,
        maxlength: 10,
    },
    password: {
        type: String,
        require: true
    }
},
    {
        timestamps: true,
    }
)


const UserModel = mongoose.model("user", userSchema);

module.exports = UserModel;