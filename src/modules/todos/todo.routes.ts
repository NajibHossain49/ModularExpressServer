import { Router } from "express";
import { TodoControllers } from "./todo.controller";

const router = Router();

router.post("/", TodoControllers.createTodo);
router.get("/", TodoControllers.getAllTodos);
router.get("/user/:user_id", TodoControllers.getTodosByUserId);

export const toDosRoutes = router;
