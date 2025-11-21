import { Router } from 'express';
import Todo from '../models/Todo';
import auth from '../middleware/auth';
import Log from '../models/Log';
const router = Router();
router.use(auth);
router.post('/', async (req,res)=>{
    const { title } = req.body;
    const todo = await Todo.create({ title, user: req.userId });
    res.json(todo);
});
router.get('/', async (req,res)=>{
    const list = await Todo.find({ user: req.userId }).sort({ createdAt: -1 });
    res.json(list);
});
router.put('/:id', async (req,res)=>{
    const t = await Todo.findOneAndUpdate({ _id: req.params.id, user: req.userId }, req.body, { new: true });
    if (!t) return res.status(404).json({ message: 'Not found' });
    res.json(t);
});
router.delete('/:id', async (req,res)=>{
    await Todo.findOneAndDelete({ _id: req.params.id, user: req.userId });
    res.json({ ok: true });
});
router.use((err: any, req: any, res: any, next: any) => {
    Log.create({ message: err.message, stack: err.stack, route: req.originalUrl });
    next(err);
});
export default router;
