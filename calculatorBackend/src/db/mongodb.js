/**
 * Module: src/db/mongodb.js
 * Description: Mongoose connection helper for MongoDB.
 * Feature : Used for storing the calculation history
 */
const mongoose = require('mongoose')

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("DB Connected Successfully...");
        
    } catch (error) {
        console.log("Connection Error in MongoDB",error);
    }
}

module.exports = connectDB;