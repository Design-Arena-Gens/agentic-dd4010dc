import { NextRequest, NextResponse } from 'next/server';
import { simpleKbSearch } from '@/lib/kb/search';
import { synthesizeAnswer } from '@/lib/llm/answer';
import { detectLanguage } from '@/lib/i18n/detect';

export async function POST(req: NextRequest) {
  const { query, lang } = await req.json();
  if (!query || typeof query !== 'string') {
    return NextResponse.json({ error: 'Missing query' }, { status: 400 });
  }

  const requestedLang = typeof lang === 'string' ? lang : undefined;
  const detected = detectLanguage(query);
  const targetLang = requestedLang || detected || 'en';

  const docs = await simpleKbSearch(query, 5);

  const answer = await synthesizeAnswer({ query, docs, targetLang });

  // naive escalation detection
  const lower = query.toLowerCase();
  const escalate = lower.includes('escalate') || lower.includes('??????') || lower.includes('ng??i th?t');

  return NextResponse.json({ answer, escalate });
}
