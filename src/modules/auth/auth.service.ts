import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import config from "../../config";
import { pool } from "../../config/db";

const loginUser = async (email: string, password: string) => {
  console.log({ email });
  const result = await pool.query(`SELECT * FROM users WHERE email=$1`, [
    email,
  ]);

  console.log({ result });
  if (result.rows.length === 0) {
    return null;
  }
  const user = result.rows[0];

  const match = await bcrypt.compare(password, user.password);

  console.log({ match, user });
  if (!match) {
    return false;
  }

  // JWT Token Authentication
  const token = jwt.sign(
  { name: user.username, email: user.email, role: user.role },
  config.jwtSecret as string,
  { expiresIn: "7d" }
);

  console.log({ token });

  return { token, user };
};

export const authServices = {
  loginUser,
};
