/**
 * Module: src/middleware/auth.middleware.js
 * Description: Middleware to validate JWT from cookies and attach the user payload to the request.
 * Feature:
 * - decodes the data and stores the data in user for further operations
 */
const jwt = require('jsonwebtoken');

function authMiddleware(req, res, next) {
     const token = req.cookies.loginToken;
     console.log("COOKIES RECEIVED:", req.cookies);

    if (!token) {
        return res.status(401).json({ message: 'Token required' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
}

module.exports = authMiddleware;