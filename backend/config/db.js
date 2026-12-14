import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI;
  const databaseName = process.env.MONGO_DB_NAME || "custompc";

  if (!uri) {
    throw new Error("MONGO_URI is missing in the .env file.");
  }

  await mongoose.connect(uri, { dbName: databaseName });
  console.log(`MongoDB connected to database: ${mongoose.connection.name}`);
}
