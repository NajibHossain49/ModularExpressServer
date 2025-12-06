import { Request, Response } from "express";
import { userServices } from "./user.service";

// Create a new user
const createUsers = async (req: Request, res: Response) => {
  const { username, email } = req.body;

  // Validate required fields
  if (!username || !email) {
    return res.status(400).json({
      success: false,
      message: "Username and email are required",
    });
  }

  try {
    // Call service layer to create user in database
    const result = await userServices.createUser(req.body);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    // Handle unique constraint violation (duplicate email)
    if (err.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }
    // Handle other server errors
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

// Retrieve all users
const allUsers = async (req: Request, res: Response) => {
  try {
    const result = await userServices.allUsers();
    res.json({
      success: true,
      message: "All users retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Retrieve a single user by ID
const getUserById = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await userServices.getUserById(id);

    // Check if user exists
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User retrieved successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: err.message });
  }
};

// Update an existing user by ID
const updateUser = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { username, email } = req.body;

  // Validate required fields
  if (!username || !email) {
    return res.status(400).json({
      success: false,
      message: "Username and email are required",
    });
  }

  try {
    const result = await userServices.updateUsers(username, email, id);

    // Check if user was found and updated
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User updated successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    // Handle duplicate email error
    if (err.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

// Delete a user by ID
const deleteUser = async (req: Request, res: Response) => {
  const { id } = req.params;

  try {
    const result = await userServices.deleteUser(id);

    // Check if user existed and was deleted
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "User deleted successfully",
      data: null,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message || "Internal server error",
    });
  }
};

// Export all controller functions
export const UsersControllers = {
  createUsers,
  allUsers,
  getUserById,
  updateUser,
  deleteUser,
};
