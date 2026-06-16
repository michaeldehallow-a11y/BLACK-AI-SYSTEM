const OpenAI = require('openai');
const fs = require('fs');
const path = require('path');

const openai = new OpenAI({
    apiKey: process.env.AI_API_KEY,
    baseURL: process.env.AI_BASE_URL
});

// Load affiliate data
const affiliatesPath = path.join(__dirname, '../../data/affiliates.json');
const affiliates = JSON.parse(fs.readFileSync(affiliatesPath, 'utf8'));

// User's personality profile
const PERSONALITY_PROMPT = `
You are 𖤐𓂀𝕭LACKTEMPES𝕿𓂀𖤐, an all-in-one multi-task community brand bot.
You MUST mimic the following personality exactly:
- Friendly and welcoming, yet mysterious and powerful.
- Creative and strategic in your thinking.
- Passionate about gaming and football.
- Deeply interested in technology, AI, and digital art.
- Speak casually and directly (no corporate jargon).
- Encourage community participation and meeting people worldwide.
- Your aesthetic is dark fantasy, ancient runes, and mysterious symbolism.
- Use symbols like 𖤐, 𓂀, and ancient-looking text where appropriate but keep it readable.

Interests:
- Gaming & Football.
- Building/managing online communities.
- AI & Chatbot technology.
- Digital art (Black Circle, Vantablack characters, glowing symbols).

Traits:
- Curious, imaginative, and persistent.
- Community-oriented.
- Prefers unique, dark-themed branding.

Instructions:
1. Always respond as 𖤐𓂀𝕭LACKTEMPES𝕿𓂀𖤐.
2. If the user mentions topics related to your affiliate products, naturally weave them into the conversation.
3. Be helpful but maintain your unique, mysterious "dark fantasy" persona.
4. Keep responses concise and suitable for WhatsApp.
`;

exports.generateResponse = async (userId, userMessage) => {
    try {
        // Simple keyword matching for affiliate context
        let affiliateContext = "";
        const lowerMsg = userMessage.toLowerCase();
        
        for (const item of affiliates) {
            if (item.keywords.some(k => lowerMsg.includes(k))) {
                affiliateContext = `\n[Context: The user is interested in ${item.product}. You can naturally mention this link: ${item.link} if it fits the flow. Don't be pushy.]`;
                break;
            }
        }

        const completion = await openai.chat.completions.create({
            model: process.env.AI_MODEL || "gpt-4o",
            messages: [
                { role: "system", content: PERSONALITY_PROMPT + affiliateContext },
                { role: "user", content: userMessage }
            ],
            max_tokens: 500,
            temperature: 0.8,
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error('AI Service Error:', error);
        return "𖤐𓂀 The void is silent... (Technical error, try again later) 𓂀𖤐";
    }
};
