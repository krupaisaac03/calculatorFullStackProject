const express = require('express');
const authRoute = require('./routes/auth.routes')
const calculatorRoute = require('./routes/calculator.routes')
const calculatorHistoryRoute = require('./routes/calculatorHistory.routes')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const app = express()

/**
 * 
 * express.json() - It is a middleware for accepting the data in json format.
 * cookieParser() - It is a middleware for accessing and storing the elements in cookie storage.
 * cors() - It is a middleware used for establishing the communication between tow different ports.
 * 
 */

app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
app.use('/api/auth',authRoute)
app.use('/api/calculator',calculatorRoute)
app.use('/api/calculator/history',calculatorHistoryRoute)



module.exports = app;