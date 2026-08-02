import prisma from "../config/prismaConfig.js";
import { Session } from "express-session";
export const getTodo = async (req, res) => {
    try {
        const userId = req.user.id;
        const todos = await prisma.todos.findMany({
            where: {
                userId: userId,
            },
        });
        if (todos.length < 1) {
            return res.status(200).json({
                success: true,
                payload: {
                    message: "Create Your first todos",
                },
            });
        }
        return res.status(200).json({
            success: true,
            payload: {
                message: "Todos found",
                todos: todos,
            },
        });
    }
    catch (error) {
        console.error("Error while getting todos ", error);
        return res.status(500).json({
            success: false,
            payload: {
                message: "Internal server error",
                type: "Occured while displaying todos",
            },
        });
    }
};
export const addTodo = async (req, res) => {
    try {
        const { title, content } = req.body;
        const todo = await prisma.todos.create({
            data: {
                title,
                content,
                done: false,
                User: {
                    connect: {
                        id: req.user.id,
                    },
                },
            },
        });
        return res.status(200).json({
            success: false,
            payload: {
                message: "todo created",
            },
        });
    }
    catch (error) {
        console.error("error while creating a todo ", error);
        res.status(500).json({
            success: false,
            payload: {
                message: "Internal Server Error",
                type: "Occured while creating a todo",
            },
        });
    }
};
export const deleteTodo = async (req, res) => {
    try {
        const id = req.query.todoId;
        const userId = req.user.id;
        if (!id) {
            return res.status(400).json({
                success: false,
                payload: {
                    message: "Todo ID is required",
                },
            });
        }
        const tododel = await prisma.todos.delete({
            where: {
                id: id,
                userId,
            },
        });
        return res.status(200).json({
            success: true,
            payload: {
                message: "todo deleted",
            },
        });
    }
    catch (error) {
        console.error("error while deleting a todo ", error);
        res.status(500).json({
            success: false,
            payload: {
                message: "Internal Server Error",
                type: "Occurred while deleting a todo",
            },
        });
    }
};
export const edit = async (req, res) => {
    try {
        const id = req.query.todoId;
        const userId = req.user.id;
        if (!id) {
            return res.status(400).json({
                success: false,
                payload: {
                    message: "Todo ID is required",
                },
            });
        }
        const { title, content } = req.body;
        const todo = await prisma.todos.update({
            where: {
                id,
                userId,
            },
            data: {
                title,
                content,
            },
        });
        return res.status(200).json({
            success: false,
            payload: {
                message: "todo edited successfully",
            },
        });
    }
    catch (error) {
        console.error("An error occured while editing todo", error);
        return res.status(500).json({
            success: false,
            payload: {
                message: "Internal server error",
                type: "Occured while editing todo",
            },
        });
    }
};
//# sourceMappingURL=todos.controller.js.map