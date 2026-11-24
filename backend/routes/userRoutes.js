import express from "express";
import mongoose from "mongoose";
import User from "../models/User.js";
import Order from "../models/Order.js";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import Notification from "../models/Notification.js";
import RefreshToken from "../models/RefreshToken.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { emitToAdmins } from "../socket/index.js";

const router = express.Router();
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);


router.get(
  "/",
  protect,
  adminOnly,
  wrap(async (req, res) => {
    const customers = await User.find({ role: "customer" }).sort({ createdAt: -1 });

    
    const stats = await Order.aggregate([
      { $group: { _id: "$user", orderCount: { $sum: 1 }, totalSpent: { $sum: "$total" } } },
    ]);
    const byUser = new Map(stats.map((s) => [String(s._id), s]));

    res.json(
      customers.map((c) => {
        const s = byUser.get(String(c._id));
        return {
          id: String(c._id),
          name: c.name,
          email: c.email,
          createdAt: c.createdAt,
          orderCount: s?.orderCount || 0,
          totalSpent: s?.totalSpent || 0,
        };
      })
    );
  })
);

router.delete(
  "/:id",
  protect,
  adminOnly,
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid customer id." });
    }

    const customer = await User.findOne({
      _id: req.params.id,
      role: "customer",
    }).select("_id");
    if (!customer) {
      return res.status(404).json({ message: "Customer not found." });
    }

    const conversations = await Conversation.find({ customer: customer._id })
      .select("_id")
      .lean();
    const conversationIds = conversations.map((conversation) => conversation._id);

    if (conversationIds.length) {
      await Message.deleteMany({ conversation: { $in: conversationIds } });
      await Conversation.deleteMany({ _id: { $in: conversationIds } });
    }
    await Promise.all([
      Notification.deleteMany({ user: customer._id }),
      RefreshToken.deleteMany({ user: customer._id }),
    ]);
    await User.deleteOne({ _id: customer._id, role: "customer" });

    emitToAdmins("chat:conversation-deleted", {
      customerId: String(customer._id),
      conversationIds: conversationIds.map(String),
    });

    res.json({
      deleted: true,
      customerId: String(customer._id),
      conversationIds: conversationIds.map(String),
    });
  }),
);

export default router;
