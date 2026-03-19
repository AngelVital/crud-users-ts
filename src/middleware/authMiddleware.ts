import { Request, Response, NextFunction } from 'express';

export const globalAuth = (req: Request, res: Response, next: NextFunction): void => {
    const authHeader = req.headers['authorization'];
    if (authHeader !== 'fha5HpDXSXSjKU0QCbdXiz1a') {
        res.status(401).json({ message: 'No autorizado: Falta Authorization o es incorrecto.' });
        return;
    }
    next();
};
