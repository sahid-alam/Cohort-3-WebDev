import { NextFunction, Request, Response, RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { config } from "./config";

declare global {
  namespace Express {
    export interface Request {
      userId: string | undefined
    }
  }
}

export const userMiddleware: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    const header = req.header('authorization');
    const token = header?.startsWith('Bearer ') ? header.split(' ')[1] : header;

    // Check for missing, null, or undefined tokens
    if (!token || token === 'null' || token === 'undefined') {
        res.status(401).json({
            message: 'Authentication required',
            code: 'NO_TOKEN'
        });
        return;
    }

    try {
        const decoded = jwt.verify(token, config.JWT_Secret) as { id: string };
        req.userId = decoded.id;
        next();
    } catch (error: any) {
        // Differentiate between expired and invalid tokens
        if (error.name === 'TokenExpiredError') {
            res.status(401).json({
                message: 'Token has expired',
                code: 'TOKEN_EXPIRED'
            });
        } else if (error.name === 'JsonWebTokenError') {
            res.status(401).json({
                message: 'Invalid token',
                code: 'INVALID_TOKEN'
            });
        } else {
            res.status(401).json({
                message: 'Authentication failed',
                code: 'AUTH_FAILED'
            });
        }
        return;
    }
}
