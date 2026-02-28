import { useState } from "react";
import { MessageCircle, X, Send, ChevronLeft } from "lucide-react";

const quickReplies = [
  "I have a question",
  "I want to buy a property",
  "I want to sell a property",
  "Schedule a consultation",
];

interface Message {
  id: number;
  text: string;
  sender: "bot" | "user";
}

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "👋 Hi! How can we help you today?", sender: "bot" },
  ]);
  const [showQuickReplies, setShowQuickReplies] = useState(true);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now(), text, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setShowQuickReplies(false);

    // Simulate bot response
    setTimeout(() => {
      const botReply: Message = {
        id: Date.now() + 1,
        text: "Thank you for reaching out! One of our property consultants will get back to you shortly. You can also call us at +91 97002 07105 for immediate assistance.",
        sender: "bot",
      };
      setMessages((prev) => [...prev, botReply]);
    }, 1000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Chat Window */}
      <div
        className={`fixed bottom-20 right-4 sm:right-6 z-50 w-[340px] sm:w-[380px] transition-all duration-300 origin-bottom-right ${
          isOpen ? "scale-100 opacity-100 pointer-events-auto" : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <div className="bg-card rounded-2xl shadow-hero overflow-hidden border border-border flex flex-col max-h-[480px]">
          {/* Header */}
          <div className="bg-primary px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ChevronLeft
                className="w-5 h-5 text-primary-foreground cursor-pointer hover:text-accent transition-colors"
                onClick={() => setIsOpen(false)}
              />
              <span className="font-semibold text-primary-foreground text-sm">Customer Support</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-primary-foreground/70 hover:text-primary-foreground transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[200px] max-h-[320px]">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-accent text-accent-foreground rounded-br-sm"
                      : "bg-secondary text-foreground rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Quick Replies */}
            {showQuickReplies && (
              <div className="flex flex-wrap gap-2 pt-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    onClick={() => sendMessage(reply)}
                    className="text-xs border border-accent text-accent rounded-full px-3 py-1.5 hover:bg-accent hover:text-accent-foreground transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="border-t border-border px-3 py-2 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type here and press enter..."
              className="flex-1 text-sm bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              maxLength={500}
            />
            <button
              type="submit"
              className="w-8 h-8 rounded-full bg-accent flex items-center justify-center hover:bg-coral-hover transition-colors shrink-0"
            >
              <Send className="w-4 h-4 text-accent-foreground" />
            </button>
          </form>
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 sm:right-6 z-50 w-14 h-14 rounded-full shadow-hero flex items-center justify-center transition-all duration-300 ${
          isOpen ? "bg-foreground rotate-0" : "bg-accent hover:bg-coral-hover hover:scale-110"
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-card" />
        ) : (
          <MessageCircle className="w-6 h-6 text-accent-foreground" />
        )}
      </button>
    </>
  );
};

export default ChatWidget;
