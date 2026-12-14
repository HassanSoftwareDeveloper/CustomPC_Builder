import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import { protect, adminOnly } from "../middleware/auth.js";
<<<<<<< HEAD
import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const router = express.Router();
<<<<<<< HEAD
const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 1 },
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.startsWith("image/")) {
      return callback(new Error("Choose an image file."));
    }
    callback(null, true);
  },
});

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

router.post(
  "/upload-image",
  protect,
  adminOnly,
  (req, res, next) =>
    imageUpload.single("image")(req, res, (error) => {
      if (error) return res.status(400).json({ message: error.message });
      next();
    }),
  wrap(async (req, res) => {
    if (!req.file) return res.status(400).json({ message: "Choose an image to upload." });
    const { CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET } = process.env;
    if (!CLOUDINARY_CLOUD_NAME || !CLOUDINARY_API_KEY || !CLOUDINARY_API_SECRET) {
      return res.status(503).json({ message: "Cloudinary is not configured on the server." });
    }

    cloudinary.config({
      cloud_name: CLOUDINARY_CLOUD_NAME,
      api_key: CLOUDINARY_API_KEY,
      api_secret: CLOUDINARY_API_SECRET,
    });
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "apna-pc/products", resource_type: "image" },
        (error, uploaded) => (error ? reject(error) : resolve(uploaded)),
      );
      stream.end(req.file.buffer);
    });
    res.status(201).json({ url: result.secure_url, publicId: result.public_id });
  }),
);

=======

const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

router.get(
  "/",
  wrap(async (req, res) => {
    const { category, search, minPrice, maxPrice } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (search) filter.name = { $regex: escapeRegex(String(search)), $options: "i" };
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const products = await Product.find(filter).sort({ price: 1 });
    res.json(products);
  })
);


router.get(
  "/:id",
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  })
);


router.post(
  "/",
  protect,
  adminOnly,
  wrap(async (req, res) => {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  })
);


router.put(
  "/:id",
  protect,
  adminOnly,
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  })
);


router.delete(
  "/:id",
  protect,
  adminOnly,
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid product id" });
    }
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  })
);

export default router;
