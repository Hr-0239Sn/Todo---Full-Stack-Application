import mongoose from 'mongoose';
export interface IUser extends mongoose.Document {
    email: string;
    password: string;
    resetToken?: string | null;
}
const UserSchema = new mongoose.Schema<IUser>({
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    resetToken: { type: String }
}, { timestamps: true });
export default mongoose.model<IUser>('User', UserSchema);
