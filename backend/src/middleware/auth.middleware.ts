import type { Request, Response, NextFunction } from "express";
import prisma from "../config/prismaConfig.js";

declare module "express-serve-static-core" {
  interface Request {
    user?: any;
  }
}

declare module "express-session" {
  interface SessionData {
    user?: any;
  }
}

export const isAuthenticated = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (req.session.user) {
    const user = await prisma.user.findUnique({
      where: {
        id: req.session.user.id,
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        payload: {
          message: "User not authenticated please login to continue",
          type: "user not logged in or registered",
        },
      });
    }

    const { password, ...safeuser } = user;

    req.user = safeuser;
    return next();
  }

  return res.status(400).json({
    success: false,
    payload: {
      message: "User not authenticated please login to continue",
      type: "user not logged in or registered",
    },
  });
};
