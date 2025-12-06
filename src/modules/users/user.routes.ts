import express from "express";
import auth from "../../middlewares/auth";
import logger from "../../middlewares/logger";
import { UsersControllers } from "./user.controller";

const router = express.Router();

// ==================== USER ROUTES ====================

// Create a new user
router.post("/", UsersControllers.createUsers);

// Retrieve all users
router.get("/", logger, auth("admin"), UsersControllers.allUsers);

// Retrieve a single user by ID
router.get("/:id", UsersControllers.getUserById);

// Update an existing user by ID
router.put("/:id", UsersControllers.updateUser);

// Delete a user by ID
router.delete("/:id", UsersControllers.deleteUser);

export const userRoutes = router;
