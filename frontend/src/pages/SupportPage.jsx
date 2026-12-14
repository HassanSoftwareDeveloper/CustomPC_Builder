<<<<<<< HEAD
import { Link } from "react-router-dom";
import Icon from "../components/ui/Icon";
=======
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
import ChatPanel from "../features/chat/ChatPanel";
import {
  getMyMessages,
  markMyRead,
  sendMyMessage,
} from "../services/chatService";

<<<<<<< HEAD
const SUPPORT_TOPICS = [
  { icon: "cpu", title: "Choosing components", text: "Need help picking parts for your goals and budget?" },
  { icon: "check", title: "Build compatibility", text: "Ask us about parts that need to work together." },
  { icon: "cart", title: "An existing order", text: "Send your order question in a private conversation." },
];

function SupportPage() {
  return (
    <main className="contact-page content-width py-6 sm:py-10">
      <section className="contact-hero relative overflow-hidden rounded-[1.75rem] px-6 py-8 sm:px-10 sm:py-10 lg:px-12">
        <div className="relative z-10 max-w-3xl">
          <Link to="/" className="inline-flex items-center gap-2 text-xs font-bold text-white/60 transition hover:text-white"><Icon name="arrow" className="h-3.5 w-3.5 rotate-180" /> Back to Apna PC</Link>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-2 text-[10px] font-extrabold uppercase tracking-[.16em] text-emerald-100 backdrop-blur"><Icon name="message" className="h-3.5 w-3.5" /> Customer support</div>
          <h1 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">Let’s make your next PC <span className="text-lime-300">a great one.</span></h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-base">Ask us about components, compatibility, or an order. Send a message and continue the conversation right here.</p>
        </div>
        <span className="contact-hero__orb" aria-hidden="true" />
        <span className="contact-hero__mark" aria-hidden="true"><Icon name="message" className="h-16 w-16" /></span>
      </section>

      <div className="contact-layout mt-6 grid items-start gap-5 lg:grid-cols-[0.78fr_1.22fr]">
        <aside className="contact-guide rounded-2xl border border-border bg-white p-5 sm:p-6">
          <p className="section-eyebrow">HOW CAN WE HELP?</p>
          <h2 className="mt-2 text-xl font-black tracking-tight text-ink">A good place to start.</h2>
          <p className="mt-2 text-sm leading-6 text-muted">Share a little about what you need and our team can help you figure out the next step.</p>
          <div className="mt-5 flex flex-col gap-3">
            {SUPPORT_TOPICS.map(({ icon, title, text }, index) => <div key={title} className="contact-topic flex gap-3 rounded-xl border border-border/80 bg-bg/55 p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-primary shadow-sm"><Icon name={icon} className="h-4 w-4" /></span>
              <span><span className="block text-sm font-extrabold text-ink"><span className="mr-1.5 text-[10px] font-black text-primary/60">0{index + 1}</span>{title}</span><span className="mt-1 block text-xs leading-5 text-muted">{text}</span></span>
            </div>)}
          </div>
          <div className="mt-5 rounded-xl bg-[#173126] p-4 text-white">
            <div className="flex items-center gap-2 text-lime-300"><Icon name="shield" className="h-4 w-4" /><span className="text-xs font-extrabold">Your conversation, in one place</span></div>
            <p className="mt-2 text-xs leading-5 text-white/65">Send your message below. When our team replies, you can pick up the conversation here.</p>
          </div>
        </aside>

        <section className="contact-chat-card overflow-hidden rounded-2xl border border-border bg-white">
          <div className="contact-chat-card__header flex items-center justify-between gap-3 border-b border-border px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white"><Icon name="message" className="h-5 w-5" /></span><span><span className="block text-sm font-black text-ink">Message our team</span><span className="mt-0.5 block text-xs text-muted">Replies appear in this conversation</span></span></div>
            <span className="hidden items-center gap-1.5 rounded-full bg-primary/5 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-primary sm:inline-flex"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Support inbox</span>
          </div>
          <ChatPanel
            viewer="customer"
            heightClass="h-[30rem] sm:h-[34rem]"
            className="contact-chat-panel"
            loadMessages={getMyMessages}
            sendMessage={sendMyMessage}
            markRead={markMyRead}
          />
        </section>
      </div>
=======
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
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
    </main>
  );
}

export default SupportPage;
