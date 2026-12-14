import crypto from "node:crypto";
import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import RefreshToken from "../models/RefreshToken.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();
<<<<<<< HEAD
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const PERSON_NAME_PATTERN = /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u;
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

const REFRESH_DAYS = 7;
const REFRESH_COOKIE = "apna_refresh";

const isProd = process.env.NODE_ENV === "production";

// Cookie settings: JavaScript in the browser can NOT read this cookie

const cookieOptions = {
  httpOnly: true,
  sameSite: isProd ? "none" : "lax",
  secure: isProd,
  path: "/api/auth",
};

const makeAccessToken = (user) =>
  jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "15m" });

const hash = (value) => crypto.createHash("sha256").update(value).digest("hex");

async function issueRefreshCookie(user, res) {
  const raw = crypto.randomBytes(40).toString("hex");
  await RefreshToken.create({
    user: user._id,
    tokenHash: hash(raw),
    expiresAt: new Date(Date.now() + REFRESH_DAYS * 24 * 60 * 60 * 1000),
  });
  res.cookie(REFRESH_COOKIE, raw, {
    ...cookieOptions,
    maxAge: REFRESH_DAYS * 24 * 60 * 60 * 1000,
  });
}

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
});

router.post("/register", async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};

    if ([name, email, password].some((v) => typeof v !== "string")) {
      return res
        .status(400)
        .json({ message: "Name, email and password must be text." });
    }
<<<<<<< HEAD
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanName || !cleanEmail || !password) {
=======
    if (!name.trim() || !email.trim() || !password) {
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      return res
        .status(400)
        .json({ message: "Name, email and password are required." });
    }
<<<<<<< HEAD
    if (
      cleanName.length < 2 ||
      cleanName.length > 80 ||
      !PERSON_NAME_PATTERN.test(cleanName)
    ) {
      return res.status(400).json({
        message: "Name must be 2-80 letters; spaces, apostrophes, hyphens and periods are allowed.",
      });
    }
    if (cleanEmail.length > 254 || !EMAIL_PATTERN.test(cleanEmail)) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (
      password.length < 8 ||
      password.length > 72 ||
      !password.trim() ||
      Buffer.byteLength(password, "utf8") > 72
    ) {
      return res
        .status(400)
        .json({ message: "Password must be 8-72 characters and no more than 72 UTF-8 bytes." });
    }
    if (await User.findOne({ email: cleanEmail })) {
=======
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters." });
    }
    if (await User.findOne({ email: email.toLowerCase() })) {
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      return res
        .status(409)
        .json({ message: "This email is already registered." });
    }

<<<<<<< HEAD
    const user = await User.create({ name: cleanName, email: cleanEmail, password });
=======
    const user = await User.create({ name, email, password });
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    await issueRefreshCookie(user, res);
    res
      .status(201)
      .json({ token: makeAccessToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string") {
      return res
        .status(400)
        .json({ message: "Email and password must be text." });
    }
<<<<<<< HEAD
    const cleanEmail = email.trim().toLowerCase();
    if (cleanEmail.length > 254 || !EMAIL_PATTERN.test(cleanEmail)) {
      return res.status(400).json({ message: "Enter a valid email address." });
    }
    if (!password.trim()) {
      return res.status(400).json({ message: "Enter your account password." });
    }
    if (password.length < 8 || password.length > 72 || Buffer.byteLength(password, "utf8") > 72) {
      return res.status(400).json({ message: "Password must be 8-72 characters and no more than 72 UTF-8 bytes." });
    }
    const user = await User.findOne({
      email: cleanEmail,
=======
    const user = await User.findOne({
      email: (email || "").toLowerCase(),
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    }).select("+password");

    if (!user || !(await user.matchPassword(password || ""))) {
      return res.status(401).json({ message: "Wrong email or password." });
    }
    await issueRefreshCookie(user, res);
    res.json({ token: makeAccessToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

router.post("/refresh", async (req, res, next) => {
  try {
    const raw = req.cookies?.[REFRESH_COOKIE];
    if (!raw) return res.status(401).json({ message: "Please log in first." });

    const record = await RefreshToken.findOneAndDelete({
      tokenHash: hash(raw),
    });

    if (!record || record.expiresAt < new Date()) {
      res.clearCookie(REFRESH_COOKIE, cookieOptions);
      return res
        .status(401)
        .json({ message: "Your session expired. Please log in again." });
    }

    const user = await User.findById(record.user);
    if (!user) {
      res.clearCookie(REFRESH_COOKIE, cookieOptions);
      return res.status(401).json({ message: "User no longer exists." });
    }

    await issueRefreshCookie(user, res);
    res.json({ token: makeAccessToken(user), user: publicUser(user) });
  } catch (err) {
    next(err);
  }
});

router.post("/logout", async (req, res, next) => {
  try {
    const raw = req.cookies?.[REFRESH_COOKIE];
    if (raw) await RefreshToken.deleteOne({ tokenHash: hash(raw) });
    res.clearCookie(REFRESH_COOKIE, cookieOptions);
    res.json({ message: "Logged out." });
  } catch (err) {
    next(err);
  }
});

router.get("/me", protect, (req, res) => {
  res.json({ user: publicUser(req.user) });
});

export default router;
