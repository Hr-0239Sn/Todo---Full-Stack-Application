import { Request, Response, NextFunction } from 'express';
import Log from '../models/Log';
export const errorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {
    console.error(err);
    Log.create({ message: err.message, stack: err.stack, route: req.originalUrl }).catch(()=>{});
    res.status(500).json({ message: 'Internal Server Error' });
};
