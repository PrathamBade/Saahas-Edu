import { useState, useRef, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faWandMagicSparkles,
  faPaperPlane,
  faBrain,
  faHeart,
  faBookOpen,
  faWind,
  faCircleInfo,
} from "@fortawesome/free-solid-svg-icons";
import { aiAPI } from "../../services/api";

const AWARENESS_TOPICS = [
  {
    label: "ADHD & Focus",
    icon: faBrain,
    prompt: "Can you explain ADHD in simple, supportive terms and share 2 focus tips for studying?",
  },
  {
    label: "Exam Anxiety",
    icon: faHeart,
    prompt: "How can I calm exam anxiety and stay steady while taking a timed test?",
  },
  {
    label: "Dyslexia Support",
    icon: faBookOpen,
    prompt: "What are helpful awareness facts and study tips for learners with dyslexia?",
  },
  {
    label: "Quick Grounding",
    icon: faWind,
    prompt: "Guide me through a quick 30-second grounding exercise I can do right now.",
  },
];

export default function MentalHealthAiAssistant({ moodLabel, detectedConditions = [] }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm your Mental Health & Awareness assistant powered by Gemini. Ask me anything about stress, neurodiversity awareness (ADHD, dyslexia, motor support), or coping strategies.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendPrompt = async (customText) => {
    const text = (customText ?? input).trim();
    if (!text || loading) return;

    if (!customText) setInput("");

    const history = messages
      .slice(1)
      .map((m) => ({ role: m.role, content: m.text }));
    history.push({ role: "user", content: text });

    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const data = await aiAPI.chat({
        mode: "mental_health",
        messages: history,
        context: {
          moodLabel: moodLabel || undefined,
          detectedConditions,
        },
        temperature: 0.7,
        maxOutputTokens: 450,
      });

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.reply || "I'm here with you. Could you tell me a little more?" },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I couldn't reach the AI service right now. Please try again in a moment.",
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mh-glass p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="mh-section-title">
            <FontAwesomeIcon icon={faWandMagicSparkles} className="text-purple-400" />
            AI Mental Health & Awareness Companion
          </h3>
          <p className="text-xs text-white/50 mt-1">
            Personalised support, neurodiversity awareness, and gentle coping guidance · Gemini AI
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/15 border border-purple-400/25 text-purple-300 text-xs font-semibold">
          <FontAwesomeIcon icon={faCircleInfo} /> Supportive Guidance
        </span>
      </div>

      {/* Quick Awareness & Support Topics */}
      <div className="flex flex-wrap gap-2">
        {AWARENESS_TOPICS.map((topic) => (
          <button
            key={topic.label}
            type="button"
            disabled={loading}
            onClick={() => sendPrompt(topic.prompt)}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/40 text-white/85 transition disabled:opacity-50"
          >
            <FontAwesomeIcon icon={topic.icon} className="text-purple-400" />
            {topic.label}
          </button>
        ))}
      </div>

      {/* Conversation Area */}
      <div
        ref={scrollRef}
        className="rounded-2xl bg-black/30 border border-white/10 p-4 h-64 overflow-y-auto space-y-3"
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                msg.role === "user"
                  ? "bg-purple-600/80 text-white rounded-br-sm"
                  : msg.error
                  ? "bg-red-500/15 border border-red-400/30 text-red-200 rounded-bl-sm"
                  : "bg-white/10 border border-white/10 text-white/90 rounded-bl-sm"
              }`}
            >
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-2 text-xs text-white/60 bg-white/5 border border-white/10">
              Thinking gently...
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              sendPrompt();
            }
          }}
          placeholder="Ask about stress, focus, ADHD/dyslexia awareness, or how you're feeling..."
          maxLength={400}
          className="flex-1 rounded-xl bg-white/5 border border-white/10 focus:border-purple-400 outline-none px-4 py-2.5 text-sm text-white placeholder-white/40"
        />
        <button
          type="button"
          onClick={() => sendPrompt()}
          disabled={!input.trim() || loading}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-bold flex items-center gap-2 disabled:opacity-40 hover:brightness-110 transition"
        >
          <FontAwesomeIcon icon={faPaperPlane} />
          Ask AI
        </button>
      </div>
    </div>
  );
}
