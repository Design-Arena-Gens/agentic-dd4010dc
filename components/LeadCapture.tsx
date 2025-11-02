"use client";
import { useMemo, useState } from 'react';
import type { UiLanguage } from './LanguagePicker';

export default function LeadCapture({ lang }: { lang: UiLanguage }) {
  const labels = useMemo(() => {
    const dict = {
      en: {
        title: 'Tell us about your hotel group',
        name: 'Contact name',
        email: 'Work email',
        phone: 'Phone',
        hotelGroup: 'Hotel group / property',
        properties: 'Number of properties',
        country: 'Country',
        interest: 'What are you interested in?',
        submit: 'Submit lead',
        success: 'Thanks! We will reach out shortly.'
      },
      th: {
        title: '???????????????????????????',
        name: '?????????????',
        email: '???????????',
        phone: '?????????????',
        hotelGroup: '??????????? / ??????????',
        properties: '???????????',
        country: '??????',
        interest: '???????????????',
        submit: '?????????',
        success: '??????! ??????????????????????'
      },
      vi: {
        title: 'Cho ch?ng t?i bi?t v? kh?ch s?n c?a b?n',
        name: 'T?n li?n h?',
        email: 'Email c?ng ty',
        phone: 'S? ?i?n tho?i',
        hotelGroup: 'T?p ?o?n/kh?ch s?n',
        properties: 'S? kh?ch s?n',
        country: 'Qu?c gia',
        interest: 'B?n quan t?m ?i?u g??',
        submit: 'G?i lead',
        success: 'C?m ?n! Ch?ng t?i s? s?m li?n h?.'
      }
    } as const;
    return dict[lang];
  }, [lang]);

  const [form, setForm] = useState({
    name: '', email: '', phone: '', hotelGroup: '', properties: '', country: '', interest: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function submit() {
    setSubmitting(true);
    setDone(false);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error('failed');
      setDone(true);
      setForm({ name: '', email: '', phone: '', hotelGroup: '', properties: '', country: '', interest: '' });
    } catch (e) {
      alert('Failed to submit lead. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16 }}>
      <h4 style={{ marginTop: 0 }}>{labels.title}</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <label>
          <div>{labels.name}</div>
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label>
          <div>{labels.email}</div>
          <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label>
          <div>{labels.phone}</div>
          <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        </label>
        <label>
          <div>{labels.hotelGroup}</div>
          <input value={form.hotelGroup} onChange={(e) => setForm({ ...form, hotelGroup: e.target.value })} required />
        </label>
        <label>
          <div>{labels.properties}</div>
          <input value={form.properties} onChange={(e) => setForm({ ...form, properties: e.target.value })} />
        </label>
        <label>
          <div>{labels.country}</div>
          <input value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} />
        </label>
        <label style={{ gridColumn: '1 / span 2' }}>
          <div>{labels.interest}</div>
          <textarea value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} rows={3} />
        </label>
      </div>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginTop: 12 }}>
        <button disabled={submitting} onClick={submit}>{submitting ? '...' : labels.submit}</button>
        {done && <span style={{ color: 'green' }}>{labels.success}</span>}
      </div>
    </div>
  );
}
