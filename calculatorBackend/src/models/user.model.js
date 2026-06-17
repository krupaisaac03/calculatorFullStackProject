/**
 * Module: src/models/user.model.js
 * Description: Sequelize `User` model definition for PostgreSQL.
 * Feature:
 * - Stores the User releated data such as user credentials.
 */
const { DataTypes } = require("sequelize");
const { sequelize } = require("../db/postgres");

const User = sequelize.define("User", {
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
});

module.exports = User;