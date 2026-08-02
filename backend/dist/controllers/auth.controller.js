import prisma from "../config/prismaConfig.js";
import bcrypt from "bcrypt";
import { Prisma } from "@prisma/client";
import { use } from "react";
export const RegisterUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        const userModule = prisma.user;
        console.log(1);
        const hashedPass = await bcrypt.hash(password, 10);
        const usercheck = await userModule.findUnique({ where: { email } });
        console.log("2");
        if (!usercheck) {
            const unameAvl = await userModule.findUnique({ where: { username } });
            if (!unameAvl) {
                const user = await userModule.create({
                    data: {
                        username: username,
                        email: email,
                        password: hashedPass,
                        googleId: null,
                    },
                });
                console.log("reached here");
                req.session.user = {
                    id: user.id,
                    username: user.username,
                };
                return res
                    .status(200)
                    .json({ success: true, message: "USer created successfully" });
            }
            return res.status(400).json({
                success: false,
                message: "Usernmae not available",
            });
        }
        return res
            .status(400)
            .json({ success: false, message: "User Already Exist" });
    }
    catch (error) {
        console.error("Error in registering user ", error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error occured",
            errorType: "An error occured while registering user",
        });
    }
};
export const login = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await prisma.user.findUnique({
            where: { username },
        });
        if (!user) {
            return res
                .status(400)
                .json({ success: false, message: "User not found" });
        }
        const userValid = bcrypt.compare(user.password, password);
        if (!userValid) {
            return res
                .status(402)
                .json({ success: false, message: "Password did not match" });
        }
        req.session.user = {
            id: user.id,
            username: user.username,
        };
        return res
            .status(200)
            .json({ success: true, message: "User logged in successfully" });
    }
    catch (error) {
        console.error("An error occured while logging in the user ", error);
        return res.status(500).json({
            success: false,
            payload: { message: "Internal server error", type: error },
        });
    }
};
export const userProfile = (req, res) => {
    try {
        const user = req.user;
        return res.status(200).json({
            success: true,
            payload: {
                messsage: "USer found",
                user: user,
            },
        });
    }
    catch (error) {
        console.error("An error occured while fetching userProfile ", error);
        res.status(500).json({
            success: false,
            payload: {
                message: "Internal server error",
                type: "While registering the user",
            },
        });
    }
};
//# sourceMappingURL=auth.controller.js.map