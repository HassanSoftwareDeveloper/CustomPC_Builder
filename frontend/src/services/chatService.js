import { request } from "./api";

const json = (body) => ({ method: "POST", body: JSON.stringify(body) });
const withBefore = (before) => (before ? `?before=${before}` : "");

// Customer
export const getMyConversation = () => request("/chat/my");
export const getMyMessages = (before) =>
  request(`/chat/my/messages${withBefore(before)}`);
export const sendMyMessage = (text) =>
  request("/chat/my/messages", json({ text }));
export const markMyRead = () => request("/chat/my/read", { method: "POST" });

// Admin
export const getConversations = () => request("/chat/conversations");
export const getConversationMessages = (id, before) =>
  request(`/chat/conversations/${id}/messages${withBefore(before)}`);
export const sendReply = (id, text) =>
  request(`/chat/conversations/${id}/messages`, json({ text }));
export const markConversationRead = (id) =>
  request(`/chat/conversations/${id}/read`, { method: "PATCH" });
