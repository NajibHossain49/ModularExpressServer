import bcrypt from "bcryptjs";
import { pool } from "../../config/db";
// Create new user
const createUser = async (payload: Record<string, unknown>) => {
  const { username, role, email, password } = payload;

  // hashedPassword
  const hashedPass = await bcrypt.hash(password as string, 10);

  const result = await pool.query(
    `INSERT INTO users (username, role,email, password) VALUES ($1, $2, $3,$4) RETURNING *`,
    [username, role, email, hashedPass]
  );
  return result;
};

// Get all users
const allUsers = async () => {
  const result = await pool.query(
    `SELECT * FROM users ORDER BY created_at DESC`
  );
  return result;
};

// Get single user by id
const getUserById = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result;
};

// Update user
const updateUsers = async (username: string, email: string, id: string) => {
  const result = await pool.query(
    `UPDATE users 
       SET username = $1, email = $2, updated_at = CURRENT_TIMESTAMP 
       WHERE id = $3 RETURNING *`,
    [username, email, id]
  );
  return result;
};

// Delete User
const deleteUser = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING *`,
    [id]
  );
  return result;
};

export const userServices = {
  createUser,
  allUsers,
  getUserById,
  updateUsers,
  deleteUser,
};
