import { Router } from 'express';
import User from '../models/User';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import Log from '../models/Log';
const router = Router();
const jwtSecret = process.env.JWT_SECRET || 'secret';
router.post('/signup', async (req, res) => {
    const { email, password } = req.body;
    const exists = await User.findOne({ email });
    if (exists) return res.status(400).json({ message: 'User exists' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hash });
    const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn: '7d' });
    res.json({ token });
});
router.post('/login', async (req,res)=>{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, jwtSecret, { expiresIn: '7d' });
    res.json({ token });
});
router.post('/forgot', async (req,res)=>{
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(200).json({ message: 'If exists, reset link sent' });
    const token = crypto.randomBytes(20).toString('hex');
    user.resetToken = token;
    await user.save();
    // NOTE: In production send email. Here we'll return token for demo.
    res.json({ message: 'Reset token generated', token });
});
router.post('/reset', async (req,res)=>{
    const { token, password } = req.body;
    const user = await User.findOne({ resetToken: token });
    if (!user) return res.status(400).json({ message: 'Invalid token' });
    user.password = await bcrypt.hash(password, 10);
    user.resetToken = undefined;
    await user.save();
    res.json({ message: 'Password reset' });
});
// basic error logging middleware usage
router.use((err: any, req: any, res: any, next: any) => {
    Log.create({ message: err.message, stack: err.stack, route: req.originalUrl });
    next(err);
});
export default router;
