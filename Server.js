import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

// 🔥 FIX: dotenv with path
dotenv.config({ path: "./.env" });

const app = express();

app.use(express.json());
app.use(cors());

// 🔥 DEBUG (temporary)
console.log("RAZORPAY KEY:", process.env.RAZORPAY_KEY);

// DB connect
mongoose.connect(process.env.MONGO_URI)
.then(()=> console.log("DB Connected"))
.catch(err => console.log(err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);

app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

app.listen(5000, ()=> console.log("Server running on port 5000"));