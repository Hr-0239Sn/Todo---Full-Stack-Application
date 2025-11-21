import mongoose from 'mongoose';
export interface ITodo extends mongoose.Document {
    user: mongoose.Types.ObjectId;
    title: string;
    completed: boolean;
}
const TodoSchema = new mongoose.Schema<ITodo>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    completed: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model<ITodo>('Todo', TodoSchema);
