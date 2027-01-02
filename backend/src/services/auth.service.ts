
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import { query } from "../config/database";
import {
  RegisterInput,
  LoginInput,
  AuthUser
} from "../types/auth.types";

const getJwtSecret = (): string => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is missing");
  }

  return secret;
};

export const registerUser = async (
  input: RegisterInput
): Promise<AuthUser> => {
  const email = input.email.toLowerCase();

  const existingUser = await query(
    "SELECT id FROM users WHERE email = $1",
    [email]
  );

  if (existingUser.rows.length > 0) {
    throw new Error("EMAIL_ALREADY_EXISTS");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);

  const result = await query(
    `INSERT INTO users
      (full_name, email, password_hash)
     VALUES ($1, $2, $3)
     RETURNING id, full_name, email`,
    [input.fullName, email, passwordHash]
  );

  return result.rows[0] as AuthUser;
};

export const loginUser = async (
  input: LoginInput
): Promise<{ user: AuthUser; token: string }> => {
  const email = input.email.toLowerCase();

  const result = await query(
    `SELECT id, full_name, email, password_hash, is_active
     FROM users
     WHERE email = $1`,
    [email]
  );

  const user = result.rows[0];

  if (!user) {
    throw new Error("INVALID_CREDENTIALS");
  }

  if (!user.is_active) {
    throw new Error("ACCOUNT_INACTIVE");
  }

  const passwordMatches = await bcrypt.compare(
    input.password,
    user.password_hash
  );

  if (!passwordMatches) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const authUser: AuthUser = {
    id: user.id,
    full_name: user.full_name,
    email: user.email
  };

  const token = jwt.sign(
    { sub: user.id },
    getJwtSecret(),
    { expiresIn: "15m" }
  );

  return {
    user: authUser,
    token
  };
};

