const UserModel = require("../models/user.model");
const bycrupt = require("bcrypt")
const jwt = require("jsonwebtoken");

let registerUserController = async (req, res) => {
    try {
        let { name, email, number, password, } = req.body;

        if (!name || !email || !number || !password) {
            return res.send("chutiya ha kya ladwe");
        }

        //hash password
        const pass = await bycrupt.hash(password, 10);

        let newUser = await UserModel.create({
            name,
            email,
            number,
            password: pass,
        });

        //generate jwt token
        const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET_KEY,
            {
                expiresIn: '2h',
            }
        )

        res.cookie("token", token);

        return res.status(201).json({
            message: "User registered successfully",
            user: newUser,
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "inteernal server error",
        });
    }
}

const loginUserController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Please provide email and password",
            });
        }

        let user = await UserModel.findOne({
            email,
        })

        if(!user){
            return res.status(404).jason({
                message: "User not found",
            })
        }

        let ispasswordmatch = await bycrupt.compare(password, user.password);

        if(!ispasswordmatch){
            return res.status(401).jason({
                message: "Invalid credentials",
            })
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "inteernal server error",
        });
    }
}


module.exports = {
    registerUserController,
    loginUserController,
}