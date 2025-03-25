const JWT = require("jsonwebtoken")
require("dotenv").config();
const JWT_SECRET = process.env.JWT_SECRET;

function authenticateJwt (req, res, next) {
    const token = req.headers.authorization.split(" ")[1];;
    if(token){
        JWT.verify(token, JWT_SECRET, (err, decode) =>{
            if (err) {
                return res.status(400).json({ message: "invalid token", error: err.message});
            } else {
                req.userId = decode.id;
                next();
            }
        })
    } else {
        return res.status(401).json({ message: "Access Denied. No Token Provided!"})
    }
}

module.exports = authenticateJwt