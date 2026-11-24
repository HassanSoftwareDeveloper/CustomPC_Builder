import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Icon from "../../components/ui/Icon";
import { ROLES } from "../../constants/roles";
import { useAuth } from "../../hooks/useAuth";
import { socket } from "../../services/socket";
import {
  getMyConversation,
  getMyMessages,
  markMyRead,
  sendMyMessage,
} from "../../services/chatService";
import ChatPanel from "./ChatPanel";

const HIDDEN_PATHS = ["/login", "/signup", "/contact"];

function ChatLauncher() {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [unreadState, setUnreadState] = useState({ userId: null, count: 0 });

  const userId = user?.id;
  const enabled = Boolean(userId) && user.role !== ROLES.ADMIN;
  const unread = unreadState.userId === userId ? unreadState.count : 0;

  useEffect(() => {
    if (!enabled) return undefined;
    let active = true;
    getMyConversation()
      .then((data) => {
        if (active) {
          setUnreadState({
            userId,
            count: data.conversation?.unreadByCustomer || 0,
          });
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [enabled, userId]);

  useEffect(() => {
    if (!enabled) return undefined;
    const onMessage = ({ message }) => {
      if (open || message.senderRole !== "admin") return;
      setUnreadState((previous) => ({
        userId,
        count: (previous.userId === userId ? previous.count : 0) + 1,
      }));
    };
    socket.on("chat:message", onMessage);
    return () => socket.off("chat:message", onMessage);
  }, [enabled, open, userId]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const adminArea = location.pathname.startsWith("/admin");
  if (
    adminArea ||
    HIDDEN_PATHS.includes(location.pathname) ||
    user?.role === ROLES.ADMIN
  ) {
    return null;
  }

  const toggle = () => {
    if (!userId) {
      navigate("/login", { state: { from: location } });
      return;
    }
    setOpen((value) => !value);
    setUnreadState({ userId, count: 0 });
  };

  return (
    <>
      {open && enabled && (
        <div className="fixed bottom-24 right-4 z-50 w-[22rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl shadow-ink/20 sm:right-6">
          <div className="flex items-center justify-between gap-3 bg-primary px-4 py-3 text-white">
            <div>
              <p className="text-sm font-black">Chat with us</p>
              <p className="text-xs text-white/80">
                Message our team. Replies appear here.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
            >
              <Icon name="x" className="h-4 w-4" />
            </button>
          </div>
          <ChatPanel
            viewer="customer"
            heightClass="h-[24rem]"
            loadMessages={getMyMessages}
            sendMessage={sendMyMessage}
            markRead={markMyRead}
          />
        </div>
      )}

      <button
        type="button"
        onClick={toggle}
        aria-label={
          unread > 0 ? `Chat with us, ${unread} unread` : "Chat with us"
        }
        aria-expanded={open}
        className="fixed bottom-5 right-4 z-50 sm:right-6"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 motion-reduce:animate-none" />
        <span className="relative flex items-center gap-2.5 rounded-full bg-primary px-4 py-3 text-white shadow-lg shadow-primary/30 transition hover:bg-primary-strong sm:px-5">
          <Icon name="message" className="h-6 w-6" />
          <span className="hidden text-sm font-black sm:inline">
            Chat with us
          </span>
          {unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-accent px-1 text-[10px] font-black text-ink">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </span>
      </button>
    </>
  );
}

export default ChatLauncher;
