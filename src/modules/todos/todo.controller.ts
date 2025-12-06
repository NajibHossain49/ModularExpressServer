import { Request, Response } from "express";
import { todoServices } from "./todo.service";

// Create todo
const createTodo = async (req: Request, res: Response) => {
  const { title, description, user_id } = req.body;

  if (!title || !user_id) {
    return res.status(400).json({
      success: false,
      message: "Title and user_id are required",
    });
  }

  try {
    const result = await todoServices.createTodo(req.body);

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

// Get all todos
const getAllTodos = async (req: Request, res: Response) => {
  try {
    const result = await todoServices.getAllTodos();

    res.json({
      success: true,
      message: "All todos retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

// Get todos by user_id
const getTodosByUserId = async (req: Request, res: Response) => {
  const { user_id } = req.params;

  try {
    const result = await todoServices.getTodosByUserId(user_id);

    res.json({
      success: true,
      message: result.rowCount
        ? "Todos retrieved successfully"
        : "No todos found for this user",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

export const TodoControllers = {
  createTodo,
  getAllTodos,
  getTodosByUserId,
};
