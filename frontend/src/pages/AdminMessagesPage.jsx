import { useEffect, useState } from "react";
import ChatPanel from "../features/chat/ChatPanel";
import { socket } from "../services/socket";
import {
  getConversationMessages,
  getConversations,
  markConversationRead,
  sendReply,
} from "../services/chatService";

const formatActivity = (value) => {
  if (!value) return "";
  return new Date(value).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};

function AdminMessagesPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    const load = () =>
      getConversations()
        .then((data) => {
          if (!active) return;
          setItems(data.items);
          setLoadError("");
          setLoading(false);
        })
        .catch((error) => {
          if (!active) return;
          setLoadError(error.message || "Could not load customer messages.");
          setLoading(false);
        });

    load();
    socket.on("connect", load);
    return () => {
      active = false;
      socket.off("connect", load);
    };
  }, []);

  useEffect(() => {
    const onMessage = ({ conversation }) => {
      setItems((previous) => {
        const updated = {
          ...conversation,
          unreadByAdmin:
            conversation.id === selectedId ? 0 : conversation.unreadByAdmin,
        };
        return [
          updated,
          ...previous.filter((item) => item.id !== conversation.id),
        ];
      });
    };
    socket.on("chat:message", onMessage);
    return () => socket.off("chat:message", onMessage);
  }, [selectedId]);

  useEffect(() => {
    const onConversationDeleted = ({ customerId, conversationIds = [] }) => {
      const deletedIds = new Set(conversationIds);
      setItems((previous) =>
        previous.filter(
          (item) =>
            item.customer?.id !== customerId && !deletedIds.has(item.id),
        ),
      );
      setSelectedId((current) =>
        current && deletedIds.has(current) ? null : current,
      );
    };

    socket.on("chat:conversation-deleted", onConversationDeleted);
    return () => socket.off("chat:conversation-deleted", onConversationDeleted);
  }, []);

  const openConversation = (id) => {
    setSelectedId(id);
    setItems((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, unreadByAdmin: 0 } : item,
      ),
    );
  };

  const unreadCount = items.reduce(
    (total, item) => total + (item.unreadByAdmin || 0),
    0,
  );
  const selectedConversation = items.find((item) => item.id === selectedId);

  return (
    <main className="w-full p-4 md:p-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Customer care
          </p>
          <h1 className="mt-1 text-2xl font-black text-ink">Messages</h1>
          <p className="mt-1 text-sm text-muted">
            Read customer questions and reply from one inbox.
          </p>
        </div>
        <span className="rounded-full bg-primary/5 px-3 py-1.5 text-xs font-bold text-primary">
          {unreadCount} unread {unreadCount === 1 ? "message" : "messages"}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-[20rem_1fr]">
        <section className="overflow-hidden rounded-2xl border border-border bg-white">
          <div className="border-b border-border px-4 py-3">
            <h2 className="text-sm font-bold text-ink">Customer conversations</h2>
          </div>
          <ul className="max-h-[34rem] divide-y divide-border/70 overflow-y-auto">
          {loading && <li className="p-4 text-sm text-muted">Loading conversations...</li>}
          {loadError && (
            <li className="p-4 text-sm font-medium text-red-600">{loadError}</li>
          )}
          {!loading && items.length === 0 && (
            <li className="p-5 text-sm leading-6 text-muted">
              No customer messages yet. New conversations will appear here when a customer sends a message from Contact.
            </li>
          )}
          {items.map((conversation) => (
            <li key={conversation.id}>
              <button
                type="button"
                onClick={() => openConversation(conversation.id)}
                className={`flex w-full items-start gap-3 px-4 py-3 text-left transition hover:bg-bg ${
                  conversation.id === selectedId ? "bg-primary/5" : ""
                }`}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-black uppercase text-primary">
                  {conversation.customer?.name?.trim()?.[0] || "C"}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-ink">
                    {conversation.customer?.name || "Customer"}
                  </span>
                  <span className="block truncate text-[11px] text-muted">
                    {conversation.customer?.email || ""}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {conversation.lastSender === "admin" ? "You: " : ""}
                    {conversation.lastMessage}
                  </span>
                  <span className="mt-1 block text-[10px] text-muted">
                    {formatActivity(conversation.lastMessageAt)}
                  </span>
                </span>
                {conversation.unreadByAdmin > 0 && (
                  <span className="mt-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-black text-white">
                    {conversation.unreadByAdmin}
                  </span>
                )}
              </button>
            </li>
          ))}
          </ul>
        </section>

        {selectedId ? (
          <section className="overflow-hidden rounded-2xl border border-border bg-white">
            <div className="border-b border-border px-4 py-3">
              <h2 className="text-sm font-bold text-ink">
                {selectedConversation?.customer?.name || "Customer conversation"}
              </h2>
              {selectedConversation?.customer?.email && (
                <p className="mt-0.5 text-xs text-muted">
                  {selectedConversation.customer.email}
                </p>
              )}
            </div>
            <div className="p-3">
              <ChatPanel
                key={selectedId}
                viewer="admin"
                conversationId={selectedId}
                loadMessages={(before) =>
                  getConversationMessages(selectedId, before)
                }
                sendMessage={(text) => sendReply(selectedId, text)}
                markRead={() => markConversationRead(selectedId)}
              />
            </div>
          </section>
        ) : (
          <div className="flex h-[30rem] items-center justify-center rounded-2xl border border-dashed border-border text-sm text-muted">
            Choose a customer conversation to read the full message history and reply.
          </div>
        )}
      </div>
    </main>
  );
}

export default AdminMessagesPage;
