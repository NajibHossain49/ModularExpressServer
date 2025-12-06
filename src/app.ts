import express, { Application, NextFunction, Request, Response } from "express";
import logger from "./middlewares/logger";
import { authRoutes } from "./modules/auth/auth.routes";
import { toDosRoutes } from "./modules/todos/todo.routes";
import { userRoutes } from "./modules/users/user.routes";

const app: Application = express();

// Express Middleware
app.use(express.json());

// Home route
app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello, Bangladesh! Server is running.");
});

// ==================== USER ROUTES ====================

app.use("/users", userRoutes);

// ==================== TODO ROUTES ====================

app.use("/todos", toDosRoutes);

// ==================== AUTH ROUTES ====================

app.use("/auth", authRoutes);

// 404 handler Middleware
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

// Global error handler Middleware
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

export default app;
