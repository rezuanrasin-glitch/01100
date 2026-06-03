import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, X, Bot, AlertCircle, ShoppingBag, Eye, Heart } from "lucide-react";
import { ChatMessage } from "../types";
import { PRODUCTS, JewelryProduct } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface AISmartConciergeProps {
  isOpen: boolean;
  onClose: () => void;
  onQuickView: (product: JewelryProduct) => void;
}

const PRESET_QUERIES = [
  "I'm wearing a black velvet gown for a gala. What necklaces would layer best?",
  "Recommend a milestone 10th anniversary ring with diamonds.",
  "Suggest clean every-day jewelry styles in yellow gold.",
  "What earrings match an off-the-shoulder silk wedding dress?",
];

export default function AISmartConcierge({ isOpen, onClose, onQuickView }: AISmartConciergeProps) {
  if (!isOpen) return null;

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-system",
      role: "model",
      text: "Welcome to the Grab What You Love Styling Suite. I am your digital jewelry curator. Inform me of your occasion, wardrobe color, metal preferences, or gifting recipient, and I will align the absolute perfect selections for your edit.",
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll chats to bottom when items are pushed
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: "msg-" + Date.now() + "-user",
      role: "user",
      text: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput("");
    setLoading(true);

    try {
      // Collect message history to forward to Gemini for context preserving conversational state
      const chatHistory = messages
        .filter((m) => m.id !== "welcome-system")
        .map((m) => ({
          role: m.role,
          text: m.text,
        }));

      const res = await fetch("/api/stylist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query: text,
          history: chatHistory,
        }),
      });

      if (!res.ok) {
        throw new Error("Stylist server calibrations needed.");
      }

      const data = await res.json();

      const modelReply: ChatMessage = {
        id: "msg-" + Date.now() + "-model",
        role: "model",
        text: data.response || "I have analyzed your styling parameters. Let's look at coordinate options.",
        recommendedIds: data.recommendedIds || [],
      };

      setMessages((prev) => [...prev, modelReply]);
    } catch (err: any) {
      console.error(err);
      const errorReply: ChatMessage = {
        id: "msg-" + Date.now() + "-err",
        role: "model",
        text: `### Atelier Calibration Note\n\nOur live AI Styling Suite is undergoing fine calibrations right now. Here is styled advice suited for your request:\n\n*We highly suggest exploring our **Celestial Solitaire Ring** stacked beautifully with a **Helix Whisper Twist Stack Ring** inside Yellow Gold to elevate any outfit.*`,
        recommendedIds: ["lum-solitaire-ring", "eth-twist-band"],
      };
      setMessages((prev) => [...prev, errorReply]);
    } finally {
      setLoading(false);
    }
  };

  // Helper function to extract recommended jewelry items from messages
  const currentRecommendations = messages
    .filter((m) => m.role === "model" && m.recommendedIds && m.recommendedIds.length > 0)
    .reduce<string[]>((acc, m) => [...acc, ...(m.recommendedIds || [])], []);

  // Filter actual Products from the catalog matching active IDs (from last model text only, to keep UI pristine)
  const lastModelMessage = [...messages].reverse().find((m) => m.role === "model");
  const activeRecommendedIds = lastModelMessage?.recommendedIds || [];
  const recommendedProducts = PRODUCTS.filter((p) => activeRecommendedIds.includes(p.id));

  return (
    <div id="concierge-sidebar-overlay" className="fixed inset-0 z-50 flex justify-end bg-neutral-950/60 backdrop-blur-xs">
      
      {/* Sliding Console Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "tween", duration: 0.35 }}
        className="w-full max-w-lg bg-white h-screen shadow-2xl flex flex-col justify-between border-l border-gold-300/30 text-left"
      >
        {/* Console Header navbar */}
        <div className="p-5 border-b border-neutral-100 flex items-center justify-between bg-luxury-cream">
          <div className="flex items-center space-x-2.5">
            <span className="p-1.5 bg-neutral-900 border border-gold-300 rounded-full">
              <Sparkles className="w-4 h-4 text-gold-300 animate-pulse" />
            </span>
            <div>
              <h2 className="font-brand text-xs font-bold tracking-[0.2em] text-neutral-900 uppercase">
                AI Styling Concierge
              </h2>
              <p className="text-[9px] font-sans text-gold-620 tracking-wider font-semibold uppercase leading-none mt-0.5">
                Bespoke Digital Curation
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-950 border border-neutral-100 p-1.5 focus:outline-none cursor-pointer"
            aria-label="Close concierge"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Chat Stream Screen (Scrollable) */}
        <div className="flex-1 overflow-y-auto p-5 scroll-smooth space-y-6" ref={scrollRef}>
          <div className="space-y-4">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col max-w-[85%] ${
                  m.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                }`}
              >
                {/* Role indicator label */}
                <span className="text-[8px] font-brand tracking-widest text-neutral-400 uppercase mb-1">
                  {m.role === "user" ? "Client edit" : "Senior Stylist Atelier"}
                </span>

                {/* Narrative Text Card */}
                <div
                  className={`p-4 text-xs tracking-wide leading-relaxed border ${
                    m.role === "user"
                      ? "bg-neutral-900 text-gold-100 border-neutral-900 rounded-none rounded-bl-xl"
                      : "bg-neutral-52/80 text-neutral-800 border-neutral-150 rounded-none rounded-br-xl font-serif italic text-[13px]"
                  }`}
                >
                  <p className="whitespace-pre-line leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}

            {/* Shimmer loading skeleton */}
            {loading && (
              <div className="flex flex-col mr-auto max-w-[80%] items-start animate-pulse">
                <span className="text-[8px] font-brand tracking-widest text-neutral-400 uppercase mb-1">Curation calculations...</span>
                <div className="p-4 bg-neutral-50 border border-neutral-155 rounded-none rounded-br-xl space-y-2.5 w-full min-w-[200px]">
                  <div className="h-2 bg-neutral-250 w-full rounded-xs"></div>
                  <div className="h-2 bg-neutral-255 w-5/6 rounded-xs"></div>
                  <div className="h-2 bg-neutral-250 w-2/3 rounded-xs"></div>
                </div>
              </div>
            )}
          </div>

          {/* Quick presets list (Visible only on clean logs) */}
          {messages.length === 1 && !loading && (
            <div className="pt-4 border-t border-dotted border-neutral-200">
              <span className="text-[9px] font-brand tracking-widest text-neutral-400 uppercase block mb-2.5">
                Styling queries models
              </span>
              <div className="grid grid-cols-1 gap-2">
                {PRESET_QUERIES.map((pq, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(pq)}
                    className="p-2.5 text-left border border-neutral-200 text-[11px] font-sans text-neutral-600 bg-neutral-50 hover:bg-neutral-100 hover:border-gold-300 transition-colors"
                  >
                    {pq}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* DYNAMIC ATELIER SHELF: Highlight recommended jewelry from latest chat reply */}
          {recommendedProducts.length > 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-5 border-t border-gold-300/30 space-y-3 bg-gold-50/20 p-3.5 border border-gold-100"
            >
              <div className="flex items-center space-x-1.5 justify-start">
                <Bot className="w-4 h-4 text-gold-550 animate-bounce" />
                <h4 className="text-[10px] font-brand font-bold tracking-[0.2em] text-neutral-900 uppercase">
                  Bespoke Recommendations box
                </h4>
              </div>
              <p className="text-[10px] font-serif text-neutral-450 italic">
                Direct from the concierge guidelines. Click to configure and size.
              </p>

              {/* Grid Shelf */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {recommendedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex bg-white border border-neutral-150 p-2.5 items-center space-x-3 hover:border-gold-350 transition-colors"
                  >
                    {/* Tiny Thumbnail */}
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-12 h-12 object-cover bg-gray-50 border border-neutral-100"
                    />
                    
                    {/* Small Details elements */}
                    <div className="flex-1 min-w-0 text-xs">
                      <h5 className="font-brand font-bold text-neutral-805 truncate">{p.title}</h5>
                      <span className="text-[10px] text-gold-600 font-bold font-sans">${p.price.toLocaleString()}</span>
                      
                      <button
                        onClick={() => onQuickView(p)}
                        className="mt-1 flex items-center space-x-1 text-[9px] font-brand tracking-widest text-neutral-500 uppercase hover:text-gold-500 hover:font-bold border-b border-transparent hover:border-gold-500 pb-0.5 leading-none bg-none block w-fit"
                      >
                        <Eye className="w-3 h-3 text-neutral-400" />
                        <span>Detail Custom</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </div>

        {/* Input Controls Panel */}
        <div className="p-4 border-t border-neutral-100 bg-luxury-cream">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(userInput);
            }}
            className="relative flex items-center bg-white border border-neutral-210 rounded-none shadow-xs"
          >
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              placeholder="Ask the Curator. E.g. Wedding pearl choker details..."
              className="w-full text-xs font-sans text-neutral-800 py-3 pl-4 pr-12 focus:outline-none placeholder-neutral-400 bg-white"
            />
            <button
              type="submit"
              disabled={!userInput.trim() || loading}
              className={`absolute right-2 text-neutral-450 p-2 border border-transparent rounded-full ${
                userInput.trim() && !loading
                  ? "text-gold-500 hover:text-gold-650 cursor-pointer"
                  : "opacity-40 cursor-not-allowed"
              }`}
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <span className="text-[8.5px] font-sans text-neutral-400 tracking-wider uppercase text-center block mt-2.5">
            Crafted for bespoke curation. Fully integrated in your boutique.
          </span>
        </div>

      </motion.div>
    </div>
  );
}
