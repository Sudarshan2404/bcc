import type { Request, Response } from "express";
export declare const RegisterUser: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const login: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const userProfile: (req: Request, res: Response) => Response<any, Record<string, any>> | undefined;
//# sourceMappingURL=auth.controller.d.ts.map