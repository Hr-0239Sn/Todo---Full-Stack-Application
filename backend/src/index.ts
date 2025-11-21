import dotenv from 'dotenv';
dotenv.config();
import app from './app';
import mongoose from 'mongoose';

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || '';
mongoose.connect(MONGO).then(()=>{
    console.log('Connected to MongoDB');
    app.listen(PORT, ()=> console.log('Server running on', PORT));
}).catch(err=>{
    console.error('Mongo connection error', err);
    process.exit(1);
});
