/**
 * Module: src/routes/calculator.routes.js
 * Description: Route for performing calculations.
 * EndPoints:
 *  - calculate :- /api/calculator/
 * Features:
 *  - Sets the path for communication between route and controller. 
 *  - The controller will consist of all the logical functionality of the specific route
 */
const express = require('express');
const calRoute = express.Router();
const {calculatorController} = require('../controllers/calculator.controller')
const restrictOperations = require('../middleware/restriction.middleware')
const authMiddleware = require('../middleware/auth.middleware')

calRoute.post('/', authMiddleware,restrictOperations,calculatorController)

module.exports = calRoute;