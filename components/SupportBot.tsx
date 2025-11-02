"use client";
import { useEffect, useMemo, useRef, useState } from 'react';
import type { UiLanguage } from './LanguagePicker';

interface Message { role: 'user' | 'assistant'; text: string }

export default function SupportBot({ lang }: { lang: UiLanguage }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', text: greeting(lang) }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  useEffect(() => {
    // Reset greeting if language changes
    setMessages((prev) => [{ role: 'assistant', text: greeting(lang) }, ...prev.filter((m) => m.role !== 'assistant')]);
  }, [lang]);

  async function send() {
    const q = input.trim();
    if (!q) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    try {
      const res = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q, lang })
      });
      const data = await res.json();
      setMessages((prev) => [...prev, { role: 'assistant', text: data.answer }]);
    } catch (e) {
      setMessages((prev) => [...prev, { role: 'assistant', text: 'Sorry, something went wrong.' }]);
    } finally {
      setLoading(false);
    }
  }

  const placeholder = useMemo(() => ({
    en: 'Ask about setup, features, pricing... (based on System Manual)',
    th: '?????????????????????? ??????? ????... (?????????????????)',
    vi: 'H?i v? c?i ??t, t?nh n?ng, gi?... (theo S? tay H? th?ng)'
  }[lang]), [lang]);

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <div style={{ height: 260, overflowY: 'auto', padding: 8, background: 'rgba(127,127,127,0.06)', borderRadius: 6 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            display: 'flex', justifyContent: m.role === 'user' ? 'flex-end' : 'flex-start', margin: '6px 0'
          }}>
            <div style={{
              maxWidth: '80%',
              padding: '8px 10px',
              borderRadius: 12,
              background: m.role === "user" ? '#2563eb' : '#e5e7eb',
              color: m.role === "user" ? 'white' : 'black',
              whiteSpace: 'pre-wrap'
            }}>{m.text}</div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          onKeyDown={(e) => { if (e.key === 'Enter') send(); }}
          style={{ flex: 1 }}
        />
        <button onClick={send} disabled={loading}>{loading ? '...' : 'Send'}</button>
      </div>
    </div>
  );
}

function greeting(lang: UiLanguage) {
  switch (lang) {
    case 'th':
      return '??????! ????????????????? OneHotel ????????????????????????? ??????????????????????????????';
    case 'vi':
      return 'Xin ch?o! T?i l? bot h? tr? OneHotel. T?i tr? l?i d?a tr?n S? tay H? th?ng. N?u c?n ng??i th?t, h?y n?i nh?.';
    default:
      return 'Hi! I am the OneHotel Support Bot. I answer from the System Manual. Ask anything or say "escalate" for human support.';
  }
}
