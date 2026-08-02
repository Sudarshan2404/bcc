import type { Request, Response } from "express";
export declare const getTodo: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
export declare const addTodo: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const deleteTodo: (req: Request, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
export declare const edit: (req: Request, res: Response) => Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=todos.controller.d.ts.map