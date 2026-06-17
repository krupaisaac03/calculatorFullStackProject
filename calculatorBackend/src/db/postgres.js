/**
 * Module: src/db/postgres.js
 * Description: Sequelize setup and connection helper for PostgreSQL.
 * Feature: used for storing user data
 */
const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: "postgres",
    }
);

async function connectDBP() {
    try {
        await sequelize.authenticate();
        console.log("PostgreSQL Connected Successfully...");

        await sequelize.sync();
        console.log("Tables synchronized successfully...");
        
    } catch (error) {
        console.error("PostgreSQL Connection Error:", error);
    }
}

module.exports = { sequelize, connectDBP };