import { Router } from "express";
import { getTodo, deleteTodo, addTodo, edit, } from "../controllers/todos.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";
const router = Router();
router.get("/gettodos", isAuthenticated, getTodo);
router.post("/add", isAuthenticated, addTodo);
router.delete("/deltodo", isAuthenticated, deleteTodo);
router.patch("/edit", isAuthenticated, edit);
export default router;
//# sourceMappingURL=todos.routes.js.map