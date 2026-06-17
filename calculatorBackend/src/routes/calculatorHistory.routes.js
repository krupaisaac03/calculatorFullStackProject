/**
 * Module: src/routes/calculatorHistory.routes.js
 * Description: Routes for fetching a user's calculator history.
 * EndPoints:
 *  - calculatorHistory : /api/calculator/history/
 * Features:
 *  - Sets the path for communication between route and controller. 
 *  - The controller will consist of all the logical functionality of the specific route
 */
const express = require('express');
const historyRouter = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const calculatorHistoryController = require('../controllers/calculatorHistory.controller');

historyRouter.get(
  "/",
  authMiddleware,
  calculatorHistoryController
);

module.exports = historyRouter;