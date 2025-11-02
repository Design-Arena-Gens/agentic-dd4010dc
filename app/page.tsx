"use client";
import { useEffect, useMemo, useState } from 'react';
import LeadCapture from '@/components/LeadCapture';
import SupportBot from '@/components/SupportBot';
import LanguagePicker, { UiLanguage } from '@/components/LanguagePicker';

export default function HomePage() {
  const [lang, setLang] = useState<UiLanguage>('en');

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem('lang') : null;
    if (saved === 'en' || saved === 'th' || saved === 'vi') setLang(saved);
  }, []);

  const t = useMemo(() => {
    const dict: Record<UiLanguage, Record<string, string>> = {
      en: {
        lead: 'Lead Capture',
        support: 'Support',
        sub: 'Qualify leads and support your hotels',
      },
      th: {
        lead: '???????????????? (???)',
        support: '????????????',
        sub: '?????????????????????????????????????',
      },
      vi: {
        lead: 'Thu th?p kh?ch h?ng ti?m n?ng',
        support: 'H? tr?',
        sub: '??nh gi? lead v? h? tr? kh?ch s?n c?a b?n',
      },
    };
    return dict[lang];
  }, [lang]);

  return (
    <main>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <div>
          <h2 style={{ margin: 0 }}>{t.sub}</h2>
        </div>
        <LanguagePicker value={lang} onChange={(v) => { setLang(v); window.localStorage.setItem('lang', v); }} />
      </div>

      <section id="lead" style={{ marginTop: 24 }}>
        <h3 style={{ marginBottom: 12 }}>{t.lead}</h3>
        <LeadCapture lang={lang} />
      </section>

      <section id="support" style={{ marginTop: 32 }}>
        <h3 style={{ marginBottom: 12 }}>{t.support}</h3>
        <SupportBot lang={lang} />
      </section>
    </main>
  );
}
