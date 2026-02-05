

// const express = require("express");
// const { default: mongoose } = require("mongoose");

import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';

import dotenv from 'dotenv';
// const userRoutes = require('./routers/authRoutes');
import userRoutes from './routers/authRoutes.js';

dotenv.config();
const connectDb = async () => {
    const res = await mongoose.connect(process.env.MONGODB_URL);
    console.log('database connected successfully');
};

connectDb();

const app = express();
app.use(cors());
app.use(express.json());





app.use('/api/v1', userRoutes);


const port = 4000; 
app.listen(port, () => console.log('server started successfully'));

app.get('/', (req, res) => res.send('server working'));









