"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const auth_validator_1 = require("../validators/auth.validator");
const auth_service_1 = require("../services/auth.service");
const register = async (req, res) => {
    try {
        const validation = auth_validator_1.registerSchema.safeParse(req.body);
        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Invalid registration information",
                errors: validation.error.flatten()
            });
            return;
        }
        const user = await (0, auth_service_1.registerUser)(validation.data);
        res.status(201).json({
            success: true,
            message: "Account created successfully",
            data: { user }
        });
    }
    catch (error) {
        if (error instanceof Error &&
            error.message === "EMAIL_ALREADY_EXISTS") {
            res.status(409).json({
                success: false,
                message: "An account with this email already exists"
            });
            return;
        }
        console.error("Registration error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to create account"
        });
    }
};
exports.register = register;
const login = async (req, res) => {
    try {
        const validation = auth_validator_1.loginSchema.safeParse(req.body);
        if (!validation.success) {
            res.status(400).json({
                success: false,
                message: "Invalid login information"
            });
            return;
        }
        const result = await (0, auth_service_1.loginUser)(validation.data);
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result
        });
    }
    catch (error) {
        if (error instanceof Error &&
            error.message === "INVALID_CREDENTIALS") {
            res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
            return;
        }
        if (error instanceof Error &&
            error.message === "ACCOUNT_INACTIVE") {
            res.status(403).json({
                success: false,
                message: "Your account is inactive"
            });
            return;
        }
        console.error("Login error:", error);
        res.status(500).json({
            success: false,
            message: "Unable to log in"
        });
    }
};
exports.login = login;
