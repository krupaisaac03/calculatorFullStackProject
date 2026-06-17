/**
 * Module: src/controllers/calculatorHistory.controller.js
 * Description: Controller to fetch a user's calculator history from MongoDB.
 * Feature - Gets the history from the database.
 */
const Calculator = require("../models/calculator.model");

async function calculatorHistoryController(req, res) {
  try {
    const userId = req.user.id; // 👈 from JWT middleware

    const history = await Calculator.find({ userId });

    res.status(200).json(history);
  } catch (error) {
    console.error("HISTORY ERROR:", error);
    res.status(500).json({ error: error.message });
  }
}

module.exports = calculatorHistoryController;