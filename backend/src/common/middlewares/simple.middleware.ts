import { NestMiddleware } from "@nestjs/common";
import { NextFunction, Request, Response } from "express";

interface AuthenticatedRequest extends Request {
    user?: { role: string };
}

export class SimpleMiddleware  implements NestMiddleware {
    use(req: AuthenticatedRequest, res: Response, next: NextFunction) {

        const authHeader = req.headers['authorization'];
        if (authHeader) {
            console.log('Encontrado Auth header:', authHeader);
        } else {
            console.log('Auth header não encontrado');
        }

        req.user = { role: 'user' };

        res.setHeader('X-Custom-Header', 'Header do Middleware');

        next();

        res.on('finish', () => {
            console.log('SimpleMiddleware: Terminou');
        });
    }
}