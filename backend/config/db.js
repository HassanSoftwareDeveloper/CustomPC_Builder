import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGO_URI;
<<<<<<< HEAD
  const databaseName = process.env.MONGO_DB_NAME || "custompc";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

  if (!uri) {
    throw new Error("MONGO_URI is missing in the .env file.");
  }

<<<<<<< HEAD
  await mongoose.connect(uri, { dbName: databaseName });
  console.log(`MongoDB connected to database: ${mongoose.connection.name}`);
}
=======
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
