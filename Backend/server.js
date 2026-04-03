import express from 'express';
import cors from 'cors';

import parkingRoutes from './routes/parkingRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import mongoose from 'mongoose';
import authRoutes from "./routes/authRoutes.js";

const app=express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/parking', parkingRoutes);

mongoose.connect("mongodb+srv://anshuman22190503013_db_user:200307anshu22@cluster0.utrhfaz.mongodb.net/Parking_LOT?retryWrites=true&w=majority&appName=webApp")
.then(() => {
    console.log("Connected to MongoDB");
})
.catch((error) => {
    console.error("Error connecting to MongoDB:", error);
});

const PORT=5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});