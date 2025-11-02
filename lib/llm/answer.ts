import { KbDoc } from '@/lib/kb/search';
import OpenAI from 'openai';

const systemPrompt = `You are OneHotel Support Bot. Answer succinctly and only from the provided context. If the answer is not in context, say you don't know and offer to escalate to human support.`;

export async function synthesizeAnswer({ query, docs, targetLang }: { query: string; docs: KbDoc[]; targetLang: string }) {
  const context = docs.map((d, i) => `# Document ${i + 1} (${d.source})\n${d.content}`).join('\n\n');

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    // Fallback: extractive answer by returning the top context and guidance
    const snippet = docs[0]?.content?.slice(0, 700) || '';
    return wrapLanguage(`Based on the manual, here is the most relevant information:\n\n${snippet}`, targetLang);
  }

  const openai = new OpenAI({ apiKey: key });
  const prompt = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: `Language: ${targetLang}\n\nQuestion: ${query}\n\nContext:\n${context}` }
  ] as const;

  const resp = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: prompt,
    temperature: 0.2,
  });
  const answer = resp.choices[0]?.message?.content?.trim() || "";
  return answer;
}

function wrapLanguage(text: string, _lang: string) {
  // Without API we don't translate; return as-is
  return text;
}
