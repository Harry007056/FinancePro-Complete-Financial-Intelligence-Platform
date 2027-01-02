"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const getJwtSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is missing");
    }
    return secret;
};
const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(401).json({
                success: false,
                message: "Authentication required"
            });
            return;
        }
        const token = authHeader.split(" ")[1];
        const decoded = jsonwebtoken_1.default.verify(token, getJwtSecret());
        if (typeof decoded === "string" ||
            typeof decoded.sub !== "string") {
            res.status(401).json({
                success: false,
                message: "Invalid authentication token"
            });
            return;
        }
        req.user = {
            id: decoded.sub
        };
        next();
    }
    catch {
        res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token"
        });
    }
};
exports.authenticate = authenticate;
