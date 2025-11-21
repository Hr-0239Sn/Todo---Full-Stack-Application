import mongoose from 'mongoose';
const LogSchema = new mongoose.Schema({
    message: String,
    stack: String,
    route: String,
    timestamp: { type: Date, default: Date.now }
});
export default mongoose.model('Log', LogSchema);
