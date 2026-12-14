import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mongoose from "mongoose";
import User from "../models/User.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, "../.env") });

const run = async () => {
  try {
<<<<<<< HEAD
    const uri = process.env.MONGO_URI;
    const databaseName = process.env.MONGO_DB_NAME || "custompc";
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!uri) throw new Error("MONGO_URI is missing in backend/.env.");
    if (!email) throw new Error("ADMIN_EMAIL is missing in backend/.env.");
    if (!password || password.length < 8) {
      throw new Error("ADMIN_PASSWORD must contain at least 8 characters.");
    }

    await mongoose.connect(uri, { dbName: databaseName });
    let admin = await User.findOne({ email });
    if (!admin) {
      admin = new User({ name: "Admin", email });
    }
    admin.role = "admin";
    admin.password = password;
    await admin.save();
    console.log(`Admin ready: ${email}`);
  } catch (err) {
    console.error("Admin seed failed:", err.message);
    process.exitCode = 1;
=======
    await mongoose.connect(process.env.MONGO_URI);
    const email = process.env.ADMIN_EMAIL.toLowerCase();
    await User.deleteOne({ email });
    await User.create({
      name: "Admin",
      email,
      password: process.env.ADMIN_PASSWORD,
      role: "admin",
    });
    console.log(`Admin ready: ${email}`);
  } catch (err) {
    console.error("Admin seed failed:", err.message);
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
  } finally {
    await mongoose.disconnect();
  }
};

<<<<<<< HEAD
run();
=======
run();
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
