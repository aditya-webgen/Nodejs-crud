import mongoose from "mongoose";
import dotenv from 'dotenv';
dotenv.config()
export const ConnectDB = () => {
    mongoose.connect(process.env.MONGO_URL)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.error('Error connecting to MongoDB', err);
    });
}
