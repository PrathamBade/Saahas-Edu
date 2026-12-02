const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models";
const DEFAULT_MODELS = ["gemini-3.5-flash-lite", "gemini-3-flash-preview"];

/**
 * Normalize chat history into Gemini `contents` format (`user` / `model`).
 * Merges consecutive turns from the same role and ensures a leading user turn.
 */
function formatGeminiContents(messages = []) {
  const contents = [];

  for (const msg of messages) {
    const text = typeof msg?.content === "string" ? msg.content.trim() : "";
    if (!text) continue;

    const role = msg.role === "assistant" || msg.role === "model" ? "model" : "user";
    const last = contents[contents.length - 1];

    // Drop leading model greeting so Gemini receives a valid user-first sequence
    if (!last && role === "model") continue;

    if (last && last.role === role) {
      last.parts.push({ text });
    } else {
      contents.push({ role, parts: [{ text }] });
    }
  }

  return contents;
}

/**
 * Call Google Gemini `generateContent` with automatic model fallback on transient capacity errors.
 */
export async function generateGeminiReply({
  systemPrompt,
  messages,
  temperature = 0.7,
  maxOutputTokens = 512,
}) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing in backend/.env");
  }

  const contents = formatGeminiContents(messages);
  if (contents.length === 0) {
    throw new Error("At least one non-empty user message is required");
  }

  const payload = {
    contents,
    generationConfig: {
      temperature,
      maxOutputTokens,
    },
  };

  if (systemPrompt && systemPrompt.trim()) {
    payload.systemInstruction = {
      parts: [{ text: systemPrompt.trim() }],
    };
  }

  let lastError = null;

  for (const model of DEFAULT_MODELS) {
    const url = `${GEMINI_BASE_URL}/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      const data = await response.json();
      const parts = data?.candidates?.[0]?.content?.parts || [];
      const text = parts
        .map((p) => p?.text || "")
        .join("")
        .trim();

      if (text) {
        return { reply: text, model };
      }

      lastError = new Error(`Empty response from Gemini model ${model}`);
      continue;
    }

    const errBody = await response.text();
    lastError = new Error(`Gemini API error (${response.status}): ${errBody.slice(0, 300)}`);

    // Retry with fallback model only for rate limit, temporary unavailability, or deprecated model
    if (![404, 429, 503].includes(response.status)) {
      throw lastError;
    }
  }

  throw lastError || new Error("Failed to get a response from Gemini");
}
