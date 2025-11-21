import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
const jwtSecret = process.env.JWT_SECRET || 'secret';
export default function (req: any, res: Response, next: NextFunction) {
    const auth = req.headers.authorization;
    if (!auth) return res.status(401).json({ message: 'Unauthorized' });
    const parts = auth.split(' ');
    if (parts.length !== 2) return res.status(401).json({ message: 'Unauthorized' });
    const token = parts[1];
    try {
        const payload: any = jwt.verify(token, jwtSecret);
        req.userId = payload.id;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}
