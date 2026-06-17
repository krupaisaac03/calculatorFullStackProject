/**
 * Module: src/controllers/auth.controller.js
 * Description: Handlers for user registration and login; 
 * issues JWTs via cookies.
 * Endpoints:
 * - POST /api/auth/register: Registers a new user and issues a JWT in a cookie.
 * - POST /api/auth/login : Logins the exisiting user by accessing a JWT from the cookie
 * Features:
 * - Registers new Users by issuing a JWT and stores in Cookies
 * - Logins new Users by accessing the JWT from cookie storage.
 * 
 * Example body :-
 * - register:-
 *      {
 *          "name" : "TestUser",
 *          "email": "Test@test.com",
 *          "password": "Paassword@password"     
 *      }
 * - Login :-
 *      {
 *          "email" : "Test@test.com",
 *          "password" : "Password@password"
 *      }
 */
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");



async function registerUser(req, res) {
    const { name, email, password } = req.body;

    try {
        const existingUser = await userModel.findOne(
            { where: { email } }
        );

        if (existingUser) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const user = await userModel.create({
            name,
            email,
            password
        });

        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET
        );

        res.cookie("registerToken", token);

        res.status(201).json({
            message: "User Registered Successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: "Server error",
            error: error.message
        });
    }
}

async function loginUser(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({
        where: { email }
    });

    if (!user) {
        return res.status(404).json({
            message: "User not found",
        });
    }

    if (user.password !== password) {
        return res.status(401).json({
            message: "Invalid credentials",
        });
    }

    const token = jwt.sign(
        {   
            id: user.id,
            name: user.name, 
            email: user.email
         },
        process.env.JWT_SECRET
    );

    res.cookie("loginToken", token, {
        httpOnly: true,
        secure: false, // true in production (HTTPS)
        sameSite: "lax", // IMPORTANT for localhost
        path: "/",
    });

    res.status(200).json({
        message: "User logged in successfully",
        user,
    });
}

module.exports = { registerUser, loginUser };