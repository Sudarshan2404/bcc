import { Router } from "express";
import { login, RegisterUser, userProfile, } from "../controllers/auth.controller.js";
import { isAuthenticated } from "../middleware/auth.middleware.js";
const router = Router();
router.post("/register", RegisterUser);
router.post("/login", login);
router.get("/userProfile", isAuthenticated, userProfile);
export default router;
//# sourceMappingURL=auth.routes.js.map