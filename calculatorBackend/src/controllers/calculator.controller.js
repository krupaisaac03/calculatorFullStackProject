/**
 * Module: src/controllers/calculator.controller.js
 * Description: Controller to perform a calculation and persist 
 * the result.
 * 
 * Note: This controller expects `num1`, `num2`, and `operation`
 * in the request body, and uses the authenticated user's info from `req.user`.
 * 
 * Features:
 *    - Performs basic arithmetic operations (+, -, *, /).
 *    - Saves the calculation details and result to MongoDB.
 *    - Returns the result and saved calculation document in the response.
 * Example Request Body:
 * {
 *   "num1": 10,
 *  "num2": 5,
 *  "operation": "+"
 * }
 */
const calculatorModel = require("../models/calculator.model");
const calculateResult = require("../utils/calculator");

async function calculatorController(req, res) {
  try {
    const { num1, num2, operation } = req.body;

    console.log("Controller hit");
    console.log(req.body);

    const result = calculateResult(num1, num2, operation);

    const calculation = await calculatorModel.create({
      userId: req.user.id,     
      username: req.user.name,    
      num1,
      num2,
      operation,
      result,
    });

    res.status(201).json({ result, calculation });
  } catch (error) {
    console.error("Calculator Error:", error);

    res.status(500).json({
      message: "Error saving calculation",
      error: error.message,
    });
  }
}

module.exports = { calculatorController };