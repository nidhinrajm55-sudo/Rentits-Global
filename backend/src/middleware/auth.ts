import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { getDB } from '../config/database';
import { User } from '../types';
import { ObjectId } from 'mongodb';

interface AuthRequest extends Request {
  user?: User & { _id: ObjectId };
}

export const authenticateToken = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as { userId: string };
    const db = getDB();
    const user = await db.collection('users').findOne({ _id: new ObjectId(decoded.userId) });
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid token' });
    }

    req.user = user as User & { _id: ObjectId };
    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

export { AuthRequest };
