import { Request, Response, NextFunction } from 'express';

export const tokenAuth = (req: Request, res: Response, next: NextFunction): void => {
    if (req.method !== 'GET') {
        const tokenHeader = req.headers['token'];
        if (tokenHeader !== 'HIZe4D32twWOUP9h0I1IVTlr') {
            res.status(401).json({ message: 'No autorizado: Falta token o es incorrecto para esta operación.' });
            return;
        }
    }
    next();
};
