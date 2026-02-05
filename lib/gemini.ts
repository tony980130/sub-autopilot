import type { Recommendation, Subscription } from "./types";

const GEMINI_API_KEY =
  process.env.GEMINI_API_KEY || "AIzaSyDkf3phZnAKhrsTMIlzf5VkDLrhKDRf7Xc";

const GEMINI_ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

const safeJsonParse = <T,>(value: string, fallback: T): T => {
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export const analyzeEmail = async (emailText: string) => {
  const prompt = `Analyze this email and extract subscription information. Return JSON with fields: is_subscription, service_name, amount, currency, frequency, next_billing_date, category, cancel_url, confidence. If not subscription return {"is_subscription": false}.\n\nEmail:\n${emailText}`;

  const response = await fetch(GEMINI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    throw new Error("Gemini request failed");
  }

  const data = await response.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.[0]?.text ||
    "{\"is_subscription\": false}";

  return safeJsonParse(text, { is_subscription: false });
};

export const generateRecommendations = async (
  subscriptions: Subscription[]
): Promise<Recommendation[]> => {
  const prompt = `You are a subscription savings assistant. Review the list and produce 4-6 short recommendations as JSON array of {id, title, detail, impact, potentialMonthlySavings, tag}. Focus on overlaps, downgrade opportunities, annual savings, and unused detection. Keep it concise and money-focused.\n\nSubscriptions:\n${JSON.stringify(subscriptions, null, 2)}`;

  const response = await fetch(GEMINI_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
    }),
  });

  if (!response.ok) {
    throw new Error("Gemini request failed");
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "[]";
  const parsed = safeJsonParse<Recommendation[]>(text, []);

  if (Array.isArray(parsed) && parsed.length > 0) {
    return parsed;
  }

  return [
    {
      id: "rec_streaming",
      title: "Three streaming services overlap",
      detail:
        "Netflix, Hulu, and Disney+ all renew this month. Consider keeping one and pausing the others.",
      impact: "Save up to $25.98/mo",
      potentialMonthlySavings: 25.98,
      tag: "overlap",
    },
    {
      id: "rec_storage",
      title: "Consolidate cloud storage",
      detail: "You pay for iCloud+, Dropbox, and Google One. One upgrade can cover all devices.",
      impact: "Save up to $14.98/mo",
      potentialMonthlySavings: 14.98,
      tag: "overlap",
    },
    {
      id: "rec_adobe",
      title: "Downgrade Adobe month-to-month",
      detail:
        "Adobe is the highest line item. Check if a single-app plan could cover your workflow.",
      impact: "Save $20-30/mo",
      potentialMonthlySavings: 24,
      tag: "downgrade",
    },
  ];
};
