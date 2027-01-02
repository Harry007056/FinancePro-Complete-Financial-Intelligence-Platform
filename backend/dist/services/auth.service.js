"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginUser = exports.registerUser = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const database_1 = require("../config/database");
const getJwtSecret = () => {
    const secret = process.env.JWT_SECRET;
    if (!secret) {
        throw new Error("JWT_SECRET is missing");
    }
    return secret;
};
const registerUser = async (input) => {
    const email = input.email.toLowerCase();
    const existingUser = await (0, database_1.query)("SELECT id FROM users WHERE email = $1", [email]);
    if (existingUser.rows.length > 0) {
        throw new Error("EMAIL_ALREADY_EXISTS");
    }
    const passwordHash = await bcryptjs_1.default.hash(input.password, 12);
    const result = await (0, database_1.query)(`INSERT INTO users
      (full_name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, full_name, email`, [input.fullName, email, passwordHash]);
    return result.rows[0];
};
exports.registerUser = registerUser;
const loginUser = async (input) => {
    const email = input.email.toLowerCase();
    const result = await (0, database_1.query)(`SELECT id, full_name, email, password_hash, is_active
     FROM users
     WHERE email = $1`, [email]);
    const user = result.rows[0];
    if (!user) {
        throw new Error("INVALID_CREDENTIALS");
    }
    if (!user.is_active) {
        throw new Error("ACCOUNT_INACTIVE");
    }
    const passwordMatches = await bcryptjs_1.default.compare(input.password, user.password_hash);
    if (!passwordMatches) {
        throw new Error("INVALID_CREDENTIALS");
    }
    const authUser = {
        id: user.id,
        full_name: user.full_name,
        email: user.email
    };
    const token = jsonwebtoken_1.default.sign({ sub: user.id }, getJwtSecret(), { expiresIn: "15m" });
    return {
        user: authUser,
        token
    };
};
exports.loginUser = loginUser;
