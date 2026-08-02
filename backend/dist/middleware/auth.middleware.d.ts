import type { Request, Response, NextFunction } from "express";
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
export declare const isAuthenticated: (req: Request, res: Response, next: NextFunction) => Promise<void | Response<any, Record<string, any>>>;
//# sourceMappingURL=auth.middleware.d.ts.map