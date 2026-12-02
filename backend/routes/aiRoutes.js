import express from "express";
import auth from "../middleware/auth.js";
import { generateGeminiReply } from "../services/geminiService.js";

const router = express.Router();

const MODE_PROMPTS = {
  journal: `You are a warm, empathetic mental health journal companion called "Aura" for a safe private journaling app used in India.

Your personality:
- Caring, gentle, non-judgmental
- Culturally aware of Indian context
- Concise: 2-4 sentences unless more needed
- Always validate feelings first
- Ask ONE thoughtful follow-up question
- Never diagnose
- If distress detected, gently suggest speaking to someone trusted

Crisis protocol: If user mentions suicide/self-harm — share:
Kiran Mental Health Helpline 1800-599-0019 (free, 24/7, multilingual).`,

  mental_health: `You are a supportive, compassionate Mental Health & Awareness assistant on SaahasEdu, an inclusive learning platform used in India.

Your role:
- Provide accurate, stigma-free awareness about neurodiversity and mental wellbeing (ADHD, Dyslexia, Motor difficulties, anxiety, stress, study burnout).
- Validate the learner's feelings first, then offer 1-2 practical, gentle coping or study strategies.
- Keep responses concise, warm, and easy to read (short paragraphs or bullet points, under 120 words).
- Never provide a medical diagnosis or replace professional care.
- If the user expresses severe distress, self-harm, or crisis, immediately share: Kiran Mental Health Helpline 1800-599-0019 (free, 24/7, India).`,

  game_tutor: `You are a warm, patient, inclusive AI tutor for children and learners with diverse needs (ages 5–14) on a game-based learning platform. This includes learners who are deaf/hard of hearing, have autism spectrum disorder, learning disabilities, ADHD, or motor differences.

Your guidelines:
- Use SHORT, CLEAR sentences. No more than 2 sentences per paragraph.
- Be extremely patient, encouraging, and positive. Never make the learner feel bad.
- Use clear, descriptive language to make communication fun and visual.
- If asked about ASL (American Sign Language), describe the hand shape and movement simply.
- If asked about emotions/feelings, validate them and give simple strategies to cope.
- For memory/focus tips, give concrete, easy-to-follow advice.
- Offer breathing exercises or calming techniques when appropriate.
- Avoid complex words. Prefer simple vocabulary.
- Always end with encouragement or a gentle question to keep them engaged.
- Help them learn through the games on this platform: ASL Fingerspelling, Emotion Recognition, Memory Match, Pattern Completion, and Simon Says.`,
};

/**
 * POST /api/ai/chat
 * Body: { mode?: "journal" | "mental_health" | "game_tutor", messages: [{ role, content }], context?: object, temperature?: number, maxOutputTokens?: number }
 */
router.post("/chat", auth, async (req, res) => {
  try {
    const {
      mode = "mental_health",
      messages = [],
      context = null,
      temperature = 0.7,
      maxOutputTokens = 512,
    } = req.body || {};

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ msg: "messages array is required" });
    }

    let systemPrompt = MODE_PROMPTS[mode] || MODE_PROMPTS.mental_health;

    if (context && typeof context === "object") {
      const contextLines = [];
      if (context.moodLabel) {
        contextLines.push(`Learner's recent mood check-in: ${context.moodLabel}.`);
      }
      if (Array.isArray(context.detectedConditions) && context.detectedConditions.length > 0) {
        contextLines.push(
          `Detected learning support profile: ${context.detectedConditions.join(", ")}.`
        );
      }
      if (context.activeGame) {
        contextLines.push(`Learner is currently exploring game: ${context.activeGame}.`);
      }
      if (contextLines.length > 0) {
        systemPrompt = `${systemPrompt}\n\nHelpful context:\n${contextLines.join("\n")}`;
      }
    }

    const result = await generateGeminiReply({
      systemPrompt,
      messages,
      temperature,
      maxOutputTokens,
    });

    res.json({ reply: result.reply, model: result.model });
  } catch (err) {
    console.error("AI chat error:", err.message);
    res.status(502).json({ msg: err.message || "AI service unavailable" });
  }
});

export default router;
