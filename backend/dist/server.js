import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import session from "express-session";
import "dotenv/config";
import authRoutes from "./routes/auth.routes.js";
import todoRoutes from "./routes/todos.routes.js";
const port = 3000;
const server = express();
server.use(express.json());
server.use(bodyParser.urlencoded({ extended: true }));
server.use(session({
    secret: process.env.SESSION_SECRET || "default-secret",
    resave: false,
    saveUninitialized: false,
}));
// AuthRoutes
server.use("/api/auth", authRoutes);
server.use("/api/todos", todoRoutes);
server.get("/", (req, res) => {
    res.send("Welcome to the server");
});
server.listen(port, () => {
    console.log(`Server running: http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map