/**
 * Module: src/middleware/restriction.middleware.js
 * Description: Express middleware to restrict specific arithmetic operations
 *              based on the user's name initial.
 * Feature: 
 * - This Middleware is responsible for handling the condition.
 * - if the username starts with the letter a -> User is not allowed to perform  addition operation
 * - if the username starts with the letter s -> User is not allowed to perform  Substraction operation
 * - if the username starts with the letter m -> User is not allowed to perform  Multiplication operation
 * - if the username starts with the letter d -> User is not allowed to perform  division operation
 */
const blockedOperations = require('../utils/restriction')
const User = require('../models/user.model')

function restrictOperations(req, res, next){
    const { operation } = req.body;

    const firstLetter = req.user?.name.charAt(0).toLowerCase();

    if(blockedOperations[firstLetter] === operation){
        return res.status(409).json({ error: 'Operation not allowed' });
    }
    next();
}
module.exports = restrictOperations;