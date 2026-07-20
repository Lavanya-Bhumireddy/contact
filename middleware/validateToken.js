const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");

const validateToken = asyncHandler(async (req, res, next) => {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        res.status(401);
        throw new Error("No token provided, user not authorized");
    }

    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(
            token,
            process.env.SECRET_KEY 
        );
        req.user = decoded.user;
        next();
    } catch (err) {
        res.status(401);
        throw new Error("User is not authorized");
    }
});

module.exports = validateToken;