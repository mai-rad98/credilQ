import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { connectDB } from './config/dbConnect.js';
import cookieParser from 'cookie-parser';


//load environemnt variables
dotenv.config()

//port
//const PORT = process.env.PORT || 5000;
const PORT = process.env.PORT || 8000; // Use the PORT from .env or default to 8000

//SET UP MIDDLEWARES
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

//connect to database

// Connect to database & start server
app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
    connectDB();
});