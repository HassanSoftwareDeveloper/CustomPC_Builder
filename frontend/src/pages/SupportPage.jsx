import ChatPanel from "../features/chat/ChatPanel";
import {
  getMyMessages,
  markMyRead,
  sendMyMessage,
} from "../services/chatService";

function SupportPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="text-2xl font-black text-ink">Contact us</h1>
      <p className="mb-5 mt-1 text-sm text-muted">
        Ask about products, compatibility or your order. Our team will reply here.
      </p>
      <ChatPanel
        viewer="customer"
        loadMessages={getMyMessages}
        sendMessage={sendMyMessage}
        markRead={markMyRead}
      />
    </main>
  );
}

export default SupportPage;
