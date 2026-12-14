import { Router } from "express";
import mongoose from "mongoose";
import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import User from "../models/User.js";
import { protect, adminOnly } from "../middleware/auth.js";
import { emitToAdmins, emitToUser } from "../socket/index.js";
<<<<<<< HEAD
import { notifyAdmins } from "../services/notificationService.js";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15

const router = Router();
router.use(protect);

const wrap = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const MAX_TEXT = 1000;

const customerPayload = (user) => {
  if (!user) {
    return { id: null, name: "Deleted customer", email: "" };
  }

  return {
    id: String(user._id ?? user),
    name: user.name,
    email: user.email,
  };
};

const conversationPayload = (c) => ({
  id: String(c._id),
  customer: customerPayload(c.customer),
  lastMessage: c.lastMessage,
  lastSender: c.lastSender,
  lastMessageAt: c.lastMessageAt,
  unreadByAdmin: c.unreadByAdmin,
  unreadByCustomer: c.unreadByCustomer,
});

const messagePayload = (m) => ({
  id: String(m._id),
  conversationId: String(m.conversation),
  senderRole: m.senderRole,
  text: m.text,
  createdAt: m.createdAt,
});

function readText(body) {
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text || text.length > MAX_TEXT) return null;
  return text;
}

async function loadMessages(conversationId, query) {
  const limit = Math.min(Number(query.limit) || 30, 100);
  const filter = { conversation: conversationId };
  if (query.before && mongoose.isValidObjectId(query.before)) {
    filter._id = { $lt: query.before };
  }
  const rows = await Message.find(filter)
    .sort({ _id: -1 })
    .limit(limit + 1);
  return {
    items: rows.slice(0, limit).reverse().map(messagePayload),
    hasMore: rows.length > limit,
  };
}

router.get(
  "/my",
  wrap(async (req, res) => {
    const conversation = await Conversation.findOne({
      customer: req.user._id,
    }).populate("customer", "name email");
    res.json({
      conversation: conversation ? conversationPayload(conversation) : null,
    });
  }),
);

router.get(
  "/my/messages",
  wrap(async (req, res) => {
    const conversation = await Conversation.findOne({ customer: req.user._id });
    if (!conversation) return res.json({ items: [], hasMore: false });
    res.json(await loadMessages(conversation._id, req.query));
  }),
);

router.post(
  "/my/messages",
  wrap(async (req, res) => {
    const text = readText(req.body);
    if (!text) {
      return res
        .status(400)
        .json({ message: `Message must be 1 to ${MAX_TEXT} characters.` });
    }

    const conversation = await Conversation.findOneAndUpdate(
      { customer: req.user._id },
      {
        $set: {
          lastMessage: text.slice(0, 120),
          lastSender: "customer",
          lastMessageAt: new Date(),
        },
        $inc: { unreadByAdmin: 1 },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true },
    ).populate("customer", "name email");

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user._id,
      senderRole: "customer",
      text,
    });

    const payload = {
      message: messagePayload(message),
      conversation: conversationPayload(conversation),
    };

    emitToAdmins("chat:message", payload);
    emitToUser(req.user._id, "chat:message", payload);
<<<<<<< HEAD
    notifyAdmins({
      kind: "chat_message",
      title: "New customer message",
      message: `${conversation.customer?.name || "A customer"} sent a message.`,
      link: "/admin/messages",
    }).catch((err) => console.error("Chat notification failed:", err.message));
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    res.status(201).json(payload);
  }),
);

router.post(
  "/my/read",
  wrap(async (req, res) => {
    await Conversation.updateOne(
      { customer: req.user._id },
      { $set: { unreadByCustomer: 0 } },
    );

    res.json({ ok: true });
  }),
);

// Admin routes

router.get(
  "/conversations",
  adminOnly,
  wrap(async (req, res) => {
    const staleConversations = await Conversation.aggregate([
      {
        $lookup: {
          from: User.collection.name,
          localField: "customer",
          foreignField: "_id",
          as: "customerRecord",
        },
      },
      { $match: { $expr: { $eq: [{ $size: "$customerRecord" }, 0] } } },
      { $project: { _id: 1 } },
    ]);
    const staleIds = staleConversations.map(({ _id }) => _id);

    if (staleIds.length) {
      await Message.deleteMany({ conversation: { $in: staleIds } });
      await Conversation.deleteMany({ _id: { $in: staleIds } });
      emitToAdmins("chat:conversation-deleted", {
        customerId: null,
        conversationIds: staleIds.map(String),
      });
    }

    const conversations = await Conversation.find()
      .sort({ lastMessageAt: -1 })
      .limit(50)
      .populate("customer", " name email");

    const [totals] = await Conversation.aggregate([
      { $group: { _id: null, total: { $sum: "$unreadByAdmin" } } },
    ]);

    res.json({
      items: conversations.map(conversationPayload),
      unreadTotal: totals?.total ?? 0,
    });
  }),
);

router.get(
  "/conversations/:id/messages",
  adminOnly,
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid conversation id." });
    }
    const exists = await Conversation.exists({ _id: req.params.id });
    if (!exists)
      return res.status(404).json({ message: "Conversation not found." });
    res.json(await loadMessages(req.params.id, req.query));
  }),
);

router.post(
  "/conversations/:id/messages",
  adminOnly,
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid conversation id." });
    }
    const text = readText(req.body);
    if (!text) {
      return res
        .status(400)
        .json({ message: `Message must be 1 to ${MAX_TEXT} characters.` });
    }

    const existingConversation = await Conversation.findById(
      req.params.id,
    ).populate("customer", "name email");
    if (!existingConversation) {
      return res.status(404).json({ message: "Conversation not found." });
    }
    if (!existingConversation.customer) {
      return res
        .status(404)
        .json({ message: "This customer's account no longer exists." });
    }

    const conversation = await Conversation.findByIdAndUpdate(
      req.params.id,
      {
        $set: {
          lastMessage: text.slice(0, 120),
          lastSender: "admin",
          lastMessageAt: new Date(),
        },
        $inc: { unreadByCustomer: 1 },
      },
      { new: true },
    ).populate("customer", "name email");
    if (!conversation)
      return res.status(404).json({ message: "Conversation not found." });
    if (!conversation.customer) {
      return res
        .status(404)
        .json({ message: "This customer's account no longer exists." });
    }

    const message = await Message.create({
      conversation: conversation._id,
      sender: req.user._id,
      senderRole: "admin",
      text,
    });

    const payload = {
      message: messagePayload(message),
      conversation: conversationPayload(conversation),
    };
    const customerId = String(conversation.customer._id ?? conversation.customer);
    emitToUser(customerId, "chat:message", payload); // the customer
    emitToAdmins("chat:message", payload); // other admins stay in sync

    res.status(201).json(payload);
  }),
);

router.patch(
  "/conversations/:id/read",
  adminOnly,
  wrap(async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid conversation id." });
    }
<<<<<<< HEAD
    const conversation = await Conversation.findOneAndUpdate(
      { _id: req.params.id },
      { $set: { unreadByAdmin: 0 } },
      { new: true },
    );
    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found." });
    }
    emitToAdmins("chat:read", { conversationId: String(conversation._id) });
=======
    const result = await Conversation.updateOne(
      { _id: req.params.id },
      { $set: { unreadByAdmin: 0 } },
    );
    if (result.matchedCount === 0) {
      return res.status(404).json({ message: "Conversation not found." });
    }
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    res.json({ ok: true });
  }),
);

export default router;
