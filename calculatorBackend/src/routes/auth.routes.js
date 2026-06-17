/**
 * Module: src/routes/auth.routes.js
 * Description: Authentication routes for user registration and login.
 * EndPoints:
 *  - register - /api/auth/register
 *  - login - /api/auth/login
 * Features:
 *  - Sets the path for communication between route and controller. 
 *  - The controller will consist of all the logical functionality of the specific route
 */
const express = require('express')
const authController = require('../controllers/auth.controller')
const { registerUser } = require('../controllers/auth.controller')
const { loginUser } = require('../controllers/auth.controller')
const route = express();

//api link: http://localhost:8000/api/auth/register
route.post('/register', registerUser)

// api link: http://localhost:8000/api/auth/login
route.post('/login', loginUser)

module.exports = route;