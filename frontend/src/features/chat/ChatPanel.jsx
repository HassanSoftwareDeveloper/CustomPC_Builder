import { useEffect, useRef, useState } from "react";
import { socket } from "../../services/socket";

const formatTime = (value) =>
  new Date(value).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const addMessage = (list, message) =>
  list.some((item) => item.id === message.id) ? list : [...list, message];

function ChatPanel({
  viewer,
  conversationId = null,
  loadMessages,
  sendMessage,
  markRead,
  heightClass = "h-[30rem]",
<<<<<<< HEAD
  className = "",
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
}) {
  const [messages, setMessages] = useState([]);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);
  const skipScroll = useRef(false);

  useEffect(() => {
    let active = true;

    const refresh = () =>
      loadMessages()
        .then((data) => {
          if (!active) return;
          setMessages(data.items);
          setHasMore(data.hasMore);
          setLoading(false);
          markRead().catch(() => {});
        })
        .catch(() => {
          if (!active) return;
          setError("Could not load messages.");
          setLoading(false);
        });

    const onMessage = ({ message }) => {
      if (conversationId && message.conversationId !== conversationId) return;
      setMessages((previous) => addMessage(previous, message));
      if (message.senderRole !== viewer) markRead().catch(() => {});
    };

    refresh();
    socket.on("chat:message", onMessage);
    socket.on("connect", refresh); // after a reconnect, catch up on missed messages

    return () => {
      active = false;
      socket.off("chat:message", onMessage);
      socket.off("connect", refresh);
    };
  }, []);

  useEffect(() => {
    if (skipScroll.current) {
      skipScroll.current = false;
      return;
    }
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length]);

  const loadEarlier = async () => {
    try {
      const data = await loadMessages(messages[0].id);
      skipScroll.current = true;
      setMessages((previous) => [
        ...data.items.filter((item) => !previous.some((m) => m.id === item.id)),
        ...previous,
      ]);
      setHasMore(data.hasMore);
    } catch {
      setError("Could not load earlier messages.");
    }
  };

  const submit = async (event) => {
    event.preventDefault();
    const value = text.trim();
    if (!value || sending) return;
    setSending(true);
    setError("");
    try {
      const data = await sendMessage(value);
      setMessages((previous) => addMessage(previous, data.message));
      setText("");
    } catch (err) {
      setError(err.message || "Could not send the message.");
    } finally {
      setSending(false);
    }
  };

  return (
<<<<<<< HEAD
    <div className={`flex ${heightClass} flex-col overflow-hidden rounded-2xl border border-border bg-white ${className}`}>
=======
    <div className={`flex ${heightClass} flex-col overflow-hidden rounded-2xl border border-border bg-white`}>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      <div className="flex-1 space-y-2 overflow-y-auto p-4">
        {loading && (
          <p className="text-center text-sm text-muted">Loading...</p>
        )}

        {hasMore && (
          <button
            type="button"
            onClick={loadEarlier}
            className="mx-auto block text-xs font-bold text-primary hover:underline"
          >
            Load earlier messages
          </button>
        )}

        {!loading && messages.length === 0 && (
          <p className="py-10 text-center text-sm text-muted">
            {viewer === "customer"
              ? "Start the conversation. Send us your question and our team will reply here."
              : "No messages in this conversation yet."}
          </p>
        )}

        {messages.map((message) => {
          const mine = message.senderRole === viewer;
          return (
            <div
              key={message.id}
              className={`flex ${mine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm ${
                  mine ? "bg-primary text-white" : "bg-bg text-ink"
                }`}
              >
                <p className="whitespace-pre-wrap break-words">
                  {message.text}
                </p>
                <p
                  className={`mt-1 text-[10px] ${mine ? "text-white/70" : "text-muted"}`}
                >
                  {formatTime(message.createdAt)}
                </p>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {error && (
<<<<<<< HEAD
        <p role="alert" aria-live="polite" className="px-4 pb-1 text-xs font-bold text-red-600">{error}</p>
=======
        <p className="px-4 pb-1 text-xs font-bold text-red-600">{error}</p>
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      )}

      <form onSubmit={submit} className="flex gap-2 border-t border-border p-3">
        <input
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={1000}
          aria-label="Your message"
          placeholder="Write your message..."
          className="min-w-0 flex-1 rounded-full border border-border px-4 py-2 text-sm outline-none focus:border-primary"
        />
        <button
          type="submit"
          disabled={sending || !text.trim()}
          className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-white transition disabled:opacity-50"
        >
          {sending ? "Sending..." : "Send"}
        </button>
      </form>
    </div>
  );
}

export default ChatPanel;
