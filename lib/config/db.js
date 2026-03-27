import mongoose from "mongoose";

export const dbConnection = async () => {
  
  if (mongoose.connections[0].readyState) {
    console.log("DB already connected");
    return;
  }

  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB connected");
  } catch (err) {
    console.error("DB connection error:", err);
    throw err; 
  }
};