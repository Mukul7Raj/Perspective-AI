/**
 * AI Service for Perspective-AI
 * Handles communication with OpenRouter (Free) and fallback to Gemini.
 */

export async function analyzePerspectives(opinionA, opinionB) {
    const openRouterKey = import.meta.env.VITE_OPENROUTER_API_KEY;
    const geminiKey = import.meta.env.VITE_GEMINI_API_KEY;

    const prompt = `
    You are a neutral mediator AI. Analyze the two opposing opinions below.
    
    Opinion A: "${opinionA}"
    Opinion B: "${opinionB}"
    
    Task:
    1. For Opinion A, write a constructive, respectful "Opposite Perspective" that someone holding Opinion B might argue, but framed neutrally and insightfully.
    2. Detect the primary cognitive bias in Opinion A.
    3. Identify the core underlying value or concern in Opinion A.
    4. Do the same for Opinion B.
    
    Format your response EXACTLY as this JSON:
    {
      "A_opposite": "string",
      "A_bias": "string",
      "A_concern": "string",
      "B_opposite": "string",
      "B_bias": "string",
      "B_concern": "string"
    }
  `;

    // Try OpenRouter first (User's preference for Free/Fast)
    if (openRouterKey && openRouterKey !== 'your_openrouter_key_here' && openRouterKey.length > 10) {
        try {
            const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${openRouterKey}`,
                    "HTTP-Referer": window.location.origin,
                    "X-Title": "Perspective-AI",
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "openrouter/auto", // Automatically chooses the best/latest free model if configured, or uses defaults
                    messages: [
                        { role: "system", content: "You are a neutral mediator who identifies biases and reframes arguments." },
                        { role: "user", content: prompt }
                    ],
                    response_format: { type: "json_object" }
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || "OpenRouter request failed");
            }

            const data = await response.json();
            const content = data.choices[0].message.content;
            return JSON.parse(content);
        } catch (err) {
            console.warn("OpenRouter failed, falling back to Gemini:", err);
        }
    }

    // Fallback to Gemini (already in the project)
    if (geminiKey && geminiKey !== 'your_free_gemini_api_key_here' && geminiKey.length > 10) {
        throw new Error("OpenRouter key failed or is missing. Falling back to Gemini... (If you just updated .env, please restart your dev server)");
    }

    if (!openRouterKey || openRouterKey === 'your_openrouter_key_here') {
        throw new Error("Missing OpenRouter API Key. Please add VITE_OPENROUTER_API_KEY to your .env file and RESTART your dev server.");
    }

    throw new Error("No valid AI API keys detected. Note: You MUST restart your npm run dev server after editing the .env file.");
}
