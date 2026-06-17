/**
 * Module: src/models/calculator.model.js
 * Description: Mongoose model for storing calculator operations and results.
 * features:
 * - stores the calculator operation data.
 */
const mongoose = require('mongoose');

const calculatorSchema = new mongoose.Schema({
  userId: Number,
  username: String,
  num1: Number,
  num2: Number,
  operation: String,
  result: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const calculatorModel = mongoose.model('Calculator', calculatorSchema);

module.exports = calculatorModel;