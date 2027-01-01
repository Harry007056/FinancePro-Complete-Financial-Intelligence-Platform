import { useRef, useState } from "react";
import { Bot, Check, Copy, RotateCcw, Send, Sparkles, UserRound } from "lucide-react";
import { PageHeading } from "../components/common/UI";
import { sendAssistantMessage } from "../services/assistantService";

interface ChatMessage {
  id: string;
  role: "assistant" | "user";
  text: string;
  source?: "connected" | "demo";
}
const initialMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text: "Hi Alex! I can help explain financial concepts, explore budgeting ideas, or walk through a calculator. What would you like to understand today?",
};
const suggestions = ["How does compound interest work?", "How can I start a monthly budget?", "What is an emergency fund?"];

function MessageText({ text }: { text: string }) {
  return <div className="message-copy">{text.split("\n\n").map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph.split(/(\*\*[^*]+\*\*)/g).map((part, partIndex) => part.startsWith("**") && part.endsWith("**") ? <strong key={partIndex}>{part.slice(2, -2)}</strong> : part)}</p>)}</div>;
}

function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([initialMessage]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const hasUserMessage = messages.some((message) => message.role === "user");

  async function send(text = draft) {
    const content = text.trim();
    if (!content || loading) return;
    setError("");
    setCopyStatus("");
    setDraft("");
    setMessages((current) => [...current, { id: `user-${Date.now()}`, role: "user", text: content }]);
    setLoading(true);
    try {
      const response = await sendAssistantMessage(content);
      setMessages((current) => [...current, { id: `assistant-${Date.now()}`, role: "assistant", text: response.text, source: response.source }]);
    } catch (sendError) {
      console.error("Assistant message failed.", sendError);
      setError("We couldn't send that message. Please try again.");
    } finally {
      setLoading(false);
      requestAnimationFrame(() => bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }));
    }
  }

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopyStatus("Response copied to clipboard.");
    } catch (copyError) {
      console.error("Could not copy the assistant response.", copyError);
      setCopyStatus("Clipboard access is unavailable in this browser.");
    }
  }

  function clear() {
    setMessages([initialMessage]);
    setDraft("");
    setError("");
    setCopyStatus("");
  }

  return (
    <div className="page-stack assistant-page">
      <PageHeading eyebrow="HERE TO HELP YOU THINK IT THROUGH" title="AI financial assistant" description="Ask about everyday finance concepts and get a clear starting point." action={<button className="button button-secondary" onClick={clear}><RotateCcw size={15} />Clear conversation</button>} />
      <div className="assistant-notice"><Sparkles size={15} /><span><strong>Demo mode.</strong> The assistant may use a clearly labelled sample response until an AI backend is connected. Avoid sharing sensitive financial or personal information.</span><span className="connection-status"><i />Demo</span></div>
      <section className="chat-shell">
        <div className="chat-header"><span className="assistant-avatar"><Bot size={19} /></span><div><strong>FinancePro assistant</strong><small><i /> Educational support · not financial advice</small></div><span className="chat-demo-badge">DEMO READY</span></div>
        <div className="chat-messages" aria-live="polite">
          {messages.map((message) => <div className={`chat-message ${message.role}`} key={message.id}><span className={`message-avatar ${message.role}`}>{message.role === "assistant" ? <Bot size={17} /> : <UserRound size={16} />}</span><div className="message-body">{message.role === "assistant" && <div className="message-author">FinancePro {message.source === "demo" && <span className="message-demo-label">DEMO RESPONSE</span>}</div>}<MessageText text={message.text} />{message.role === "assistant" && message.id !== "welcome" && <button className="copy-button" onClick={() => copy(message.text)}><Copy size={13} />Copy response</button>}</div></div>)}
          {loading && <div className="chat-message assistant"><span className="message-avatar assistant"><Bot size={17} /></span><div className="message-body"><div className="message-author">FinancePro</div><div className="typing-indicator" aria-label="Assistant is thinking"><i /><i /><i /></div></div></div>}
          <div ref={bottomRef} />
        </div>
        {!hasUserMessage && <div className="suggested-prompts"><span>Try asking</span>{suggestions.map((suggestion) => <button key={suggestion} onClick={() => void send(suggestion)}>{suggestion}<span>↗</span></button>)}</div>}
        <form className="chat-composer" onSubmit={(event) => { event.preventDefault(); void send(); }}><textarea value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Ask a question about personal finance..." aria-label="Your message" rows={1} onKeyDown={(event) => { if (event.key === "Enter" && !event.shiftKey) { event.preventDefault(); void send(); } }} /><button className="send-button" type="submit" disabled={!draft.trim() || loading} aria-label="Send message">{loading ? <span className="send-loading" /> : <Send size={17} />}</button><small>Enter to send · Shift + Enter for a new line</small></form>
      </section>
      {(error || copyStatus) && <div className={error ? "assistant-error" : "assistant-copy-status"} role="status">{error || <><Check size={14} />{copyStatus}</>}</div>}
      <p className="assistant-disclaimer">Responses are informational and may be incomplete. They are not personalized financial, legal, or tax advice.</p>
    </div>
  );
}

export default Assistant;
