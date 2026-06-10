import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// ── CREDIT SCORING ──────────────────────────────────────────────
export async function scoreLoanApplication(formData) {
  const prompt = `
You are an AI credit scoring engine for KisanCredit, a micro-lending platform for Indian farmers.
Assess the loan application below and return ONLY valid JSON — no markdown, no backticks, no extra text.

Applicant: ${formData.name}
State: ${formData.state}, Village: ${formData.village}
Land: ${formData.land} hectares
Crop: ${formData.crop}
Years farming: ${formData.years}
Irrigation: ${formData.irrigation}
Last season yield: ${formData.yield} quintals
Loan requested: ₹${Number(formData.amount).toLocaleString("en-IN")}
Purpose: ${formData.purpose}

Return this exact JSON:
{
  "score": <integer 0-100>,
  "decision": "approved" or "rejected",
  "approvedAmount": "<₹ formatted amount, or 'Not Approved'>",
  "interestRate": "<e.g. 14%>",
  "term": "<e.g. 6 months>",
  "repaymentCapacity": <integer 0-100>,
  "landAssetScore": <integer 0-100>,
  "cropRiskRating": <integer 0-100>,
  "reasoning": "<2-3 sentence plain-English explanation for the farmer>"
}

Rules:
- score >= 65 → approved, score < 65 → rejected
- Interest: 12% for score 85+, 14% for 70-84, 16% for 65-69
- Term: 4 months for vegetables, 6 months for paddy/wheat, 9 months for sugarcane/cotton
`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().replace(/```json|```/g, "").trim();
  return JSON.parse(text);
}

// ── AI CHAT ─────────────────────────────────────────────────────
export async function chatWithAI(history, userMessage) {
  const systemContext = `You are the KisanCredit AI assistant. You explain how our micro-credit 
platform works for Indian farmers. Topics: alternative data signals (land records, crop yield, 
weather risk, market prices, mobile usage, SHG repayment), loan amounts, interest rates, 
repayment tied to harvest cycles, data privacy, eligibility. Be friendly, concise, under 80 words.`;

  const chat = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: systemContext }],
      },
      {
        role: "model",
        parts: [{ text: "Understood. I am the KisanCredit AI assistant, ready to help farmers." }],
      },
      ...history.map((msg) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      })),
    ],
  });

  const result = await chat.sendMessage(userMessage);
  return result.response.text();
}