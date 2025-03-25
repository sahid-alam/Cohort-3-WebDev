const JWT = require("jsonwebtoken");
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;  // ✅ Load secret from .env

function  adminMiddleware(req, res, next) {
    // Implement user auth logic
    const token = req.headers.token;
    if (token){
        JWT.verify(token, JWT_SECRET, (err, decode) => {
            if (err) {
                return res.status(400).json({ message: "invalid token", error: err.message})
            } else {
                req.userID = decode.id
                next();
            }
        })
    } else {
        return res.status(401).json({ message: "Access Denied. No Token Provided!"})
    }
}

module.exports = adminMiddleware;fcJtree