"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Sparkles, Languages } from "lucide-react";
import { useApp } from "@/context/AppProviders";
import { coachMessages, type ChatMessage } from "@/data/mockData";

const suggestions = [
  "How do I prepare SAFI waffles?",
  "What is the food safety SOP?",
  "Recommend my next lesson",
  "كيف أحضر الوافل؟",
];

const botReplies: Record<string, string> = {
  default:
    "Great question! For waffle preparation: preheat iron to 180°C, use measured batter, cook 3 minutes until golden. Check Module 2 in Waffle Excellence. / سؤال رائع! سخّن المكينة إلى 180°م، استخدم العجين المقاس، اطبخ 3 دقائق.",
  waffle:
    "SAFI Signature Waffle steps: 1) Preheat iron 180°C 2) Spray lightly 3) Pour 120ml batter 4) Close 3 min 5) Plate with berries & drizzle. See Waffle Excellence → Module 2.",
  safety:
    "Food Safety essentials: wash hands 20s, gloves for ready-to-eat, 2-hour rule for display, daily temp logs. Complete Food Safety course for certification.",
  recommend:
    "Based on your progress, I recommend: 1) Finish Waffle Module 3 2) Food Safety Quiz 3) Customer Service Excellence. You're 320 XP from Specialist level!",
};

export default function CoachPage() {
  const { t, locale } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>(coachMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user" as const, content: text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      const lower = text.toLowerCase();
      let reply = botReplies.default;
      if (lower.includes("waffle")) reply = botReplies.waffle;
      else if (lower.includes("safety") || lower.includes("hygiene")) reply = botReplies.safety;
      else if (lower.includes("recommend") || lower.includes("next")) reply = botReplies.recommend;
      setMessages((m) => [...m, { role: "assistant" as const, content: reply }]);
      setTyping(false);
    }, 1200);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] lg:h-[calc(100vh-4rem)] max-w-3xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl gradient-hero flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold">{t.coach}</h1>
            <p className="text-sm text-chocolate/60 flex items-center gap-1">
              <Languages className="w-3.5 h-3.5" />
              EN ↔ AR · SOPs · Quizzes · Lessons
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 mb-4 glass-card rounded-2xl p-4">
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                msg.role === "user"
                  ? "bg-chocolate text-white rounded-ee-sm"
                  : "bg-white border border-chocolate/10 rounded-es-sm"
              }`}
            >
              {msg.content}
            </div>
          </motion.div>
        ))}
        {typing && (
          <div className="flex gap-1 px-4 py-3 bg-white rounded-2xl w-fit">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="w-2 h-2 bg-turquoise rounded-full"
                animate={{ y: [0, -4, 0] }}
                transition={{ repeat: Infinity, delay: i * 0.15 }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => send(s)}
            className="text-xs px-3 py-1.5 rounded-full bg-white border border-chocolate/10 hover:border-turquoise/50 transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          placeholder={locale === "ar" ? "اسأل مدرب سافي..." : "Ask SAFI Coach..."}
          className="flex-1 px-4 py-3 rounded-xl border border-chocolate/15 bg-white focus:outline-none focus:ring-2 focus:ring-turquoise/40"
        />
        <button
          onClick={() => send(input)}
          className="p-3 rounded-xl bg-turquoise text-white hover:bg-turquoise-dark transition-colors"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
