const mongoose = require('mongoose')

const connectDB = async() => {
    try {
        let res = await mongoose.connect("mongodb://0.0.0.0/auth");

        if(res) {
            console.log("mongoDB connected");
        }
    } catch (error) {
        console.log("error in mongoDB", error)
    }
}

module.exports = connectDB;