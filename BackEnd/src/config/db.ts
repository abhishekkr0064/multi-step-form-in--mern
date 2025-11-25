import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI as string);
    console.log("Connected to DataBase...");
  } catch (error) {
    console.log("Error in DataBase Connection...", error);
    process.exit(1);
  }
};
