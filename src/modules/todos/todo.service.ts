import { pool } from "../../config/db";

// Create a new todo
const createTodo = async (payload: Record<string, unknown>) => {
  const { title, description, user_id } = payload;
  const result = await pool.query(
    `INSERT INTO todos (title, description, user_id) 
     VALUES ($1, $2, $3) RETURNING *`,
    [title, description || null, user_id]
  );
  return result;
};

// Get all todos
const getAllTodos = async () => {
  const result = await pool.query(
    `SELECT * FROM todos ORDER BY created_at DESC`
  );
  return result;
};

// Get todos by user_id
const getTodosByUserId = async (user_id: string) => {
  const result = await pool.query(
    `SELECT * FROM todos WHERE user_id = $1 ORDER BY created_at DESC`,
    [user_id]
  );
  return result;
};

export const todoServices = {
  createTodo,
  getAllTodos,
  getTodosByUserId,
};
